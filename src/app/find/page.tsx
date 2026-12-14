import type { Metadata } from "next";
import { Finder } from "./finder";

export const metadata: Metadata = {
  title: "Find scholarships",
  description:
    "Enter your education, category, income and state to see scholarships and exams you may be eligible for.",
};

export default function FindPage() {
  return (
    <main className="min-h-screen">
      <Finder />
    </main>
  );
}
