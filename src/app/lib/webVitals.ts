import { onCLS, onINP, onLCP, type Metric } from "web-vitals";

declare global {
  interface Window {
    __tier1VitalsInit?: boolean;
    va?: {
      track?: (event: string, data?: Record<string, unknown>) => void;
    };
  }
}

function serializeMetric(metric: Metric) {
  return {
    id: metric.id,
    name: metric.name,
    value: Number(metric.value.toFixed(metric.name === "CLS" ? 4 : 2)),
    rating: metric.rating,
    delta: Number(metric.delta.toFixed(metric.name === "CLS" ? 4 : 2)),
    page: window.location.pathname,
  };
}

function sendMetric(metric: Metric) {
  const payload = serializeMetric(metric);

  console.info("[web-vitals]", payload);

  window.va?.track?.(`web-vitals:${metric.name.toLowerCase()}`, payload);

  const endpoint = import.meta.env.VITE_WEB_VITALS_ENDPOINT;
  if (!endpoint) return;

  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    navigator.sendBeacon(endpoint, body);
    return;
  }

  void fetch(endpoint, {
    method: "POST",
    body,
    headers: { "content-type": "application/json" },
    keepalive: true,
  });
}

export function reportWebVitals() {
  if (typeof window === "undefined" || window.__tier1VitalsInit) return;

  window.__tier1VitalsInit = true;

  onLCP(sendMetric);
  onINP(sendMetric);
  onCLS(sendMetric, { reportAllChanges: true });
}

