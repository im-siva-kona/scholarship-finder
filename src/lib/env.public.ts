// Variables that are safe to use in the browser (they start with NEXT_PUBLIC_).
// NOTE: Next.js only inlines NEXT_PUBLIC_ values when you write the full
// `process.env.NEXT_PUBLIC_NAME` literally, so we don't loop over names.

export function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}. Check your .env.local file.`
    );
  }
  return value;
}

export function getPublicEnv() {
  return {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    supabaseUrl: required(
      "NEXT_PUBLIC_SUPABASE_URL",
      process.env.NEXT_PUBLIC_SUPABASE_URL
    ),
    supabaseAnonKey: required(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
  };
}