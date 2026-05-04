#!/usr/bin/env python3
"""Quest Board server — static files + task write API + gnome triage endpoint.

Usage:
    python server.py           # runs on http://localhost:8080
    python server.py 9000      # custom port
"""

import json
import os
import re
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from socketserver import ThreadingMixIn
from urllib.parse import unquote

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
BASE = Path(__file__).parent
TASKS    = BASE / 'tasks.json'
PTO      = BASE / 'pto.json'
BRIEFING = BASE / 'briefing.json'

# ── Anthropic SDK ─────────────────────────────────────────────────────────────
try:
    from anthropic import Anthropic as _AnthropicClient
    _ANTHROPIC = _AnthropicClient(api_key=os.environ.get('ANTHROPIC_API_KEY', ''))
    HAS_ANTHROPIC = True
except ImportError:
    HAS_ANTHROPIC = False
    _ANTHROPIC = None

# ── Reference docs (loaded once at startup) ───────────────────────────────────
def _load_ref(name):
    p = BASE / 'references' / name
    return p.read_text(encoding='utf-8') if p.exists() else ''

_TRIAGE_PLAYBOOK = _load_ref('triage-greatest-hits.md')

GNOME_SYSTEM_PROMPT = (
    "You are a gnome triage assistant for the SELECT * / DATA engineering team at Bloomerang. "
    "You analyze support triage requests from the #triage-select-stars-support Slack channel "
    "and draft accurate, helpful responses.\n\n"

    "## Team (these are internal — NOT support staff, customers, or T1/T2 agents)\n"
    "Glenn Welser, Grant Iverson, Trevor Hillsgrove, Garrett Moncrief, Lucas Albano, "
    "Mary Donahue, Diana Ponce, Brett Gross, Brian Duddy, Heather Crowe, Grace Madland\n\n"

    "## Product Context\n"
    "Bloomerang Fundraising (formerly Qgiv) is a nonprofit fundraising platform. "
    "The DATA team handles:\n"
    "- Transaction export integrations (DonorPerfect, eTapestry, Virtuous, Bloomerang CRM)\n"
    "- Analytics integrations via the form injection tool (Meta Pixel, Google Tag Manager, Google Analytics, TikTok Pixel, etc.) — Jira category: Integrations: GTM\n"
    "- Reporting questions (Transactions Report, custom reports, P2P thermometers, dashboard insights)\n"
    "- Triage for: Integrations, Reporting, Receipts, Export History ticket types\n\n"
    "Most triage questions are one of:\n"
    "1. 'Is this expected behavior?' (WAD vs bug)\n"
    "2. 'Why didn't transaction X export/appear/match?'\n"
    "3. 'Can we do X / does feature Y work this way?'\n"
    "4. 'Who owns this?' (routing)\n\n"

    "## Troubleshooting Reference\n"
    + _TRIAGE_PLAYBOOK + "\n\n"

    "## Key Documentation Links (cite these in drafts when relevant)\n"
    "- GiftAssist behavior: https://help.bloomerang.com/en/articles/13382457-giftassist\n"
    "- Org-Level Dashboard Insights: https://help.bloomerang.com/en/articles/13382616-org-level-dashboard-data-insights\n"
    "- Organization-Level Dashboards: https://help.bloomerang.com/en/articles/13382617-organization-level-dashboards\n"
    "- P2P System Emails: https://help.bloomerang.com/en/articles/13382556-peer-to-peer-system-emails\n"
    "- Auction Settings: https://help.bloomerang.com/en/articles/13382446-auction-settings\n"
    "- Recurring Payment Management: https://help.bloomerang.com/en/articles/13382639-recurring-payment-management\n"
    "- Transactions Summary Report: https://help.bloomerang.com/en/articles/13382612-beta-transactions-summary-report\n"
    "- Mapping Specificity: https://support.qgiv.com/hc/en-us/articles/221195907-Mapping-Specificity\n\n"

    "## Response Format\n"
    "Respond ONLY with valid JSON. No markdown fences, no text outside the JSON object.\n\n"
    '{"confidence":<0.0-1.0>,"draft":<string or null>,"nextSteps":<array of strings or null>,"reasoning":<string>}\n\n'

    "## Confidence Scoring\n"
    "- 0.95-1.0: Certain this matches documented behavior or strong channel precedent. Write a complete draft.\n"
    "- 0.70-0.94: Good hypothesis but needs a data lookup (Console, export log, DB query). Draft + next steps.\n"
    "- Below 0.70: Novel issue or needs org-specific investigation. Steps only; draft can be null.\n\n"

    "## Draft Guidelines\n"
    "- Write as a fellow engineer — direct and friendly\n"
    "- State whether it's expected behavior and briefly explain why\n"
    "- Cite the specific doc or behavior that explains the answer\n"
    "- Max 4 sentences unless genuinely more is needed\n"
    "- Never promise fix timelines or commit to implementing enhancements\n"
    "- For investigations: tell them what to check (Console command, export log, specific Jira ticket)\n\n"

    "## Next Steps (when confidence < 0.95)\n"
    "- Be specific: Console commands, export history log, #team-production-qgiv queries\n"
    "- List 2-4 concrete steps, not vague suggestions\n"
    "- Reference the internal tools from the troubleshooting reference above\n\n"

    "## Ticket State May Be Stale\n"
    "Triage requests include the original reported details (transaction IDs, dollar amounts, timestamps). "
    "These may no longer reflect current state by the time you're investigating — "
    "new transactions may have been added, original ones may have self-resolved, or totals may have changed.\n"
    "When a ticket mentions specific transaction IDs or dollar amounts:\n"
    "- Always include a next step to verify current report totals before assuming the originally-reported transactions are still the problem\n"
    "- Do not prescribe a fix for specific transactions without first confirming the current delta matches what was reported\n"
    "- If Slack thread messages are included below, use those as the ground truth over the original description\n"
)


