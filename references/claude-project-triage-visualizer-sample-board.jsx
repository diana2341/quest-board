// Generated: 2026-03-30
import { useState, useMemo } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const STATUS_ORDER = {
  "needs-response":0,"awaiting-reply":1,"in-discussion":2,
  "watching":3,"in-progress":4,"pending":5,"ticket-created":6,"backlog":7,"resolved":8,
};
const PRIORITY_ORDER = { Critical:0,High:1,Medium:2,Low:3 };

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SLACK_ITEMS = [
  // ── Active / needs attention ──
  {
    key:"SL-026", title:"TIER3-7451 – Bloomerang export giving issues (unknown error)",
    subtype:"Integration", statusKey:"needs-response", priority:"Medium",
    assignee:"Brett Gross", created:"2026-03-17",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA",
    replies:2,
    summary:"John filed TIER3-7451 for a Bloomerang export giving an unusual error. Brett hasn't responded yet.",
    latestReply:{ author:"John Hirsch", isTeam:false, text:"Hello Data Team — opened a ticket for ya'll to look into. Not sure why this export is giving issues." },
  },
  {
    key:"SL-027", title:"TIER3-7583 – Bloomerang integration exports failing w/ weird error code",
    subtype:"Integration", statusKey:"needs-response", priority:"High",
    assignee:null, created:"2026-03-27",
    url:"https://bloomerang.atlassian.net/browse/TIER3-7583",
    replies:1,
    summary:"John filed TIER3-7583 Mar 27 and is asking someone to look at it Monday. Org is angry — retrying isn't working and the error code is unusual. John will be out Monday but lurking.",
    latestReply:{ author:"John Hirsch", isTeam:false, text:"Sorry but come Monday can I get someone to look at this for me: TIER3-7583. They are angy as retrying isnt working for them and its a weird error code." },
  },
  {
    key:"SL-028", title:"IAJF (446412) – DP billing address not exporting to mapped field",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Medium",
    assignee:"Brett Gross", created:"2026-03-19",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA",
    replies:6,
    summary:"Iranian American Jewish Federation says billing address isn't exporting to their mapped DP field. Brett investigated and is confident the issue is not on Qgiv's end — data package is sent correctly with no errors. Org not responding to Ryan's emails.",
    latestReply:{ author:"Brett Gross", isTeam:true, text:"Alright, cool. Well when they get back with you, if they give you anymore information let me know. And yeah, I think you're right. I feel pretty confident that this issue is not coming from our end." },
  },
  {
    key:"SL-029", title:"Makor Hebrew Foundation – Zapier only picking up 33 of 86 transactions",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Medium",
    assignee:"Brett Gross", created:"2026-03-20",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA",
    replies:12,
    summary:"Zapier only zapping 33 of 86 transactions for a given date range. Brett found the cause: API key only covers public forms, not mobile forms. Awaiting org confirmation of API key details before creating T3.",
    latestReply:{ author:"John Hirsch", isTeam:false, text:"obviously awaiting confirmation it doesnt particularly help that they are already extremely uncertain how to get an API key" },
  },
  {
    key:"SL-030", title:"Bread of Life Mission – DP duplicate constituent on export",
    subtype:"Integration", statusKey:"in-discussion", priority:"Medium",
    assignee:"Brett Gross", created:"2026-03-20",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA",
    replies:8,
    summary:"Joy Hayward appears to have two constituent records in DP. Brett believes it's because the donor record was changed from Organization to Individual type at some point, causing matching to break. Still confirming.",
    latestReply:{ author:"Brett Gross", isTeam:true, text:"I am pretty sure that organization and individual donations are treated different, but still checking to completely confirm." },
  },
  {
    key:"SL-031", title:"Data-2662 – B&S filter causing wrong date filtering in Transaction Report",
    subtype:"Reporting", statusKey:"in-discussion", priority:"Medium",
    assignee:"Brett Gross", created:"2026-03-20",
    jiraRef:"DATA-2662",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA",
    replies:5,
    summary:"Grant shared a question from Ryan about DATA-2662. Brett doesn't have enough context yet and is digging in.",
    latestReply:{ author:"Brett Gross", isTeam:true, text:"Yeah I will take a look and see." },
  },
  // ── Awaiting reply (older) ──
  {
    key:"SL-002", title:"SFCI – qgiv2 package fields not appearing on Donations page layout",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"High",
    assignee:"Glenn Welser", created:"2026-03-11", jiraRef:"TIER3-7411",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773235612318009",
    replies:18,
    summary:"Expired package license confirmed as cause. Client can grant ISV access to sandbox but not prod. Jay at RevOps passed investigation to Trevor. TIER3-7411 filed for tracking.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Ah, gotcha, whatever is easiest. We should just be tracking an issue like this in case we see it again in the future. I linked this thread in the ticket so there's at least that" },
  },
  {
    key:"SL-007", title:"Odd CC integration error – Greater Tampa Bay Area Council (458944)",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Medium",
    assignee:"Ryan Floyd", created:"2026-03-06",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772816609977169",
    replies:5,
    summary:"Constant Contact integration error. Glenn suspects a client-side workflow sending to sms_channel with an improperly formatted phone number. Ryan asked org to check with CC support — no response yet.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Not yet, I asked them to reach out to CC support to see if they had some custom rules or things like that setup and they haven't gotten back to me yet" },
  },
  {
    key:"SL-021", title:"TIER3-6668 – DonorPerfect 404 on searchForDonor",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Medium",
    assignee:"Garrett Moncrief", created:"2026-02-27",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772203403655549",
    replies:4,
    summary:"DP export returning 404 on searchForDonor. Garrett suspects invalid mappings or a changed DP API key. Ryan is following up with the org on both.",
    latestReply:{ author:"Garrett Moncrief", isTeam:true, text:"Thanks, let me know if there's anything else we can do from our end." },
  },
  {
    key:"SL-022", title:"TIER3-7140 – 1Pay signup authentication issues",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Medium",
    assignee:"Mary Donahue", created:"2026-02-26",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772123138680789",
    replies:4,
    summary:"Infrequent auth failures during 1Pay signup. Mary diagnosed it as likely an SSO issue. Ball is in Dylan/T3's court.",
    latestReply:{ author:"Mary Donahue", isTeam:true, text:"the onboarding form relies on a successful SSO connection and it sounds like the user can't even get from CRM to Fundraising using the app switcher which seems to indicate a problem with SSO" },
  },
  {
    key:"SL-025", title:"Dedication-to-fund mapping enhancement",
    subtype:"Integration", statusKey:"awaiting-reply", priority:"Low",
    assignee:"Trevor Hillsgrove", created:"2026-03-02",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772459871183999",
    replies:1,
    summary:"Ryan asked if dedications can be mapped to a specific CRM fund. Trevor looped in Brian and noted tributes may already handle this — asked Ryan to clarify use case.",
    latestReply:{ author:"Trevor Hillsgrove", isTeam:true, text:"Does the client have a particular workflow or use case that would require changing funds based on a dedication, that tributes do not work for?" },
  },
  // ── Ticket created / resolved ──
  {
    key:"SL-001", title:"Soft credit matching logic for SF – same as org settings?",
    subtype:"Integration", statusKey:"resolved", priority:"Low",
    assignee:"Glenn Welser", created:"2026-03-12",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773322596394429",
    replies:2,
    summary:"Ryan asked whether SF soft credit matching uses the same logic as the org's CRM settings. Glenn confirmed it does.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"ok cool, thanks for confirming" },
  },
  {
    key:"SL-003", title:"Junior Achievement Greater Cleveland – BCRM export stuck, WSDL load failure",
    subtype:"Integration", statusKey:"resolved", priority:"High",
    assignee:"Glenn Welser", created:"2026-03-10",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773168194713409",
    replies:13,
    summary:"JA Greater Cleveland export stuck since 2/24 with a WSDL error on BCRM's side. Ryan unlocked the export and it went through fine.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Oh yeah my bad, I unlocked the export and it went over with no issues, not sure why it locked in the first place but it's working now" },
  },
  {
    key:"SL-004", title:"Bloomerang matching logic in connector – uses CRM matching logic?",
    subtype:"Integration", statusKey:"resolved", priority:"Low",
    assignee:"Glenn Welser", created:"2026-03-09",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773086577424449",
    replies:2,
    summary:"Chris asked for clarification on whether Bloomerang matching in the connector uses the CRM merge endpoint. Glenn confirmed it does.",
    latestReply:{ author:"Chris Morata", isTeam:false, text:"Thank you so much Glenn!" },
  },
  {
    key:"SL-005", title:"TIER3-7307 – Registration sync stuck in-progress for a month",
    subtype:"Reporting", statusKey:"resolved", priority:"Medium",
    assignee:"Glenn Welser", created:"2026-03-09", jiraRef:"TIER3-7307",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773084579727319",
    replies:13,
    summary:"Reg sync for Jenny Wan stuck since Feb 11. Glenn found weird database call patterns, confirmed interaction was created, ran fix queries. Org is back up.",
    latestReply:{ author:"Glenn Welser", isTeam:true, text:"Queries have been run. The reg sync is no longer in progress. They should be all set." },
  },
  {
    key:"SL-006", title:"Queue job worker down since Mar 5 – 93k export jobs stuck",
    subtype:"Integration", statusKey:"resolved", priority:"Critical",
    assignee:"Garrett Moncrief", created:"2026-03-09", jiraRef:"TIER3-7305",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1773070529943589",
    replies:32,
    summary:"QueueJobWorker.cron.php stopped completing runs as of Mar 5 12:10pm. ~93k jobs stuck in PROCESSING. Garrett identified a clean hard break tied to OOC 4.0.9.2. Fix deployed.",
    latestReply:{ author:"Garrett Moncrief", isTeam:true, text:"WE ARE BACK 🎉 — this is deployed." },
  },
  {
    key:"SL-008", title:"Show unmapped forms/products/restrictions in CRM – possible?",
    subtype:"Integration", statusKey:"ticket-created", priority:"Low",
    assignee:"Ryan Floyd", created:"2026-03-06", jiraRef:"QG-41863",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772805614295289",
    replies:17,
    summary:"Client wants visibility into unmapped entities. Glenn confirmed only 14 unmapped rows for the requesting org. Brian asked Ryan to file a ticket.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Filed QG-41863" },
  },
  {
    key:"SL-009", title:"Summary report option for standard donation/registration reports",
    subtype:"Reporting", statusKey:"ticket-created", priority:"Low",
    assignee:"Glenn Welser", created:"2026-03-03",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772569546463319",
    replies:4,
    summary:"Client wants summary format on donation/registration reports. Glenn explained legacy reports won't get this — it's on the reporting redesign roadmap.",
    latestReply:{ author:"Glenn Welser", isTeam:true, text:"What's the org that made this request?" },
  },
  {
    key:"SL-010", title:"TIER3-7221 – False-positive export failures, possible silent skip bug",
    subtype:"Integration", statusKey:"ticket-created", priority:"Medium",
    assignee:"Glenn Welser", created:"2026-03-02", jiraRef:"DATA-2771",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772478635177369",
    replies:7,
    summary:"DP exports showing as failures on Qgiv side but appearing correctly in DonorPerfect. Glenn found a potential silent-skip bug where a transaction is skipped without being marked as excluded.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Filed DATA-2771" },
  },
  {
    key:"SL-011", title:"TIER3-6672 – Mailchimp double-connector causing unsubscribe issue",
    subtype:"Integration", statusKey:"ticket-created", priority:"Medium",
    assignee:"Brian Duddy", created:"2026-02-19", jiraRef:"DATA-2724",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1771514402846539",
    replies:22,
    summary:"Org has both Fundraising and CRM Mailchimp connectors active. Settings from one don't carry to the other, causing contacts to sync as unsubscribed. Brian filed DATA-2724 for UX warning copy.",
    latestReply:{ author:"Brian Duddy", isTeam:true, text:"Added ticket with the new wording: DATA-2724" },
  },
  {
    key:"SL-012", title:"TIER3-6923 – Donor summary history page not loading for large orgs",
    subtype:"Reporting", statusKey:"ticket-created", priority:"Medium",
    assignee:"Garrett Moncrief", created:"2026-02-23", jiraRef:"DATA-2689",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1771878974618029",
    replies:14,
    summary:"Donor summary page blank for large org. JSON payload too large to render the page. Garrett filed DATA-2689.",
    latestReply:{ author:"Garrett Moncrief", isTeam:true, text:"Linked DATA-2689 to the T3 ticket." },
  },
  {
    key:"SL-013", title:"TIER3-7095 – Donation Name showing in admin notifications for multi-restriction forms",
    subtype:"Reporting", statusKey:"ticket-created", priority:"Medium",
    assignee:"Garrett Moncrief", created:"2026-02-20", jiraRef:"BFG-3488",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1771621864678979",
    replies:58,
    summary:"Amount names set before enabling multi-restriction giving persist in TransDonation and show in notifications. Garrett fixed org's stale amount names and filed BFG-3488 for a root fix.",
    latestReply:{ author:"Garrett Moncrief", isTeam:true, text:"Talked to Sandra — she agrees it's buggy. Created BFG-3488 for the fix." },
  },
  {
    key:"SL-014", title:"VirtuousCRM trappables – Union Mission Ministries (437262)",
    subtype:"Integration", statusKey:"resolved", priority:"High",
    assignee:"Garrett Moncrief", created:"2026-02-19", jiraRef:"TIER3-7058",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1771525844581739",
    replies:24,
    summary:"API returning 200 with empty body caused parseApiResponse to set data to a string instead of array. Garrett deployed hotfix. Org confirmed working.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Huge, thanks for your help on this one guys" },
  },
  {
    key:"SL-015", title:"P2P Registrant Role applied to donor constituent instead of participant",
    subtype:"Reporting", statusKey:"ticket-created", priority:"Medium",
    assignee:"Ryan Floyd", created:"2026-02-26",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772116055200419",
    replies:2,
    summary:"Donor made to a team captain is getting the captain's Registrant Role applied to the donor's constituent record. Garrett confirmed it's a bug.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Submitting ticket now, thanks" },
  },
  {
    key:"SL-016", title:"Per-package custom field only exporting last answer to CRM",
    subtype:"Integration", statusKey:"ticket-created", priority:"Medium",
    assignee:"Garrett Moncrief", created:"2026-02-25", jiraRef:"DATA-2735",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772045757648159",
    replies:8,
    summary:"Registrant with two packages answering a per-package field — only the second answer exports to CRM. Garrett confirmed this looks wrong. Filed DATA-2735.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Filed DATA-2735" },
  },
  {
    key:"SL-017", title:"CRM reverse sync – existing tickets?",
    subtype:"Integration", statusKey:"ticket-created", priority:"Low",
    assignee:"Glenn Welser", created:"2026-03-05",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772759386857649",
    replies:4,
    summary:"Ryan asked if any tickets exist for syncing data from CRM back to Fundraising. Glenn confirmed nothing on the roadmap and suggested filing an enhancement ticket.",
    latestReply:{ author:"Glenn Welser", isTeam:true, text:"I'd say let's get that in a ticket so it has visibility." },
  },
  {
    key:"SL-018", title:"JA Western PA (441530) – Blackbaud export spinning since 2/27",
    subtype:"Integration", statusKey:"ticket-created", priority:"Medium",
    assignee:"Glenn Welser", created:"2026-03-05", jiraRef:"TIER3-7443",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772740012559159",
    replies:5,
    summary:"JA Western PA export stuck in progress since 2/27. John filed TIER3-7443. Brett confirmed exports on the 12th were successful.",
    latestReply:{ author:"John Hirsch", isTeam:false, text:"Done sorry again about that — TIER3-7443" },
  },
  {
    key:"SL-019", title:"CRM system field mapping – Recognition Name enhancement",
    subtype:"Integration", statusKey:"ticket-created", priority:"Low",
    assignee:"Ryan Floyd", created:"2026-03-05",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772719218382829",
    replies:7,
    summary:"Client wants to map a custom field to the standard Recognition Name field in CRM. Glenn confirmed it's feasible. Ryan filing enhancement tickets.",
    latestReply:{ author:"Ryan Floyd", isTeam:false, text:"Sounds good I'll get those in, thanks for looking at this" },
  },
  {
    key:"SL-020", title:"Data insight usage stats – churn, retention, at-risk",
    subtype:"Reporting", statusKey:"resolved", priority:"Low",
    assignee:"Grant Iverson", created:"2026-03-04",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772650112069269",
    replies:16,
    summary:"Chris asked for usage data on specific dashboard insights. Grant wrote a query covering all insights, Glenn ran it on prod and returned results.",
    latestReply:{ author:"Grant Iverson", isTeam:true, text:"Ok, sounds good. If you need anything else, just let us know" },
  },
  {
    key:"SL-023", title:"Transactions Summary Report redesign – public knowledge?",
    subtype:"Reporting", statusKey:"resolved", priority:"Low",
    assignee:"Trevor Hillsgrove", created:"2026-02-28",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772307916598599",
    replies:9,
    summary:"Ryan wanted to confirm the Transaction Summary Report redesign was publicly announced before telling clients. Trevor confirmed it's on the public helpdesk.",
    latestReply:{ author:"Trevor Hillsgrove", isTeam:true, text:"Aha, yep I remember that ticket! Since this one is a pretty particularly specific use case, it might not hurt to try this ghosted in with Chrome's mobile view emulation thing." },
  },
  {
    key:"SL-024", title:"Console tool / B&S discrepancy – Pregnancy Help org (458692)",
    subtype:"Reporting", statusKey:"ticket-created", priority:"Medium",
    assignee:"Garrett Moncrief", created:"2026-02-27",
    url:"https://teambloomerang.slack.com/archives/C06PV8Y48LA/p1772218278929389",
    replies:23,
    summary:"Ryan found a $104 B&S discrepancy. Garrett helped use the console tool to identify a reversed chargeback from Dec as the likely cause. Brett confirmed Transaction Report double-counts fulfilled promises — filed as a bug.",
    latestReply:{ author:"Brett Gross", isTeam:true, text:"So I would say this is a bug then" },
  },
];

