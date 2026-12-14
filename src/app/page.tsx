import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-5 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
        Free student guide
      </p>
      <h1 className="text-3xl font-bold leading-tight">
        Scholarship &amp; Exam Finder
      </h1>
      <p className="text-lg text-slate-600">
        Enter your class, category, income and state. Get a list of scholarships
        and entrance exams you are likely eligible for. No login.
      </p>

      <ul className="space-y-2 text-slate-700">
        <li>National Scholarship Portal schemes</li>
        <li>Category, minority, girls and disability schemes</li>
        <li>Entrance exams such as JEE, NEET, CUET and GATE</li>
      </ul>

      <Link
        href="/find"
        className="rounded-xl bg-blue-700 px-6 py-4 text-center text-lg font-semibold text-white active:bg-blue-800"
      >
        Find scholarships for me
      </Link>

      <p className="text-sm text-slate-500">
        This is a guide based on published rules. Check the official
        notification before you apply.
      </p>
    </main>
  );
}
