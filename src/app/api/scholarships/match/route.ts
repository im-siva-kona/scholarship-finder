import { NextResponse } from "next/server";
import { SCHOLARSHIPS } from "@/lib/scholarships/catalog";
import { matchScholarships } from "@/lib/scholarships/match";
import { studentProfileSchema } from "@/lib/scholarships/profile";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Send a JSON body with your student details." },
      { status: 400 }
    );
  }

  const parsed = studentProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Some details are missing or invalid.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const matches = matchScholarships(SCHOLARSHIPS, parsed.data);
  const eligible = matches.filter((item) => item.eligible);
  const close = matches.filter(
    (item) => !item.eligible && item.failures.length === 1
  );

  return NextResponse.json({
    profile: parsed.data,
    eligibleCount: eligible.length,
    closeCount: close.length,
    eligible,
    close,
  });
}
