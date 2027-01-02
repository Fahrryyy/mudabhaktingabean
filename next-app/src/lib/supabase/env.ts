export type SupabasePublicEnv = {
  url: string;
  anonKey: string;
};

function decodeJwtPayload(token: string) {
  const [, payload] = token.split(".");
  if (!payload) return null;

  try {
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
    return JSON.parse(json) as { role?: string };
  } catch {
    return null;
  }
}

function assertPublicKey(key: string) {
  if (key.startsWith("sb_secret_") || key.startsWith("sb_service_")) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY contains a Supabase secret key. Use the public anon or publishable key in next-app/.env.local."
    );
  }

  const payload = decodeJwtPayload(key);
  if (payload?.role === "service_role") {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY contains a Supabase service-role key. Use the public anon or publishable key in next-app/.env.local."
    );
  }
}

export function getSupabasePublicEnv(): SupabasePublicEnv {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const missing = [
    !url ? "NEXT_PUBLIC_SUPABASE_URL" : null,
    !anonKey ? "NEXT_PUBLIC_SUPABASE_ANON_KEY" : null,
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0) {
    throw new Error(
      `Missing Supabase environment variable${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}. Add the public values to next-app/.env.local.`
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url!);
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be a valid URL in next-app/.env.local.");
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use http or https in next-app/.env.local.");
  }

  assertPublicKey(anonKey!);
  return { url: parsedUrl.toString().replace(/\/$/, ""), anonKey: anonKey! };
}
