import { createClient } from "@supabase/supabase-js";
import { appEnv } from "../config/env";

const supabaseUrl = appEnv.supabaseUrl;
const supabaseKey = appEnv.supabasePublishableKey;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

export function requireSupabaseClient() {
  if (!supabase) {
    throw new Error("Supabase 环境变量未配置，当前无法连接云端数据库。");
  }

  return supabase;
}
