import { sendJson } from "./httpUtils.js";

export async function handleHealthRequest(_request, response) {
  sendJson(response, 200, {
    ok: true,
    stage: "phase-1",
    project: "htby-mainland-gateway",
    mode: "hybrid",
    provider: "cloudbase",
    timestamp: new Date().toISOString()
  });
}
