import { Profiler, type ReactNode, useEffect } from "react";

const RENDER_WARNING_THRESHOLD = 40;
const SESSION_MS = 10000;

const renderCountById = new Map<string, number>();

function onRender(id: string, _phase: "mount" | "update", actualDuration: number) {
  const currentCount = (renderCountById.get(id) ?? 0) + 1;
  renderCountById.set(id, currentCount);

  if (currentCount === RENDER_WARNING_THRESHOLD) {
    console.warn(
      `[perf] Component "${id}" rendered ${RENDER_WARNING_THRESHOLD}+ times in this dev session.`,
    );
  }

  if (actualDuration > 35) {
    console.warn(
      `[perf] Slow render detected for "${id}" (${actualDuration.toFixed(2)}ms).`,
    );
  }
}

export function DevPerformanceProbe({ children }: { children: ReactNode }) {
  useEffect(() => {
    const startedAt = performance.now();
    let frameB = 0;

    const frameA = requestAnimationFrame(() => {
      frameB = requestAnimationFrame(() => {
        const mountCost = performance.now() - startedAt;
        console.info(
          `[perf] Initial app mount cost: ${mountCost.toFixed(2)}ms (client render/hydration proxy).`,
        );
      });
    });

    const resetTimer = window.setInterval(() => {
      renderCountById.clear();
    }, SESSION_MS);

    return () => {
      cancelAnimationFrame(frameA);
      cancelAnimationFrame(frameB);
      clearInterval(resetTimer);
    };
  }, []);

  return (
    <Profiler id="app-root" onRender={onRender}>
      {children}
    </Profiler>
  );
}
