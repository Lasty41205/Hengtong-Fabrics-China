/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE?: string;
  readonly VITE_APP_BRAND?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_CLOUD_PROVIDER?: string;
  readonly VITE_DATA_ACCESS_MODE?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
