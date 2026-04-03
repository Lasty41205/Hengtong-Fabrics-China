import { buildApiUrl } from "../config/env";

type ApiRequestOptions = RequestInit & {
  json?: unknown;
};

type ApiErrorPayload = {
  error?: string;
  message?: string;
};

export async function apiFetchJson<T>(path: string, options: ApiRequestOptions = {}) {
  const { json, headers, body, ...rest } = options;
  const requestHeaders = new Headers(headers);

  requestHeaders.set("Accept", "application/json");

  let nextBody = body;
  if (json !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
    nextBody = JSON.stringify(json);
  }

  const response = await fetch(buildApiUrl(path), {
    ...rest,
    headers: requestHeaders,
    body: nextBody
  });

  const payload = (await response.json().catch(() => ({}))) as T & ApiErrorPayload;

  if (!response.ok) {
    throw new Error(payload.error || payload.message || "接口请求失败，请稍后再试。");
  }

  return payload;
}