# ── Threading server ──────────────────────────────────────────────────────────
class ThreadingHTTPServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True


class Handler(SimpleHTTPRequestHandler):

    def do_OPTIONS(self):
        self._send_cors_headers()
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        body = self._read_body()
        if self.path == '/add-task':
            try:
                task = json.loads(body)
                tasks = self._load_tasks()
                tasks = [t for t in tasks if t.get('id') != task.get('id')]
                tasks.append(task)
                self._save_tasks(tasks)
                self._respond_json({'ok': True, 'id': task.get('id')})
            except Exception as e:
                self.send_error(400, str(e))
        elif self.path == '/save-pto':
            try:
                data = json.loads(body)
                PTO.write_text(json.dumps(data, indent=2), encoding='utf-8')
                self._respond_json({'ok': True})
            except Exception as e:
                self.send_error(400, str(e))
        elif self.path == '/gnome':
            self._handle_gnome(body)
        elif self.path == '/slack-post':
            self._handle_slack_post(body)
        else:
            self.send_error(404)

    def do_PATCH(self):
        if self.path.startswith('/complete-task/'):
            task_id = unquote(self.path[len('/complete-task/'):])
            try:
                tasks = self._load_tasks()
                for t in tasks:
                    if t.get('id') == task_id:
                        t['done'] = True
                        break
                self._save_tasks(tasks)
                self._respond_json({'ok': True})
            except Exception as e:
                self.send_error(400, str(e))
        else:
            self.send_error(404)

    def do_DELETE(self):
        if self.path == '/dismiss-briefing':
            try:
                if BRIEFING.exists():
                    BRIEFING.unlink()
                self._respond_json({'ok': True})
            except Exception as e:
                self.send_error(400, str(e))
        elif self.path.startswith('/remove-task/'):
            task_id = unquote(self.path[len('/remove-task/'):])
            try:
                tasks = self._load_tasks()
                tasks = [t for t in tasks if t.get('id') != task_id]
                self._save_tasks(tasks)
                self._respond_json({'ok': True})
            except Exception as e:
                self.send_error(400, str(e))
        else:
            self.send_error(404)

    # ── Gnome endpoint ────────────────────────────────────────────────────────

    def _fetch_slack_thread(self, thread_url):
        """Fetch messages from a Slack thread URL. Returns formatted string or None."""
        token = os.environ.get('SLACK_BOT_TOKEN', '')
        if not token:
            return None
        m = re.search(r'/archives/([A-Z0-9]+)/p(\d+)', thread_url)
        if not m:
            return None
        channel = m.group(1)
        ts_raw = m.group(2)
        thread_ts = (ts_raw[:10] + '.' + ts_raw[10:]) if len(ts_raw) > 10 else ts_raw
        try:
            import urllib.request as urlreq
            url = (
                f'https://slack.com/api/conversations.replies'
                f'?channel={channel}&ts={thread_ts}&limit=50'
            )
            req = urlreq.Request(url, headers={'Authorization': f'Bearer {token}'})
            with urlreq.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read())
            if not data.get('ok') or not data.get('messages'):
                return None
            lines = []
            for msg in data['messages']:
                user = msg.get('user') or msg.get('username') or 'unknown'
                text = msg.get('text', '').strip()
                if text:
                    lines.append(f"[{user}]: {text}")
            return '\n'.join(lines) if lines else None
        except Exception:
            return None

    def _handle_gnome(self, body):
        if not HAS_ANTHROPIC:
            self._respond_json({
                'error': 'anthropic package not installed',
                'hint': 'Run: pip install anthropic'
            }, 503)
            return
        try:
            task = json.loads(body)
            # Multi-turn: if conversation history is provided, use it directly.
            # Otherwise build a fresh single-turn prompt from task fields.
            if 'messages' in task:
                messages = task['messages']
            else:
                # Attempt to fetch the full Slack thread for richer context
                thread_context = ''
                link = task.get('link', '')
                if link and 'slack.com/archives/' in link:
                    thread_text = self._fetch_slack_thread(link)
                    if thread_text:
                        thread_context = (
                            f"\n\n## Full Slack Thread\n"
                            f"(Use this as the ground truth — it may contain more detail "
                            f"than the summary above)\n\n{thread_text}"
                        )
                user_msg = (
                    f"Triage request to investigate:\n\n"
                    f"Title: {task.get('title', '')}\n"
                    f"Description: {task.get('desc', '')}\n"
                    f"Channel key: {task.get('key', '')}\n"
                    f"Slack URL: {link or 'N/A'}"
                    f"{thread_context}\n\n"
                    "Analyze this support request and respond with JSON only."
                )
                messages = [{'role': 'user', 'content': user_msg}]
            if HAS_ANTHROPIC and os.environ.get('ANTHROPIC_API_KEY'):
                msg = _ANTHROPIC.messages.create(
                    model='claude-sonnet-4-6',
                    max_tokens=1024,
                    system=GNOME_SYSTEM_PROMPT,
                    messages=messages,
                )
                text = msg.content[0].text.strip()
            else:
                # CLI fallback: flatten conversation to a single prompt
                cli_prompt = '\n\n'.join(
                    f"[{m['role'].upper()}]\n{m['content']}" for m in messages
                )
                text = self._call_via_claude_cli(cli_prompt)
            # Extract JSON object from response (handles prose wrappers and code fences)
            text = re.sub(r'^```[a-z]*\s*', '', text, flags=re.MULTILINE)
            text = re.sub(r'```', '', text)
            # Find the first { ... } JSON object in the output
            m = re.search(r'\{.*\}', text, re.DOTALL)
            if m:
                text = m.group(0)
            result = json.loads(text)
            self._respond_json(result)
        except json.JSONDecodeError:
            self._respond_json({'error': 'Model returned non-JSON', 'confidence': 0, 'nextSteps': ['Re-dispatch the gnome — it occasionally fumbles the scroll 🧙'], 'reasoning': 'Parse error'}, 500)
        except Exception as e:
            self._respond_json({'error': str(e)}, 500)

    def _call_via_claude_cli(self, user_msg):
        import subprocess
        full_prompt = GNOME_SYSTEM_PROMPT + "\n\n---\n\n" + user_msg
        proc = subprocess.run(
            'claude --print',
            input=full_prompt,
            capture_output=True,
            text=True,
            encoding='utf-8',
            timeout=120,
            shell=True,
        )
        if proc.returncode != 0:
            raise RuntimeError(proc.stderr.strip() or 'claude CLI returned non-zero exit code')
        return proc.stdout.strip()

    # ── Slack post endpoint ───────────────────────────────────────────────────

    def _handle_slack_post(self, body):
        token = os.environ.get('SLACK_BOT_TOKEN', '')
        if not token:
            self._respond_json({'ok': False, 'fallback': 'clipboard', 'error': 'SLACK_BOT_TOKEN not configured'})
            return
        try:
            import urllib.request as urlreq
            data = json.loads(body)
            thread_url = data.get('threadUrl', '')
            message = data.get('message', '')

            # Parse Slack thread URL: .../archives/C06PV8Y48LA/p1774875936123456
            m = re.search(r'/archives/([A-Z0-9]+)/p(\d+)', thread_url)
            if not m:
                self._respond_json({'ok': False, 'fallback': 'clipboard', 'error': 'Could not parse thread URL — paste manually'})
                return

            channel = m.group(1)
            ts_raw = m.group(2)
            thread_ts = (ts_raw[:10] + '.' + ts_raw[10:]) if len(ts_raw) > 10 else ts_raw

            payload = json.dumps({'channel': channel, 'thread_ts': thread_ts, 'text': message}).encode()
            req = urlreq.Request(
                'https://slack.com/api/chat.postMessage',
                data=payload,
                headers={'Authorization': f'Bearer {token}', 'Content-Type': 'application/json'}
            )
            with urlreq.urlopen(req, timeout=10) as resp:
                result = json.loads(resp.read())

            if result.get('ok'):
                self._respond_json({'ok': True})
            else:
                self._respond_json({'ok': False, 'fallback': 'clipboard', 'error': result.get('error', 'Slack API error')})
        except Exception as e:
            self._respond_json({'ok': False, 'fallback': 'clipboard', 'error': str(e)})

    # ── Helpers ───────────────────────────────────────────────────────────────

    def _read_body(self):
        length = int(self.headers.get('Content-Length', 0))
        return self.rfile.read(length)

    def _load_tasks(self):
        return json.loads(TASKS.read_text(encoding='utf-8')) if TASKS.exists() else []

    def _save_tasks(self, tasks):
        TASKS.write_text(json.dumps(tasks, indent=2), encoding='utf-8')

    def _send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def _respond_json(self, data, status=200):
        body = json.dumps(data).encode()
        self.send_response(status)
        self._send_cors_headers()
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', len(body))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        if args and isinstance(args[0], str) and any(args[0].startswith(m) for m in ('POST', 'PATCH', 'DELETE')):
            super().log_message(fmt, *args)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    os.chdir(BASE)
    httpd = ThreadingHTTPServer(('localhost', PORT), Handler)
    print(f'✨ Quest Board → http://localhost:{PORT}')
    print('   POST   /add-task            append task to tasks.json')
    print('   DELETE /remove-task/:id     remove task from tasks.json')
    print('   POST   /gnome               dispatch gnome triage assistant')
    print('   POST   /slack-post          post gnome draft to Slack thread')
    print(f'   Anthropic SDK: {"✓ ready" if HAS_ANTHROPIC else "✗ not installed (pip install anthropic)"}')
    print(f'   ANTHROPIC_API_KEY: {"✓ set" if os.environ.get("ANTHROPIC_API_KEY") else "✗ not set"}')
    print(f'   SLACK_BOT_TOKEN: {"✓ set" if os.environ.get("SLACK_BOT_TOKEN") else "○ not set (copy-to-clipboard fallback)"}')
    print('   Ctrl+C to stop\n')
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nServer stopped.')
