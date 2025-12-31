import { CheckResult, UserContext } from "@regecheck/shared";

const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function runCheck(context: UserContext): Promise<CheckResult> {
  const res = await fetch(`${apiBase}/api/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(context),
  });

  if (!res.ok) {
    throw new Error("Failed to run check");
  }

  return res.json();
}

export async function listItems() {
  const res = await fetch(`${apiBase}/api/items`);
  if (!res.ok) throw new Error("Failed to fetch items");
  return res.json();
}

