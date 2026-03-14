import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const HOST = "127.0.0.1";
const PORT = 4173;
const BASE_URL = `http://${HOST}:${PORT}`;
const REPORT_DIR = path.resolve("perf/reports/latest");

const ROUTES = [
  { id: "home", path: "/" },
  { id: "tennis", path: "/tennis" },
  { id: "golf", path: "/golf" },
  { id: "evaluation", path: "/evaluation" },
  { id: "apply", path: "/apply" },
];

const LIGHTHOUSE_OPTIONS = {
  output: "json",
  onlyCategories: ["performance"],
  logLevel: "error",
  formFactor: "desktop",
  screenEmulation: {
    mobile: false,
    width: 1350,
    height: 940,
    deviceScaleFactor: 1,
    disabled: false,
  },
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer(url, timeoutMs = 30_000) {
  const started = Date.now();

  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // noop
    }
    await sleep(250);
  }

  throw new Error(`Timed out waiting for preview server: ${url}`);
}

function getAuditValue(audits, key) {
  const value = audits[key]?.numericValue;
  return typeof value === "number" ? value : null;
}

function toFixedOrNull(value, digits = 2) {
  if (value === null || Number.isNaN(value)) return null;
  return Number(value.toFixed(digits));
}

async function run() {
  await fs.mkdir(REPORT_DIR, { recursive: true });

  const preview = spawn(
    "npx",
    ["vite", "preview", "--host", HOST, "--port", String(PORT), "--strictPort"],
    {
      stdio: "pipe",
      shell: process.platform === "win32",
      env: process.env,
    },
  );

  preview.stdout.on("data", (chunk) => {
    const line = String(chunk);
    if (line.includes("Local")) {
      process.stdout.write(`[perf] ${line}`);
    }
  });
  preview.stderr.on("data", () => {
    // Keep this silent unless the run fails.
  });

  let chrome;
  try {
    await waitForServer(BASE_URL);
    chrome = await chromeLauncher.launch({
      chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
    });

    const summary = [];

    for (const route of ROUTES) {
      const url = `${BASE_URL}${route.path}`;
      const result = await lighthouse(url, {
        ...LIGHTHOUSE_OPTIONS,
        port: chrome.port,
      });

      if (!result?.lhr) {
        throw new Error(`Lighthouse did not return results for ${url}`);
      }

      const reportPath = path.join(REPORT_DIR, `${route.id}.json`);
      await fs.writeFile(reportPath, result.report, "utf8");

      const performanceScore = Math.round((result.lhr.categories.performance?.score ?? 0) * 100);
      const lcp = getAuditValue(result.lhr.audits, "largest-contentful-paint");
      const inp =
        getAuditValue(result.lhr.audits, "interaction-to-next-paint") ??
        getAuditValue(result.lhr.audits, "experimental-interaction-to-next-paint");
      const cls = getAuditValue(result.lhr.audits, "cumulative-layout-shift");
      const tbt = getAuditValue(result.lhr.audits, "total-blocking-time");

      summary.push({
        route: route.path,
        performance: performanceScore,
        lcpSeconds: toFixedOrNull(lcp !== null ? lcp / 1000 : null, 2),
        inpMs: toFixedOrNull(inp, 2),
        cls: toFixedOrNull(cls, 4),
        tbtMs: toFixedOrNull(tbt, 2),
      });
    }

    await fs.writeFile(
      path.join(REPORT_DIR, "summary.json"),
      JSON.stringify(summary, null, 2),
      "utf8",
    );

    console.table(summary);
  } finally {
    if (chrome) await chrome.kill();
    preview.kill("SIGTERM");
  }
}

run().catch((error) => {
  console.error("[perf] Lighthouse run failed:", error);
  process.exitCode = 1;
});

