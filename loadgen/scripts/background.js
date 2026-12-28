import http from "k6/http";
import { sleep } from "k6";

// Steady low-rate background traffic for Grafana charts and canary analysis.
// noConnectionReuse ensures kube-proxy distributes traffic across all pods including the 20% canary.
const targetURL = __ENV.TARGET_URL || "http://portal.portal-resilient.svc.cluster.local";

export const options = {
  vus: 2,
  duration: "24h",
  noConnectionReuse: true,
};

export default function () {
  const symbol = 790001 + Math.floor(Math.random() * 1000);
  http.get(`${targetURL}/result?symbol=${symbol}`, { timeout: "2s" });
  sleep(0.25);
}
