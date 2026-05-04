# Data Team Triage Support Reference — Troubleshooting Playbook
Source: https://www.notion.so/459600d1b41b40559361922ccc3e7bf1
Last fetched: 2026-03-31

This document is the gnome's primary domain knowledge for answering triage questions with high confidence.
It covers the most common question patterns and the diagnostic steps for each.

---

## Internal Investigation Tools

### Export History Log
Found in the admin control panel. Shows the record as it was formatted for export, a snapshot of settings and mappings at export time, and how contacts/pledges were matched. Use for any "transaction exported but..." or matching question.
- Demo: https://share.bloomerang.com/d5ujEglO

### Console
Found in the admin control panel. Lets you review production data without DB access. `Help` lists available commands. Useful for reviewing Transactions, Organizations, Forms, etc.
- Demo: https://share.bloomerang.com/JruZ6pzz

### #team-production-qgiv
When you need to query PII or run more complex queries, ask here. Tag `@db_prod_query-qgiv` with the query, details, and whether PII is expected.

---

## Jira Ticket Handling Norms

- Add "Under_Investigation" label when picking up a ticket
- Tickets must state the issue clearly with org names and impacted record examples
- Ask for missing info before researching — don't guess
- If you find a solution, rename the ticket summary to be searchable (e.g. "Bloomerang mappings omitted due to missing picklist values" not "Transaction 1234567 doesn't have mappings")
- No further action needed → Cancel the ticket
- Bug fix / enhancement needed → Set to Opened, remove assignee, do NOT promise timelines
- No response after 1 week → comment asking for follow-up; after another week → close with comment

---

## Greatest Hits Troubleshooting

### "Why didn't transaction X export?"

The `getTransactionsForExport()` function determines what gets fetched. Common reasons a transaction is excluded:

- Transaction status is not ACCEPTED (A) or OFFLINE (CR)
- Offline transaction is UNVERIFIED (TransDonation.offlineStatus = 2)
- Email CRM service with no email on the transaction
- Transaction is offline and the org excludes offline transactions
- Transaction exceeds the max transactions to export at once
- Transaction already has a TransExport record (status not RETRY/4)
- An "Excluded" mapping matched the transaction — creates a TransExport record with status EXCLUDED (3) to block future exports

If you suspect a mapping excluded it: compare the service mappings against the mapping specificity page:
https://support.qgiv.com/hc/en-us/articles/221195907-Mapping-Specificity

---

### "Why is transaction X's export failing?"

1. Review the export response — if not self-explanatory, search Slack and Jira for the failure message
2. Perform a web search on the failure message + service name
3. View export history log for the failing export
4. Do a side-by-side comparison with a successful export that has:
   - Same transaction type (one-time, recurring, registration, etc.)
   - Same mappings (same form or event)
   - Similar matching behavior
   - Similar recurring behavior

Common causes: standard mappings inserting data into wrong field types, values not in picklists, missing required fields (e.g. last name), service outages.

You can set an export to RETRY if you suspect a service outage — but verify with the org first that the export actually failed.

---

### "Why didn't export X match with service object Y?"

Most often asked when a new contact was created unexpectedly. Check the export history log — it shows:
- Matching settings at time of export
- Transaction info used to query existing records
- Possible matches found and how they were evaluated

Compare against the service's matching logic docs (each CRM service has a support page at https://support.qgiv.com).

---

### "Transaction X exported, but [field is missing / wrong]"

Review the export history log to check if the custom mappings were logged as included.

If yes → tell the org and have them verify their field configuration. Common suspect: **Bloomerang picklist fields** — the client must set accepted values in the picklist array; values outside it are silently dropped.

---

### "Transaction X isn't on Y report"

First check if it appears on the transaction report with **all statuses** and **full date range**.

Reasons a transaction might be missing entirely:
- It's in DEMO status while the org is ACTIVE (common when testing a form before activation)
- It's a hidden transaction — used to create a recurring record, not a real charge (but accessible via transaction details page)

If you can't find it: use Console to verify the transaction's org ID, form ID, demo flag, and hidden flag.

---

### "My thermometer doesn't add up!"

P2P thermometers track donations differently than transaction reports — it's apples to oranges.

Use the thermometer report (available on ACTIVE P2P forms):
https://share.bloomerang.com/bLuvw17g

