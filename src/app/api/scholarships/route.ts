import { NextResponse } from "next/server";
import { SCHOLARSHIPS } from "@/lib/scholarships/catalog";

export function GET() {
  return NextResponse.json({
    count: SCHOLARSHIPS.length,
    scholarships: SCHOLARSHIPS,
  });
}
