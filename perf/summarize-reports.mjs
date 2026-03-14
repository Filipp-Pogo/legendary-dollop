import fs from "node:fs/promises";
import path from "node:path";

const baselinePath = path.resolve("perf/reports/baseline/summary.json");
const latestPath = path.resolve("perf/reports/latest/summary.json");

function metricDelta(before, after) {
  if (before === null || before === undefined || after === null || after === undefined) {
    return null;
  }
  return Number((after - before).toFixed(2));
}

async function readJson(filePath) {
  const json = await fs.readFile(filePath, "utf8");
  return JSON.parse(json);
}

async function run() {
  const [baseline, latest] = await Promise.all([readJson(baselinePath), readJson(latestPath)]);

  const latestByRoute = new Map(latest.map((entry) => [entry.route, entry]));
  const merged = baseline.map((before) => {
    const after = latestByRoute.get(before.route);
    return {
      route: before.route,
      performanceBefore: before.performance,
      performanceAfter: after?.performance ?? null,
      performanceDelta: metricDelta(before.performance, after?.performance),
      lcpBefore: before.lcpSeconds,
      lcpAfter: after?.lcpSeconds ?? null,
      lcpDelta: metricDelta(before.lcpSeconds, after?.lcpSeconds),
      clsBefore: before.cls,
      clsAfter: after?.cls ?? null,
      clsDelta: metricDelta(before.cls, after?.cls),
      inpBefore: before.inpMs ?? null,
      inpAfter: after?.inpMs ?? null,
      inpDelta: metricDelta(before.inpMs, after?.inpMs),
    };
  });

  await fs.writeFile(
    path.resolve("perf/reports/comparison.json"),
    JSON.stringify(merged, null, 2),
    "utf8",
  );

  console.table(
    merged.map((row) => ({
      route: row.route,
      perf: `${row.performanceBefore} -> ${row.performanceAfter}`,
      lcp: `${row.lcpBefore}s -> ${row.lcpAfter}s`,
      cls: `${row.clsBefore} -> ${row.clsAfter}`,
      inp: `${row.inpBefore ?? "n/a"} -> ${row.inpAfter ?? "n/a"}`,
    })),
  );
}

run().catch((error) => {
  console.error("[perf] Failed to summarize reports:", error);
  process.exitCode = 1;
});

