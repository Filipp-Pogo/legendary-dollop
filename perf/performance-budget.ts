import fs from "node:fs";
import path from "node:path";

type BudgetConfig = {
  maxMainBundleKb: number;
  maxJsPerRouteKb: number;
  maxLcpImageKb: number;
  maxTotalBlockingTimeMs: number;
};

const BUDGET: BudgetConfig = {
  maxMainBundleKb: 80,
  maxJsPerRouteKb: 50,
  maxLcpImageKb: 900,
  maxTotalBlockingTimeMs: 120,
};

const DIST_ASSETS_DIR = path.resolve("dist/assets");
const LIGHTHOUSE_SUMMARY_PATH = path.resolve("perf/reports/latest/summary.json");
const OUTPUT_PATH = path.resolve("perf/reports/budget-latest.json");

function toKb(bytes: number) {
  return Number((bytes / 1024).toFixed(2));
}

function readAssetSizes() {
  if (!fs.existsSync(DIST_ASSETS_DIR)) {
    throw new Error(`Missing assets directory: ${DIST_ASSETS_DIR}`);
  }

  return fs
    .readdirSync(DIST_ASSETS_DIR)
    .map((file) => {
      const full = path.join(DIST_ASSETS_DIR, file);
      return {
        file,
        bytes: fs.statSync(full).size,
      };
    })
    .sort((a, b) => b.bytes - a.bytes);
}

function getRouteChunkWarnings(assets: Array<{ file: string; bytes: number }>) {
  const warnings: string[] = [];
  const routeChunkPatterns = [
    "HomePage-",
    "TennisPage-",
    "GolfPage-",
    "EvaluationPage-",
    "JoinTodayPage-",
    "SummerPage-",
    "APLPage-",
    "RecruitingPage-",
    "LocationsPage-",
  ];

  for (const pattern of routeChunkPatterns) {
    const chunk = assets.find((asset) => asset.file.endsWith(".js") && asset.file.includes(pattern));
    if (!chunk) continue;

    const sizeKb = toKb(chunk.bytes);
    if (sizeKb > BUDGET.maxJsPerRouteKb) {
      warnings.push(
        `Route chunk ${chunk.file} is ${sizeKb}KB (budget ${BUDGET.maxJsPerRouteKb}KB).`,
      );
    }
  }

  return warnings;
}

function getLcpImageWarnings(assets: Array<{ file: string; bytes: number }>) {
  const warnings: string[] = [];
  const lcpCandidates = assets.filter(
    (asset) =>
      asset.file.endsWith(".jpg") &&
      (asset.file.includes("hero-indoor-center") ||
        asset.file.includes("golf-showcase-1") ||
        asset.file.includes("WSC117") ||
        asset.file.includes("golf-hero")),
  );

  for (const image of lcpCandidates) {
    const sizeKb = toKb(image.bytes);
    if (sizeKb > BUDGET.maxLcpImageKb) {
      warnings.push(
        `Likely LCP image ${image.file} is ${sizeKb}KB (budget ${BUDGET.maxLcpImageKb}KB).`,
      );
    }
  }

  return warnings;
}

function getTbtWarnings() {
  const warnings: string[] = [];
  if (!fs.existsSync(LIGHTHOUSE_SUMMARY_PATH)) return warnings;

  const summary = JSON.parse(fs.readFileSync(LIGHTHOUSE_SUMMARY_PATH, "utf8")) as Array<{
    route: string;
    tbtMs: number | null;
  }>;

  for (const row of summary) {
    if (row.tbtMs === null || row.tbtMs === undefined) continue;
    if (row.tbtMs > BUDGET.maxTotalBlockingTimeMs) {
      warnings.push(
        `Route ${row.route} has TBT ${row.tbtMs}ms (budget ${BUDGET.maxTotalBlockingTimeMs}ms).`,
      );
    }
  }

  return warnings;
}

function run() {
  const warnings: string[] = [];
  const assets = readAssetSizes();
  const mainBundle = assets.find(
    (asset) => asset.file.endsWith(".js") && asset.file.startsWith("index-"),
  );

  if (mainBundle) {
    const sizeKb = toKb(mainBundle.bytes);
    if (sizeKb > BUDGET.maxMainBundleKb) {
      warnings.push(
        `Main bundle ${mainBundle.file} is ${sizeKb}KB (budget ${BUDGET.maxMainBundleKb}KB).`,
      );
    }
  }

  warnings.push(...getRouteChunkWarnings(assets));
  warnings.push(...getLcpImageWarnings(assets));
  warnings.push(...getTbtWarnings());

  const payload = {
    generatedAt: new Date().toISOString(),
    budget: BUDGET,
    warningCount: warnings.length,
    warnings,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2), "utf8");

  console.info(
    `[perf-budget] Main bundle: ${mainBundle ? toKb(mainBundle.bytes) : "n/a"}KB`,
  );

  if (warnings.length === 0) {
    console.info("[perf-budget] All current performance budgets passed.");
    return;
  }

  console.warn(`[perf-budget] ${warnings.length} budget warning(s):`);
  for (const warning of warnings) {
    console.warn(`[perf-budget] ${warning}`);
  }
}

run();
