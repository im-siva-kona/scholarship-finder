import "server-only"; // build fails if a browser file imports this
import { required } from "./env.public";

// Secrets that must only ever be read on the server.
export function getServerEnv() {
  return {
    serviceRoleKey: required(
      "SUPABASE_SERVICE_ROLE_KEY",
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ),
    cronSecret: required("CRON_SECRET", process.env.CRON_SECRET),
    // Optional until Phase 6
    resendApiKey: process.env.RESEND_API_KEY ?? "",
    emailFrom: process.env.EMAIL_FROM ?? "",
  };
}