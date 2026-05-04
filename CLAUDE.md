# Quest Board

Your personal Quest Board: a gamified daily task dashboard that reads from `tasks.json`
and renders in the browser. The `star-quest-*` skills (from the select-star-claude-tools
plugin) power all workflows — this file maps trigger phrases to the right skill.

Run `python server.py` and open http://localhost:8080 to view your board.

---

## Trigger Phrases

### Quest pull
> "pull my quests" · "pull my quests for today" · "todo for today" · "refresh quests" · "what's on my board" · "update my tasks" · "summon" · "summon!"

Source-specific: "pull from Jira" · "pull from Slack" · "pull from GitHub" · "pull from Calendar"

When triggered, invoke the `star-quest-pull` skill.

### Re-prioritize
> "re-prioritize my quests" · "reprioritize my quests" · "sort my quests"

When triggered, invoke the `star-quest-reprioritize` skill.

### Bug Hunt
> "pull bugs" · "refresh bugs" · "hunt bugs" · "bug pull"

When triggered, invoke the `star-quest-bug-hunt` skill.

### AI Companion (Byte)
> "AI Boost!" · "ai boost" · "boost my pet" · "feed Byte"

When triggered, invoke the `star-quest-ai-boost` skill.

### Sage (Lore)
> "sage boost" · "consult the sage" · "level up" · "next lesson" · "what's my lesson" · "lore"

When triggered, invoke the `star-quest-sage` skill.

### Return from PTO
> "I'm back" · "I'm back from PTO" · "what did I miss" · "catch me up" · "returning from PTO"

When triggered, invoke the `star-quest-return` skill.

### Going on PTO
> "going on PTO" · "I'm going OOO" · "starting PTO" · "logging off for vacation" · "OOO starting"

When triggered:
1. Ask: "When are you leaving and when are you back? (e.g., Apr 21–Apr 25)"
2. Read `~/quest-board/pto.json` if it exists; otherwise start with `{ "history": [] }`.
3. Append the new range and write the file back:
   ```json
   { "start": "YYYY-MM-DD", "end": "YYYY-MM-DD", "recorded": "today's date in YYYY-MM-DD" }
   ```
4. Confirm: "Logged your PTO. Say 'I'm back from PTO' when you return and I'll catch you up automatically."

---

## Notes

- All personal settings live in `config.json` — skills read that file at runtime.
- Never delete tasks with `"src": "manual"` — those are added through the board UI.
- Preserve `"done": true` state when re-pulling — don't reset completed quests.
- Run `star-quest-setup` once to configure your board for the first time.
