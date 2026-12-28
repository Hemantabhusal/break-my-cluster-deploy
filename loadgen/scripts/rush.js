import http from "k6/http";
import { check } from "k6";

const targetURL = __ENV.TARGET_URL || "http://portal.portal-fragile.svc.cluster.local";
const vus = Number(__ENV.VUS || 24);
const duration = __ENV.DURATION || "60s";

export const options = {
  vus,
  duration,
  noConnectionReuse: true,
};

export default function () {
  const symbol = 790001 + Math.floor(Math.random() * 1000);
  const res = http.get(`${targetURL}/result?symbol=${symbol}`, { timeout: "2s" });
  check(res, { "status is 200": (r) => r.status === 200 });
}