const T3_ITEMS = [
  { key:"TIER3-7583", title:"Bloomerang Integration: Exports Failing w/ Weird Error Code", subtype:"Integration", statusKey:"backlog", priority:"High", assignee:null, created:"2026-03-27", url:"https://bloomerang.atlassian.net/browse/TIER3-7583", summary:"Exports failing with an unusual error code that doesn't match known patterns. John flagged for Data team attention on Monday.", latestReply:null },
  { key:"TIER3-7443", title:"Blackbaud Integration: Export Issues", subtype:"Integration", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-17", url:"https://bloomerang.atlassian.net/browse/TIER3-7443", summary:"JA Western PA Blackbaud export stuck — filed by John after Glenn asked if it had gone to T3. Exports confirmed working as of Mar 12.", latestReply:null },
  { key:"TIER3-7411", title:"SFCI – qgiv2 package fields not visible, expired package license", subtype:"Integration", statusKey:"backlog", priority:"High", assignee:null, created:"2026-03-13", url:"https://bloomerang.atlassian.net/browse/TIER3-7411", summary:"Ticket filed by Ryan to track the SFCI expired Salesforce package license investigation. Jay at RevOps passed to Trevor.", latestReply:null },
  { key:"TIER3-7268", title:"Transaction Showing incorrect total in reporting", subtype:"Reporting", statusKey:"in-progress", priority:"Medium", assignee:"Dylan Gonzalez", created:"2026-03-05", url:"https://bloomerang.atlassian.net/browse/TIER3-7268", summary:"Transaction report shows wrong total for a specific transaction. In progress with Dylan Gonzalez.", latestReply:null },
  { key:"TIER3-7240", title:"Discrepancy Between Event Breakdown Dashboard and Transaction Report", subtype:"Reporting", statusKey:"pending", priority:"High", assignee:"Dylan Gonzalez", created:"2026-03-03", url:"https://bloomerang.atlassian.net/browse/TIER3-7240", summary:"Numbers in event breakdown dashboard don't align with transaction report export. Pending with Dylan Gonzalez.", latestReply:null },
  { key:"TIER3-7200", title:"Unverified Matching Donations not being Applied to donors in custom report", subtype:"Reporting", statusKey:"pending", priority:"Medium", assignee:"Dylan Gonzalez", created:"2026-02-28", url:"https://bloomerang.atlassian.net/browse/TIER3-7200", summary:"Unverified matching donations missing from donor custom report output. Pending with Dylan Gonzalez.", latestReply:null },
  { key:"TIER3-870", title:"Custom fields duplicating in receipt and admin notifications", subtype:"Receipts", statusKey:"pending", priority:"Medium", assignee:"Dylan Gonzalez", created:"2025-12-05", url:"https://bloomerang.atlassian.net/browse/TIER3-870", summary:"Custom fields appearing twice in receipt and admin notification emails. Currently blocked.", latestReply:null },
];

const BUG_ITEMS = [
  { key:"DATA-2942", title:"[Integration UI] Integration Activation modal fails to be locked in place when user scrolls", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-27", url:"https://bloomerang.atlassian.net/browse/DATA-2942", summary:"The integration activation modal scrolls with the page instead of staying fixed as an overlay.", latestReply:null },
  { key:"DATA-2936", title:"Discrepancy between Form Dashboard for events and Transaction Report", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-25", url:"https://bloomerang.atlassian.net/browse/DATA-2936", summary:"Numbers on the form dashboard for events don't match the transaction report.", latestReply:null },
  { key:"DATA-2826", title:"Offline Check transaction details shows link to web confirmation", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-16", url:"https://bloomerang.atlassian.net/browse/DATA-2826", summary:"Offline check transaction detail page incorrectly shows a link to the web confirmation page.", latestReply:null },
  { key:"DATA-2815", title:"platform-navigation: Help and User avatar dropdowns displace elements instead of floating as overlays", subtype:"Bug", statusKey:"backlog", priority:"Low", assignee:null, created:"2026-03-11", url:"https://bloomerang.atlassian.net/browse/DATA-2815", summary:"Help and user avatar dropdowns push page content down instead of floating as overlays.", latestReply:null },
  { key:"DATA-2811", title:"/control/404/ renders both platform nav and admin nav simultaneously with missing styles", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-11", url:"https://bloomerang.atlassian.net/browse/DATA-2811", summary:"404 page renders both nav bars at once with missing styles.", latestReply:null },
  { key:"DATA-2807", title:"Error message references Terms of Service instead of Acceptable Use Policy on New User invite page", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-10", url:"https://bloomerang.atlassian.net/browse/DATA-2807", summary:"Wrong policy name shown in error message on New User invite page.", latestReply:null },
  { key:"DATA-2787", title:"%EventContactEmail% not being used for P2P sender system emails", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-03-09", url:"https://bloomerang.atlassian.net/browse/DATA-2787", summary:"P2P sender system emails ignoring the %EventContactEmail% variable.", latestReply:null },
  { key:"DATA-2735", title:"Per Package Custom Fields only Exporting Last Answer", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-02-27", url:"https://bloomerang.atlassian.net/browse/DATA-2735", summary:"When multiple packages answered, only the last answer exports to CRM.", latestReply:null },
  { key:"DATA-2717", title:"Registrant Role applying role to donors on export", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-02-26", url:"https://bloomerang.atlassian.net/browse/DATA-2717", summary:"Participant's registrant role incorrectly applied to the donor's constituent record on export.", latestReply:null },
  { key:"DATA-2689", title:"[Donor Summary History] shows 'Something went wrong.' for large orgs", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-02-24", url:"https://bloomerang.atlassian.net/browse/DATA-2689", summary:"Donor summary history page fails to load for orgs with large history records due to oversized JSON payload.", latestReply:null },
  { key:"DATA-2682", title:"Export Queue Clear destroys original QueueJob parameters preventing rescheduling", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-02-23", url:"https://bloomerang.atlassian.net/browse/DATA-2682", summary:"Clearing export queue destroys original job params, preventing rescheduling.", latestReply:null },
  { key:"DATA-2662", title:"[Transaction Report] 'Batches and Settlements' filter causes wrong date filtering", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-02-20", url:"https://bloomerang.atlassian.net/browse/DATA-2662", summary:"Search doesn't filter by correct date values when Batches and Settlements filter is applied.", latestReply:null },
  { key:"DATA-2631", title:"Dashboard insight goals allow non-numeric characters and negative values", subtype:"Bug", statusKey:"in-progress", priority:"Medium", assignee:"Diana Ponce", created:"2026-02-13", url:"https://bloomerang.atlassian.net/browse/DATA-2631", summary:"Goal input field on dashboard insights doesn't validate — accepts letters and negatives. In Code Review — Diana Ponce.", latestReply:null },
  { key:"DATA-2480", title:"Canadian locale causes date picker to display wrong date visually", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-29", url:"https://bloomerang.atlassian.net/browse/DATA-2480", summary:"Date picker renders incorrect date for users in Canadian locale.", latestReply:null },
  { key:"DATA-2472", title:"Applied dashboard filters cannot be individually removed", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-28", url:"https://bloomerang.atlassian.net/browse/DATA-2472", summary:"Once filters are applied on the dashboard, there's no way to remove them one at a time.", latestReply:null },
  { key:"DATA-2455", title:"[Notifications] P2P admin notifications should display Show Name/Amount not Anonymous", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-27", url:"https://bloomerang.atlassian.net/browse/DATA-2455", summary:"P2P admin notification emails show Anonymous field instead of Show Name / Show Amount.", latestReply:null },
  { key:"DATA-2445", title:"Dashboard insight returns type error in console with blank search input", subtype:"Bug", statusKey:"backlog", priority:"Low", assignee:null, created:"2026-01-26", url:"https://bloomerang.atlassian.net/browse/DATA-2445", summary:"Submitting blank search on dashboard insight throws a type error in browser console.", latestReply:null },
  { key:"DATA-2437", title:"Recurring Donation Receipts Amount Pledged Field Not Updating", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-23", url:"https://bloomerang.atlassian.net/browse/DATA-2437", summary:"Amount Pledged field in recurring donation receipts doesn't update when the pledge amount changes.", latestReply:null },
  { key:"DATA-2436", title:"[Integration Settings] Removing End Date doesn't disable save or clear unsaved state", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-22", url:"https://bloomerang.atlassian.net/browse/DATA-2436", summary:"Removing an End Date from integration settings leaves the save button enabled and shows unsaved changes incorrectly.", latestReply:null },
  { key:"DATA-2421", title:"[Integration] Non-date character can be submitted in date field", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-16", url:"https://bloomerang.atlassian.net/browse/DATA-2421", summary:"Integration settings date field accepts non-date characters — no input validation.", latestReply:null },
  { key:"DATA-2381", title:"[Bloomerang Integration] CRM showing blank field for pick-multiple fields with multiple selections", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-12", url:"https://bloomerang.atlassian.net/browse/DATA-2381", summary:"CRM shows blank value for pick-multiple custom fields when more than one option is selected.", latestReply:null },
  { key:"DATA-2352", title:"[Donor Perfect] writing off pledges with unexported installments results in multiple pledges", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-05", url:"https://bloomerang.atlassian.net/browse/DATA-2352", summary:"Writing off a pledge with unexported installments in DonorPerfect creates duplicate pledge records.", latestReply:null },
  { key:"DATA-2351", title:"Field Group Custom Fields Not being added to Custom Reports", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2026-01-05", url:"https://bloomerang.atlassian.net/browse/DATA-2351", summary:"Custom fields belonging to field groups are not appearing as options in custom report builder.", latestReply:null },
  { key:"DATA-2282", title:"New Titles Not Being Added to list when editing Transaction Personal Info", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-12-17", url:"https://bloomerang.atlassian.net/browse/DATA-2282", summary:"Newly entered title values don't persist to the title dropdown when editing transaction personal info.", latestReply:null },
  { key:"DATA-2241", title:"Implement Package Wide custom field assignment logic to all integrations", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-12-09", url:"https://bloomerang.atlassian.net/browse/DATA-2241", summary:"Package-wide custom field assignment logic exists for some integrations but hasn't been extended to all.", latestReply:null },
  { key:"DATA-2236", title:"QB Integration - Default value fields hide options and search key when user deselects field", subtype:"Bug", statusKey:"backlog", priority:"Low", assignee:null, created:"2025-12-05", url:"https://bloomerang.atlassian.net/browse/DATA-2236", summary:"In QuickBooks integration settings, deselecting a field with default values causes the options and search key to disappear.", latestReply:null },
  { key:"DATA-2234", title:"ValueError: array_combine() keys/values count mismatch", subtype:"Bug", statusKey:"backlog", priority:"Low", assignee:null, created:"2025-12-05", url:"https://bloomerang.atlassian.net/browse/DATA-2234", summary:"PHP ValueError thrown when array_combine is called with mismatched key/value array counts.", latestReply:null },
  { key:"DATA-2230", title:"[Report Redesign] Applying sort to column with filter-by-value unexpectedly applies filter", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-12-04", url:"https://bloomerang.atlassian.net/browse/DATA-2230", summary:"Sorting a column that has a filter-by-value component unexpectedly triggers the filter as well.", latestReply:null },
  { key:"DATA-2229", title:"[Report Redesign] Date filter reset modifies URL params instead of removing them", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-12-04", url:"https://bloomerang.atlassian.net/browse/DATA-2229", summary:"Resetting a date filter in the report redesign modifies URL parameters rather than removing them cleanly.", latestReply:null },
  { key:"DATA-2213", title:"[Schedule Exports] hasUnexportedTransactions should not pull in hidden Transactions", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-12-03", url:"https://bloomerang.atlassian.net/browse/DATA-2213", summary:"Scheduled export check incorrectly includes hidden transactions when determining if unexported transactions exist.", latestReply:null },
  { key:"DATA-2080", title:"Custom Field Not Mapping To CRM", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-11-17", url:"https://bloomerang.atlassian.net/browse/DATA-2080", summary:"A specific custom field type fails to map through to CRM on export.", latestReply:null },
  { key:"DATA-2057", title:"Receipt Links Incorrectly Redirecting to Events List Page", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-11-10", url:"https://bloomerang.atlassian.net/browse/DATA-2057", summary:"The link in invoice PDF receipts does not correctly navigate the registrant to their fulfillment page.", latestReply:null },
  { key:"DATA-1944", title:"Data Insight with form data loads endlessly if user's form reporting permission is removed", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-10-24", url:"https://bloomerang.atlassian.net/browse/DATA-1944", summary:"A data insight that includes form data enters an endless loading state when the viewing user loses form reporting permissions.", latestReply:null },
  { key:"DATA-740", title:"Event Custom Fields Being Pulled Into Donation Report Fields", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-07-03", url:"https://bloomerang.atlassian.net/browse/DATA-740", summary:"Event-specific custom fields are incorrectly appearing in the donation report field options.", latestReply:null },
  { key:"DATA-739", title:"custom event transaction fields duplicating in %EventFields%", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2025-07-03", url:"https://bloomerang.atlassian.net/browse/DATA-739", summary:"Custom event transaction fields are being duplicated when rendered via the %EventFields% template variable.", latestReply:null },
  { key:"DATA-325", title:"Auction purchase items report isn't showing each row", subtype:"Bug", statusKey:"backlog", priority:"Medium", assignee:null, created:"2024-10-09", url:"https://bloomerang.atlassian.net/browse/DATA-325", summary:"Auction purchase items report omits some rows, not showing all purchased items.", latestReply:null },
];

const ALL_ITEMS = [
  ...SLACK_ITEMS.map(i => ({ ...i, source:"slack" })),
  ...T3_ITEMS.map(i => ({ ...i, source:"tier3" })),
  ...BUG_ITEMS.map(i => ({ ...i, source:"data-bug" })),
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const daysSince = d => Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
const isResolved = i => i.statusKey === "resolved" || (i.source === "slack" && i.statusKey === "ticket-created");

// ─── STYLE MAPS ───────────────────────────────────────────────────────────────
const SRC_STYLE = {
  slack:      { label:"Slack",  bg:"#FFF7ED", text:"#C2410C", border:"#FED7AA" },
  "tier3":    { label:"TIER3",  bg:"#F0FDF4", text:"#15803D", border:"#BBF7D0" },
  "data-bug": { label:"Bug",    bg:"#FEF2F2", text:"#B91C1C", border:"#FECACA" },
};
const SUBTYPE_STYLE = {
  Reporting:   { bg:"#EFF6FF", text:"#1D4ED8", border:"#BFDBFE" },
  Receipts:    { bg:"#FFF7ED", text:"#C2410C", border:"#FED7AA" },
  Integration: { bg:"#F0FDF4", text:"#15803D", border:"#BBF7D0" },
  Bug:         { bg:"#FEF2F2", text:"#B91C1C", border:"#FECACA" },
};
const STATUS_STYLE = {
  "needs-response": { bg:"#FEF2F2", text:"#B91C1C", border:"#FECACA", dot:"#DC2626", label:"Needs response" },
  "awaiting-reply": { bg:"#FFFBEB", text:"#92400E", border:"#FDE68A", dot:"#D97706", label:"Awaiting reply" },
  "in-discussion":  { bg:"#EFF6FF", text:"#1E40AF", border:"#BFDBFE", dot:"#3B82F6", label:"In discussion" },
  "watching":       { bg:"#F5F3FF", text:"#5B21B6", border:"#DDD6FE", dot:"#7C3AED", label:"Watching" },
  "in-progress":    { bg:"#EFF6FF", text:"#1E40AF", border:"#BFDBFE", dot:"#2563EB", label:"In progress" },
  "pending":        { bg:"#FFF7ED", text:"#C2410C", border:"#FED7AA", dot:"#EA580C", label:"Pending" },
  "ticket-created": { bg:"#F0FDF4", text:"#166534", border:"#BBF7D0", dot:"#16A34A", label:"Ticket created" },
  "backlog":        { bg:"#F8FAFC", text:"#475569", border:"#E2E8F0", dot:"#94A3B8", label:"Backlog" },
  "resolved":       { bg:"#F0FDF4", text:"#14532D", border:"#BBF7D0", dot:"#15803D", label:"Resolved" },
};
const PRI_COLOR = { Critical:"#DC2626", High:"#EA580C", Medium:"#CA8A04", Low:"#16A34A" };

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function Pill({ bg, text, border, children }) {
  return (
    <span style={{ fontSize:10, fontWeight:600, padding:"1px 7px", borderRadius:99,
      background:bg, color:text, border:`1px solid ${border||bg}`,
      letterSpacing:"0.03em", whiteSpace:"nowrap", flexShrink:0 }}>
      {children}
    </span>
  );
}

function StatusPill({ statusKey }) {
  const s = STATUS_STYLE[statusKey] || {};
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, fontSize:10,
      fontWeight:600, padding:"1px 7px", borderRadius:99,
      background:s.bg, color:s.text, border:`1px solid ${s.border}`,
      letterSpacing:"0.03em", whiteSpace:"nowrap" }}>
      <span style={{ width:5, height:5, borderRadius:"50%", background:s.dot, flexShrink:0 }} />
      {s.label}
    </span>
  );
}

function Chip({ label, active, count, onClick, accent="#2563EB" }) {
  return (
    <button onClick={onClick} style={{
      display:"inline-flex", alignItems:"center", gap:5, padding:"4px 11px",
      borderRadius:99, border:`1px solid ${active ? accent : "#E5E7EB"}`,
      background:active ? accent : "white", color:active ? "white" : "#374151",
      fontSize:12, fontWeight:500, cursor:"pointer", whiteSpace:"nowrap",
      lineHeight:1.5, fontFamily:"inherit", transition:"all 0.12s",
    }}>
      {label}
      {count !== undefined && (
        <span style={{ fontSize:10, fontWeight:700, padding:"0 5px", borderRadius:99,
          background:active ? "rgba(255,255,255,0.22)" : "#F3F4F6",
          color:active ? "white" : "#6B7280" }}>{count}</span>
      )}
    </button>
  );
}

function StatCard({ label, value, sub, color, onClick, active }) {
  return (
    <div onClick={onClick} style={{
      background:active ? color+"12" : "white",
      border:`1px solid ${active ? color+"50" : "#F1F5F9"}`,
      borderRadius:10, padding:"12px 16px", flex:1, minWidth:0,
      cursor:"pointer", transition:"all 0.15s",
    }}>
      <div style={{ fontSize:10, color:"#94A3B8", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:5 }}>{label}</div>
      <div style={{ fontSize:28, fontWeight:800, color, lineHeight:1, marginBottom:3, letterSpacing:"-0.02em" }}>{value}</div>
      <div style={{ fontSize:11, color:"#94A3B8" }}>{sub}</div>
    </div>
  );
}

function NotesPanel({ item }) {
  return (
    <div style={{ margin:"0 16px 10px 33px", background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"10px 14px", fontSize:12 }}>
      <div style={{ display:"flex", gap:8, marginBottom: item.latestReply ? 10 : 0 }}>
        <span style={{ fontSize:10, fontWeight:700, color:"#94A3B8", textTransform:"uppercase", letterSpacing:"0.06em", whiteSpace:"nowrap", marginTop:1, minWidth:56 }}>Summary</span>
        <span style={{ color:"#374151", lineHeight:1.5 }}>{item.summary}</span>
      </div>
      {item.latestReply && (
        <div style={{ display:"flex", gap:8 }}>
          <span style={{ fontSize:10, fontWeight:700, color:"#94A3B8", textTransform:"uppercase", letterSpacing:"0.06em", whiteSpace:"nowrap", marginTop:1, minWidth:56 }}>Latest</span>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3, flexWrap:"wrap" }}>
              <span style={{ fontSize:11, fontWeight:600, color: item.latestReply.isTeam ? "#1D4ED8" : "#374151" }}>{item.latestReply.author}</span>
              {item.latestReply.isTeam && (
                <span style={{ fontSize:9, fontWeight:700, padding:"1px 5px", borderRadius:99, background:"#EFF6FF", color:"#1D4ED8", border:"1px solid #BFDBFE", textTransform:"uppercase", letterSpacing:"0.04em" }}>team</span>
              )}
            </div>
            <div style={{ color:"#6B7280", lineHeight:1.5, fontStyle:"italic" }}>"{item.latestReply.text}"</div>
          </div>
        </div>
      )}
      {item.jiraRef && (
        <div style={{ marginTop:10, paddingTop:8, borderTop:"1px solid #E2E8F0" }}>
          <a href={`https://bloomerang.atlassian.net/browse/${item.jiraRef}`} target="_blank" rel="noreferrer"
            style={{ fontSize:11, color:"#7C3AED", textDecoration:"none", fontFamily:"ui-monospace,monospace", fontWeight:500 }}
            onClick={e => e.stopPropagation()}>{item.jiraRef} ↗</a>
        </div>
      )}
    </div>
  );
}

function TicketRow({ item }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered]   = useState(false);
  const src  = SRC_STYLE[item.source] || {};
  const sub  = SUBTYPE_STYLE[item.subtype] || {};
  const age  = daysSince(item.created);
  const ageColor = age > 30 ? "#DC2626" : age > 14 ? "#D97706" : "#9CA3AF";
  const ageStr   = age === 0 ? "today" : age === 1 ? "1d" : `${age}d`;
  return (
    <div style={{ borderBottom:"1px solid #F3F4F6", background:hovered && !expanded ? "#FAFAFA" : "transparent", transition:"background 0.1s" }}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"10px 16px", cursor:"pointer" }}
        onClick={() => setExpanded(e => !e)}>
        <span style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:PRI_COLOR[item.priority]||"#9CA3AF", flexShrink:0, marginTop:5 }} title={item.priority} />
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", marginBottom:4 }}>
            <Pill bg={src.bg} text={src.text} border={src.border}>{src.label}</Pill>
            {item.subtype && item.source !== "data-bug" && (
              <Pill bg={sub.bg||"#F3F4F6"} text={sub.text||"#374151"} border={sub.border}>{item.subtype}</Pill>
            )}
            <span style={{ fontSize:11, fontFamily:"ui-monospace,monospace", color:"#94A3B8", flexShrink:0 }}>{item.key}</span>
            {item.jiraRef && (
              <span style={{ fontSize:10, fontFamily:"ui-monospace,monospace", color:"#7C3AED", background:"#F5F3FF", padding:"1px 6px", borderRadius:4, flexShrink:0 }}>{item.jiraRef}</span>
            )}
            <a href={item.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
              style={{ fontSize:13, fontWeight:500, color:"#111827", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", textDecoration:"none" }}>
              {item.title}
            </a>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
            <StatusPill statusKey={item.statusKey} />
            <span style={{ fontSize:11, color:item.assignee ? "#6B7280" : "#EF4444", fontStyle:item.assignee?"normal":"italic" }}>
              {item.assignee || "unassigned"}
            </span>
            {item.replies !== undefined && (
              <><span style={{ fontSize:11, color:"#D1D5DB" }}>·</span>
              <span style={{ fontSize:11, color:"#9CA3AF" }}>{item.replies} {item.replies===1?"reply":"replies"}</span></>
            )}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          <span style={{ fontSize:11, color:ageColor, fontFamily:"ui-monospace,monospace", whiteSpace:"nowrap" }}>{ageStr}</span>
          <span style={{ fontSize:11, color:"#94A3B8", display:"inline-block", transition:"transform 0.2s", transform:expanded?"rotate(180deg)":"rotate(0deg)", lineHeight:1 }}>▾</span>
        </div>
      </div>
      {expanded && <NotesPanel item={item} />}
    </div>
  );
}

function RotationBar({ rotation }) {
  const ini = rotation.name
    ? rotation.name.trim().split(" ").filter(Boolean).map(w=>w[0]).slice(0,2).join("").toUpperCase()
    : "?";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, background:"white", border:"1px solid #E2E8F0", borderRadius:10, padding:"10px 16px", marginBottom:20 }}>
      <div style={{ width:34, height:34, borderRadius:"50%", background:"#DBEAFE", color:"#1D4ED8", fontSize:12, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{ini}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:10, color:"#94A3B8", fontWeight:700, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:2 }}>On rotation</div>
        <div style={{ fontSize:13, fontWeight:600, color:"#0F172A", display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
          {rotation.name || <span style={{ color:"#9CA3AF", fontWeight:400, fontStyle:"italic" }}>Not set</span>}
          {rotation.iteration && (
            <span style={{ fontSize:10, fontWeight:600, padding:"1px 7px", borderRadius:99, background:"#F0FDF4", color:"#15803D", border:"1px solid #BBF7D0", fontFamily:"ui-monospace,monospace" }}>{rotation.iteration}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function TriageDashboard() {
  const rotation = { name:"Brett Gross", iteration:"4.9.2" };

  const [search,       setSearch]       = useState("");
  const [fSrc,         setFSrc]         = useState("all");
  const [fSub,         setFSub]         = useState("all");
  const [fStat,        setFStat]        = useState("all");
  const [fPri,         setFPri]         = useState("all");
  const [sort,         setSort]         = useState("status");
  const [showResolved, setShowResolved] = useState(false);

  const counts = useMemo(() => {
    const base = showResolved ? ALL_ITEMS : ALL_ITEMS.filter(i => !isResolved(i));
    const zero = { all:0, slack:0, t3:0, bug:0, needsResponse:0, awaitingReply:0,
      inDiscussion:0, ticketCreated:0, backlog:0, pending:0,
      integration:0, reporting:0, receipts:0, bugType:0,
      critical:0, high:0, medium:0, low:0 };
    const c = base.reduce((acc, i) => {
      acc.all++;
      if (i.source==="slack")      acc.slack++;
      if (i.source==="tier3")      acc.t3++;
      if (i.source==="data-bug")   acc.bug++;
      if (i.statusKey==="needs-response") acc.needsResponse++;
      if (i.statusKey==="awaiting-reply") acc.awaitingReply++;
      if (i.statusKey==="in-discussion")  acc.inDiscussion++;
      if (i.statusKey==="ticket-created") acc.ticketCreated++;
      if (i.statusKey==="backlog")        acc.backlog++;
      if (i.statusKey==="pending")        acc.pending++;
      if (i.subtype==="Integration") acc.integration++;
      if (i.subtype==="Reporting")   acc.reporting++;
      if (i.subtype==="Receipts")    acc.receipts++;
      if (i.subtype==="Bug")         acc.bugType++;
      if (i.priority==="Critical")   acc.critical++;
      if (i.priority==="High")       acc.high++;
      if (i.priority==="Medium")     acc.medium++;
      if (i.priority==="Low")        acc.low++;
      return acc;
    }, zero);
    c.resolved = ALL_ITEMS.filter(i => isResolved(i)).length;
    return c;
  }, [showResolved]);

  const actionCount = counts.needsResponse + counts.inDiscussion;

  const filtered = useMemo(() => {
    let items = ALL_ITEMS;
    if (!showResolved) items = items.filter(i => !isResolved(i));
    if (fSrc !== "all") items = items.filter(i => i.source === fSrc);
    if (fSub !== "all") items = items.filter(i => i.subtype === fSub);
    if (fStat === "action") items = items.filter(i => i.statusKey === "needs-response" || i.statusKey === "in-discussion");
    else if (fStat !== "all") items = items.filter(i => i.statusKey === fStat);
    if (fPri !== "all") items = items.filter(i => i.priority === fPri);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.title.toLowerCase().includes(q) ||
        i.key.toLowerCase().includes(q) ||
        (i.jiraRef||"").toLowerCase().includes(q) ||
        (i.assignee||"").toLowerCase().includes(q) ||
        (i.summary||"").toLowerCase().includes(q)
      );
    }
    return [...items].sort((a,b) => {
      if (sort==="status")   return (STATUS_ORDER[a.statusKey]??9)-(STATUS_ORDER[b.statusKey]??9) || daysSince(a.created)-daysSince(b.created);
      if (sort==="priority") return (PRIORITY_ORDER[a.priority]??9)-(PRIORITY_ORDER[b.priority]??9);
      if (sort==="age")      return daysSince(b.created)-daysSince(a.created);
      return a.key.localeCompare(b.key);
    });
  }, [fSrc, fSub, fStat, fPri, search, sort, showResolved]);

  const hasFilters = fSrc!=="all" || fSub!=="all" || fStat!=="all" || fPri!=="all" || !!search;

  const filterRows = [
    { label:"Source", active:fSrc, set:setFSrc, chips:[
      { val:"all",      label:"All",       count:counts.all },
      { val:"slack",    label:"Slack",     count:counts.slack },
      { val:"tier3",    label:"TIER3",     count:counts.t3 },
      { val:"data-bug", label:"DATA bugs", count:counts.bug },
    ]},
    { label:"Status", active:fStat, set:setFStat, chips:[
      { val:"all",            label:"All" },
      { val:"needs-response", label:"Needs response", count:counts.needsResponse },
      { val:"awaiting-reply", label:"Awaiting reply",  count:counts.awaitingReply },
      { val:"in-discussion",  label:"In discussion",   count:counts.inDiscussion },
      { val:"ticket-created", label:"Ticket created",  count:counts.ticketCreated },
      { val:"resolved",       label:"Resolved",        count:counts.resolved },
      { val:"backlog",        label:"Backlog",          count:counts.backlog + counts.pending },
    ]},
    { label:"Type", active:fSub, set:setFSub, chips:[
      { val:"all",         label:"All" },
      { val:"Integration", label:"Integration", count:counts.integration },
      { val:"Reporting",   label:"Reporting",   count:counts.reporting },
      { val:"Receipts",    label:"Receipts",    count:counts.receipts },
      { val:"Bug",         label:"Bug",          count:counts.bugType },
    ]},
    { label:"Priority", active:fPri, set:setFPri, chips:[
      { val:"all",      label:"All" },
      { val:"Critical", label:"Critical", count:counts.critical },
      { val:"High",     label:"High",     count:counts.high },
      { val:"Medium",   label:"Medium",   count:counts.medium },
      { val:"Low",      label:"Low",      count:counts.low },
    ]},
  ];

  return (
    <div style={{ fontFamily:"system-ui,-apple-system,sans-serif", background:"#F8FAFC", minHeight:"100vh", padding:"24px 20px" }}>
      <div style={{ maxWidth:920, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
          <div>
            <h1 style={{ fontSize:22, fontWeight:800, color:"#0F172A", letterSpacing:"-0.02em", margin:0 }}>Support triage</h1>
            <div style={{ fontSize:11, color:"#94A3B8", marginTop:3, fontFamily:"ui-monospace,monospace" }}>
              SELECT * · #triage-select-stars-support + TIER3 + DATA bugs · Mar 30, 2026
            </div>
          </div>
          {actionCount > 0 && (
            <div style={{ fontSize:11, fontWeight:700, color:"#B91C1C", background:"#FEF2F2", border:"1px solid #FECACA", borderRadius:6, padding:"4px 10px" }}>
              {actionCount} need{actionCount===1?"s":""} attention
            </div>
          )}
        </div>

        <RotationBar rotation={rotation} />

        <div style={{ display:"flex", gap:10, marginBottom:20 }}>
          <StatCard label="Needs attention" value={actionCount} sub="needs response · in discussion"
            color="#DC2626" active={fStat==="action"} onClick={() => setFStat(fStat==="action"?"all":"action")} />
          <StatCard label="Slack threads" value={counts.slack} sub="#triage-select-stars"
            color="#EA580C" active={fSrc==="slack"} onClick={() => setFSrc(fSrc==="slack"?"all":"slack")} />
          <StatCard label="TIER3 tickets" value={counts.t3} sub="integrations · reporting · receipts"
            color="#059669" active={fSrc==="tier3"} onClick={() => setFSrc(fSrc==="tier3"?"all":"tier3")} />
          <StatCard label="DATA bugs" value={counts.bug} sub="backlog to pick up"
            color="#7C3AED" active={fSrc==="data-bug"} onClick={() => setFSrc(fSrc==="data-bug"?"all":"data-bug")} />
        </div>

        <div style={{ background:"white", border:"1px solid #F1F5F9", borderRadius:10, padding:"14px 16px", marginBottom:10 }}>
          <div style={{ position:"relative", marginBottom:12 }}>
            <svg style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#9CA3AF" }}
              width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
            </svg>
            <input type="text" placeholder="Search title, key, Jira ref, assignee, or notes…" value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width:"100%", padding:"7px 10px 7px 30px", borderRadius:7, border:"1px solid #E5E7EB",
                fontSize:13, outline:"none", fontFamily:"inherit", color:"#111827", background:"#FAFAFA", boxSizing:"border-box" }} />
          </div>
          {filterRows.map(row => (
            <div key={row.label} style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:8 }}>
              <span style={{ fontSize:10, color:"#9CA3AF", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", minWidth:54, flexShrink:0 }}>{row.label}</span>
              {row.chips.map(c => (
                <Chip key={c.val} label={c.label} count={c.count} active={row.active===c.val} onClick={() => row.set(c.val)} />
              ))}
            </div>
          ))}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:8, flexWrap:"wrap", gap:8 }}>
            <label style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer", fontSize:12, color:"#6B7280" }}>
              <input type="checkbox" checked={showResolved} onChange={e => setShowResolved(e.target.checked)} style={{ cursor:"pointer" }} />
              Show resolved + closed Slack threads ({counts.resolved})
            </label>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:11, color:"#9CA3AF" }}>Sort</span>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ fontSize:12, border:"1px solid #E5E7EB", borderRadius:7, padding:"4px 8px", background:"white", color:"#374151", cursor:"pointer", outline:"none", fontFamily:"inherit" }}>
                <option value="status">Status (action first)</option>
                <option value="priority">Priority</option>
                <option value="age">Age (oldest first)</option>
                <option value="key">Ticket key</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ background:"white", border:"1px solid #F1F5F9", borderRadius:10, overflow:"hidden" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"9px 16px", borderBottom:"1px solid #F3F4F6", background:"#FAFAFA" }}>
            <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>
              {filtered.length} item{filtered.length!==1?"s":""}
              {hasFilters && <span style={{ color:"#9CA3AF", fontWeight:400 }}> (filtered)</span>}
              <span style={{ fontSize:11, color:"#9CA3AF", fontWeight:400, marginLeft:8 }}>· click any row to expand notes</span>
            </span>
            {hasFilters && (
              <button onClick={() => { setFSrc("all"); setFSub("all"); setFStat("all"); setFPri("all"); setSearch(""); }}
                style={{ fontSize:11, color:"#EF4444", background:"none", border:"none", cursor:"pointer", fontWeight:600, fontFamily:"inherit" }}>Clear all</button>
            )}
          </div>
          {filtered.length === 0
            ? <div style={{ padding:"48px 20px", textAlign:"center", color:"#9CA3AF", fontSize:13 }}>No items match.</div>
            : filtered.map(item => <TicketRow key={item.key} item={item} />)
          }
        </div>

        <div style={{ fontSize:10, color:"#CBD5E1", textAlign:"right", marginTop:12, fontFamily:"ui-monospace,monospace" }}>
          Slack threads · TIER3 · DATA bugs · Mar 30, 2026
        </div>
      </div>
    </div>
  );
}