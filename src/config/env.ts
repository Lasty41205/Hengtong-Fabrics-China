function readEnv(value: string | undefined, fallback = "") {
  return value?.trim() || fallback;
}

function normalizeApiBaseUrl(value: string) {
  if (!value) return "/api";
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

export const appEnv = {
  appTitle: readEnv(import.meta.env.VITE_APP_TITLE, "AI销货单助手（中国大陆中转版）"),
  appBrand: readEnv(import.meta.env.VITE_APP_BRAND, "AI销货单助手"),
  apiBaseUrl: normalizeApiBaseUrl(readEnv(import.meta.env.VITE_API_BASE_URL, "/api")),
  cloudProvider: readEnv(import.meta.env.VITE_CLOUD_PROVIDER, "cloudbase"),
  dataAccessMode: readEnv(import.meta.env.VITE_DATA_ACCESS_MODE, "hybrid"),
  supabaseUrl: readEnv(import.meta.env.VITE_SUPABASE_URL),
  supabasePublishableKey: readEnv(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
};

export function buildApiUrl(path: string) {
  const safePath = path.startsWith("/") ? path : `/${path}`;

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${appEnv.apiBaseUrl}${safePath}`;
}
