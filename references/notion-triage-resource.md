This page is a link library for the Select Stars / SELECT * / STAR / DATA triage rotation. It is intended for humans on rotation and for AI support assistants.

## Process Documents

- [Triage Support Process](https://www.notion.so/Triage-Support-Process-9a4053525bd9403b8ed0f2d34cce4172?pvs=21) — Answers: What is the step-by-step expectation for the rotating Select Stars support resource (schedule, Slack channel ownership, related process links)?
- [SELECT *s Working Agreement](https://www.notion.so/SELECT-s-Working-Agreement-02e7f8cd6a4746afa8ea86fb91045447?pvs=21) — Answers: How does the team run work overall, including how bugs/escalations flow across T1/T2/T3 and what “support rotation” means in practice?
- [Data Team Triage Support Reference](https://www.notion.so/Data-Team-Triage-Support-Reference-459600d1b41b40559361922ccc3e7bf1?pvs=21) — Answers: When I’m on rotation, what are the concrete daily actions, Jira handling norms, and the “greatest hits” troubleshooting playbook for common triage questions?
- [Monthly Maintenance - Connector / Integration Log-Ins](https://www.notion.so/Monthly-Maintenance-Connector-Integration-Log-Ins-2fff8da2e76f80528d1fd4065d319e56?pvs=21) — Answers: What recurring maintenance do we need to do for connectors/integrations (and how is it triggered/communicated)?
- [Bloomerang Fundraising & T3 Support Documentation](https://www.notion.so/Bloomerang-Fundraising-T3-Support-Documentation-207f8da2e76f804fb971ca939de93827?pvs=21) — Answers: Where is the curated set of Fundraising/T3 troubleshooting references (tools, comms channels, product-area entry points, known issues/workarounds) that responders should link to?

## Support Resources

### Bloomerang Fundraising helpdesk (new) and legacy helpdesk

- Bloomerang Fundraising Helpdesk (new) — Answers: What is the canonical customer-facing help center for Bloomerang Fundraising? — https://help.bloomerang.com/en/collections/15296389-bloomerang-fundraising
- ⚠️ Legacy Qgiv Helpdesk (old) — Answers: Where are the legacy (still often referenced) Fundraising articles from older tickets/macros? — https://support.qgiv.com/hc/en-us

### Customer-facing “expected behavior” references (high signal)

- GiftAssist (customer-facing) — Answers: What is GiftAssist and what should customers expect it to do? — https://help.bloomerang.com/en/articles/13382457-giftassist
- [Peer-to-Peer] System Emails — Answers: What system emails exist for P2P and what are the expected templates/behaviors? — https://help.bloomerang.com/en/articles/13382556-peer-to-peer-system-emails
- Organization-Level Dashboards — Answers: What dashboards exist and what is the intended meaning of dashboard metrics? — https://help.bloomerang.com/en/articles/13382617-organization-level-dashboards
- Org-Level Dashboard Data Insights — Answers: What are the individual insight widgets (e.g. “Packages Sold”), how are they added, and what data do they show? — https://help.bloomerang.com/en/articles/13382616-org-level-dashboard-data-insights
- Auction Settings — Answers: What are the expected auction settings behaviors (including when donors can donate during registration and GiftAssist scope)? — https://help.bloomerang.com/en/articles/13382446-auction-settings
- Recurring Payment Management — Answers: What is expected behavior for recurring donations (creation, billing, failure states, linking)? — https://help.bloomerang.com/en/articles/13382639-recurring-payment-management
- [Beta] Transactions Summary Report — Answers: How does the Transactions Summary Report work and what does it include (useful for “my totals don't match” questions)? — https://help.bloomerang.com/en/articles/13382612-beta-transactions-summary-report

### Engineering / internal “how it works” references

- [Service Integrations Standard Fields (sheet)](https://docs.google.com/spreadsheets/d/1YLLzRHiwXyg_kO0PDlEW8Yap5h8VUDHTAJp49VwOiCY) — Answers: What are the exact export field names/definitions (Gift Assist fields, recurring fields, P2P registration fields, package fields, etc.) used to reason about mappings and “what should export”?
- [P2P Registration Configuration and Reporting](https://www.notion.so/P2P-Registration-Configuration-and-Reporting-2e1f8da2e76f8066a386caa66d604e4a?pvs=21) — Answers: For P2P registrations, where are the configuration/reporting details (including Gift Assist placement and reporting expectations)?
- [1Pay Detailed Feature Comparison for Supporter-facing Forms](https://www.notion.so/1Pay-Detailed-Feature-Comparison-for-Supporter-facing-Forms-Giving-Team-20ff8da2e76f80fda9a6f2f23c50a812?pvs=21) — Answers: What is expected vs. not supported/behavior differences for supporter-facing 1Pay forms?
- [BF OOTB - Test Strategy](https://www.notion.so/BF-OOTB-Test-Strategy-319f8da2e76f80d78a80de337d34ab14?pvs=21) — Answers: What scenarios are explicitly covered/expected for OOTB Giving Platform behavior (including gift-assist, recurring, $0 registrations) and what combinations are considered in-scope?
- [Support Knowledgebase](https://www.notion.so/Support-Knowledgebase-394cd22caaec451e80debb32b03e1de1?pvs=21) — Answers: Where is the general internal Support knowledgebase that may contain repeatable answers/macros/process used during escalations?
- [Macros Cheat Sheet](https://www.notion.so/Macros-Cheat-Sheet-199f7fc732834793b64abbfe8b2fac22?pvs=21) — Answers: What standardized language/macros does Support use that often get pasted into escalations (useful for consistent responses and spotting known issues)?
- [Bloomerang Fundraising Support Slack Channel Guide](https://www.notion.so/Bloomerang-Fundraising-Support-Slack-Channel-Guide-b2cdc73ef0604f2dbc4bcfeb4fc9732a?pvs=21) — Answers: Which Slack channels to use for Fundraising support coordination/escalation?

### Strong-example Jira tickets (edge cases / gotchas)

- QG-40897 — Answers: Why Gift Assist splits across P2P registration line items (and why soft credits can look “partial”), plus the practical effect of the “Export Gift Assist as Separate Line Item” setting. — https://bloomerang.atlassian.net/browse/QG-40897
- QG-39141 — Answers: Why a $0 event registration may not show as an interaction when Gift Assist is split (making the line item not truly $0). — https://bloomerang.atlassian.net/browse/QG-39141
- QG-1652 — Answers: Historical + repeated customer pain around Gift Assist splitting, especially $0 registrations + optional donations + accounting implications. — https://bloomerang.atlassian.net/browse/QG-1652
- QG-35834 — Answers: Engineering detail + QA expectations for “Sync $0 transactions as Interactions” (including interaction custom mappings). — https://bloomerang.atlassian.net/browse/QG-35834
- DOC-2135 — Answers: Which parts of the Bloomerang CRM integration help article set are known to be unclear/outdated (useful when triaging “docs mismatch” questions). — https://bloomerang.atlassian.net/browse/DOC-2135

### Notes on CRM export mapping coverage

For CRM-specific export mapping (DonorPerfect, eTapestry, Virtuous, Bloomerang), start from the Bloomerang Fundraising helpdesk collection above and search within it for the relevant CRM name and “integration” / “export” / “mapping”. If a customer is referencing older guidance, cross-check the legacy Qgiv helpdesk.