Key columns:
- **Included In Thermometer** — Yes/No
- **Included In Thermometer Reason** — Why it was included
- **Event Thermometer Setting** — Which setting controlled inclusion
- **Amount Included In Thermometer** — The actual amount counted

---

### "P2P custom report column doesn't match P2P donations report"

The **P2P Donations Report** queries transactions directly.
Custom report columns (like "Personal Amount Unverified") pull from **cached fields on the TransRegistration record**, not raw transactions.

Key field: `TransRegistration.totalOfflineUnverified`
- This can go out of sync when an offline/matching transaction's verification status is toggled, or when a transaction is added after the TransRegistration was last recalculated.
- The custom report column shows $0 (or a stale value) for that participant even though the transaction exists and is correctly marked.

**Important: always re-query current state first.** The amounts in the ticket description may be stale — new transactions may have been added or the original ones may have self-resolved. Pull both reports now and calculate the current delta before diagnosing.

**Diagnostic steps:**
1. Pull the custom report and the P2P donations report now. Find the actual current delta — do not rely on the dollar amounts from the ticket description.
2. Identify the specific transaction(s) causing the gap. For each: find the participant and look up their TransRegistration record in Console.
3. Check `TransRegistration.totalOfflineUnverified` on that record. If it's $0.00 or doesn't match the sum of their unverified transactions, the cached field is stale.

**Fix for stale TransRegistration total (toggle-verification workaround):**
1. Note the participant's current email address
2. Temporarily change it to an @q-give.com address (suppresses donor-facing emails during the next steps)
3. Set the transaction Verification Status → Verified
4. Set it back → Unverified
5. Restore the original participant email

This forces recalculation of the TransRegistration totals. **Always confirm with BFG/the org before executing** — do not take action without review.

---

### "I think your product should do X" (enhancement requests)

- Get the customer's use case and gauge impact to other clients
- File an enhancement request ticket with this info
- **Do not promise timelines or commit to implementation**
- Even if it has merit, it may be a long time before it's prioritized

---

### GTM / Analytics Integration Issues (Meta Pixel, Google Analytics, etc.)

**This is DATA team territory.** The Jira category is `Integrations: GTM`. These tickets come in via T3 and are triaged by the rotating DATA dev.

**How it works:** Orgs add analytics scripts (Meta Pixel, Google Tag Manager containers, Google Analytics, TikTok Pixel, etc.) to their forms via the **form injection tool** in the admin control panel. The key setting is **"Analytics Scripts Outside Iframe"** — when true, scripts fire in the parent page context rather than inside the form iframe.

**Common issue patterns:**

- **Modal bugged / displaying code instead of input UI** — The Meta Pixel or GTM integration modal in the admin panel is rendering its configuration code as visible text. Workaround: org can manually add the pixel/script via the form injection tool directly. Check if the issue is specific to one browser or all browsers.
- **Analytics script not firing / pixel not receiving events** — First check the "Analytics Scripts Outside Iframe" setting. If it's false and the org expects cross-domain tracking, that's likely the cause. Also check whether there's a Content Security Policy blocking third-party scripts.
- **No analytics embedded at ticket creation** — Common note on GTM tickets: T3 will often document that no analytics were found via form injection at the time the ticket was filed. This doesn't mean the org didn't have them before — it means the state at investigation time had none active.

**Diagnostic steps:**
1. Check the "Analytics Scripts Outside Iframe" setting on the org/form
2. Check the form injection tool for any existing scripts the org may have added manually
3. Verify which browser(s) reproduce the issue — some modal bugs are browser-specific
4. Check whether the Jira ticket has a form ID (field 209 labels like `form-209`) — use that to pull the form in Console

**Routing:** If it's a bug in the modal UI itself (not the org's script), it may need a ticket against the form injection feature. If it's a configuration question, answer and close.

---

### "Something else has happened, help!"

Ask for assistance in the triage channel or at the next daily scrum. If it needs escalating, comment in the data team channel or DM a relevant dev. If it needs a ticket, create a TIER3.

---

## Escalation Filters

- "The Nest" (TIER3 escalated tickets): https://qgiv.atlassian.net/issues/?filter=10044
- Review at ~2:30 PM during rotation and report status in the channel
