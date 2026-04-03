import { apiFetchJson } from "../lib/api";

export type LoginAccountOption = {
  id: string;
  displayName: string;
};

type LoginAccountResponse = {
  accounts?: Array<{
    id: string;
    displayName: string;
  }>;
  error?: string;
};

export async function listActiveLoginAccounts() {
  const payload = await apiFetchJson<LoginAccountResponse>("/login-accounts", {
    method: "GET"
  });

  const accounts = Array.isArray(payload.accounts) ? payload.accounts : [];

  return accounts
    .map((row) => ({
      id: row.id?.trim() || "",
      displayName: row.displayName?.trim() || ""
    }))
    .filter((row) => row.id && row.displayName)
    .sort((left, right) => left.displayName.localeCompare(right.displayName, "zh-Hans-CN", { sensitivity: "base" }));
}
