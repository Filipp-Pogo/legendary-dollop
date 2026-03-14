# Google Sheet + Email Intake Setup

This project now sends `/apply` and `/evaluation` submissions to a Google Apps Script webhook.

## 1) Create the Google Sheet

1. Create a new Google Sheet (for example: `Tier1 Applications`).
2. Open **Extensions → Apps Script**.
3. Replace the default script with the code below.

## 2) Apps Script code

```javascript
const SHEET_NAME = "Submissions";
const EMAIL_TO = "Fpogostkin@woodinvillesportsclub.com";
const WEBHOOK_SECRET = ""; // Optional. If set, must match VITE_APPLICATION_WEBHOOK_SECRET

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    enforceSecret_(payload);

    const submission = normalizeSubmission_(payload);
    appendSubmission_(submission);
    sendSummaryEmail_(submission);

    return json_({ ok: true });
  } catch (error) {
    return json_({
      ok: false,
      error: error && error.message ? error.message : String(error),
    });
  }
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("Missing request body.");
  }
  return JSON.parse(e.postData.contents);
}

function enforceSecret_(payload) {
  if (!WEBHOOK_SECRET) return;
  if (!payload || payload.secret !== WEBHOOK_SECRET) {
    throw new Error("Invalid webhook secret.");
  }
}

function normalizeSubmission_(payload) {
  const nowIso = new Date().toISOString();
  return {
    submittedAt: payload.submittedAt || nowIso,
    kind: payload.kind || "",
    division: payload.division || "",
    sourcePath: payload.sourcePath || "",
    athleteName: payload.athleteName || "",
    age: payload.age || "",
    parentName: payload.parentName || "",
    email: payload.email || "",
    phone: payload.phone || "",
    location: payload.location || "",
    program: payload.program || "",
    currentLevel: payload.currentLevel || "",
    experience: payload.experience || "",
    goals: payload.goals || "",
    pathwayRecommendationPayload: payload.pathwayRecommendationPayload || "",
    rawJson: JSON.stringify(payload),
  };
}

function appendSubmission_(submission) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateSheet_(ss, SHEET_NAME);
  ensureHeaders_(sheet);

  sheet.appendRow([
    submission.submittedAt,
    submission.kind,
    submission.division,
    submission.sourcePath,
    submission.athleteName,
    submission.age,
    submission.parentName,
    submission.email,
    submission.phone,
    submission.location,
    submission.program,
    submission.currentLevel,
    submission.experience,
    submission.goals,
    submission.pathwayRecommendationPayload,
    submission.rawJson,
  ]);
}

function getOrCreateSheet_(ss, name) {
  const existing = ss.getSheetByName(name);
  if (existing) return existing;
  return ss.insertSheet(name);
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.appendRow([
    "submittedAt",
    "kind",
    "division",
    "sourcePath",
    "athleteName",
    "age",
    "parentName",
    "email",
    "phone",
    "location",
    "program",
    "currentLevel",
    "experience",
    "goals",
    "pathwayRecommendationPayload",
    "rawJson",
  ]);
}

function sendSummaryEmail_(submission) {
  const subject = `[Tier1] New ${submission.kind || "submission"} — ${submission.division || "unknown division"}`;
  const body = [
    `Submitted: ${submission.submittedAt}`,
    `Type: ${submission.kind}`,
    `Division: ${submission.division}`,
    `Source Path: ${submission.sourcePath}`,
    "",
    `Athlete: ${submission.athleteName}`,
    `Age: ${submission.age}`,
    `Parent/Guardian: ${submission.parentName}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone}`,
    `Location: ${submission.location}`,
    `Program: ${submission.program}`,
    "",
    "Experience:",
    submission.experience || "(none)",
    "",
    "Goals:",
    submission.goals || "(none)",
    "",
    "Pathway Payload:",
    submission.pathwayRecommendationPayload || "(none)",
  ].join("\n");

  MailApp.sendEmail({
    to: EMAIL_TO,
    subject,
    body,
  });
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
```

## 3) Deploy as Web App

1. In Apps Script, click **Deploy → New deployment**.
2. Type: **Web app**.
3. Execute as: **Me**.
4. Who has access: **Anyone** (or your allowed org policy if externally reachable).
5. Deploy and copy the Web App URL.

## 4) Configure this website

Create `.env` (or Vercel environment variables):

```bash
VITE_APPLICATION_WEBHOOK_URL=<your apps script web app url>
VITE_APPLICATION_WEBHOOK_SECRET=<match WEBHOOK_SECRET if used>
```

Then restart/redeploy.

## 5) Covered form flows

- `/apply` (same form as `/jointoday`)
- `/jointoday`
- `/evaluation`

All three now submit to the same intake pipeline.
