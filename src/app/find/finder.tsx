"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { INDIAN_STATES } from "@/lib/scholarships/states";
import type {
  Category,
  EducationLevel,
  Gender,
  ScholarshipMatch,
  Stream,
} from "@/lib/scholarships/types";

type FormState = {
  fullName: string;
  educationLevel: EducationLevel | "";
  stream: Stream | "";
  category: Category | "";
  gender: Gender | "";
  state: string;
  familyIncome: string;
  percentage: string;
  isMinority: boolean;
  isDisabled: boolean;
  isRural: boolean;
};

const initialForm: FormState = {
  fullName: "",
  educationLevel: "",
  stream: "",
  category: "",
  gender: "",
  state: "",
  familyIncome: "",
  percentage: "",
  isMinority: false,
  isDisabled: false,
  isRural: false,
};

type MatchResponse = {
  eligibleCount: number;
  closeCount: number;
  eligible: ScholarshipMatch[];
  close: ScholarshipMatch[];
  error?: string;
  issues?: { path: string; message: string }[];
};

const fieldClass =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export function Finder() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResponse | null>(null);

  const greeting = useMemo(() => {
    const name = form.fullName.trim();
    return name ? `${name}, here is what you appear eligible for` : "Matches for your details";
  }, [form.fullName]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/scholarships/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim() || undefined,
          educationLevel: form.educationLevel,
          stream: form.stream,
          category: form.category,
          gender: form.gender,
          state: form.state,
          familyIncome: Number(form.familyIncome),
          percentage: Number(form.percentage),
          isMinority: form.isMinority,
          isDisabled: form.isDisabled,
          isRural: form.isRural,
        }),
      });

      const data = (await response.json()) as MatchResponse;
      if (!response.ok) {
        const issue = data.issues?.[0];
        throw new Error(
          issue ? `${issue.path}: ${issue.message}` : data.error || "Could not match scholarships."
        );
      }
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-8">
      <header className="space-y-2">
        <p className="text-sm font-medium text-blue-700">
          <a href="/" className="hover:underline">
            Home
          </a>
          <span className="px-2 text-slate-400">/</span>
          Find
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Your details</h1>
        <p className="text-slate-600">
          Answer a few questions. We compare them with published scheme rules and
          show scholarships and exams you are likely eligible for.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <label className="block">
          <span className="text-sm font-medium">Name (optional)</span>
          <input
            className={fieldClass}
            value={form.fullName}
            onChange={(event) =>
              setForm((current) => ({ ...current, fullName: event.target.value }))
            }
            autoComplete="name"
            placeholder="Your name"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Current education level</span>
          <select
            required
            className={fieldClass}
            value={form.educationLevel}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                educationLevel: event.target.value as EducationLevel,
              }))
            }
          >
            <option value="">Select</option>
            <option value="class-10">Class 9–10</option>
            <option value="class-12">Class 11–12</option>
            <option value="diploma">Diploma</option>
            <option value="undergraduate">Undergraduate</option>
            <option value="postgraduate">Postgraduate</option>
            <option value="phd">M.Phil. / Ph.D.</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium">Stream / course</span>
          <select
            required
            className={fieldClass}
            value={form.stream}
            onChange={(event) =>
              setForm((current) => ({ ...current, stream: event.target.value as Stream }))
            }
          >
            <option value="">Select</option>
            <option value="any">Not sure / any</option>
            <option value="science">Science</option>
            <option value="commerce">Commerce</option>
            <option value="arts">Arts / humanities</option>
            <option value="engineering">Engineering / technical</option>
            <option value="medical">Medical / biology</option>
          </select>
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">Category</span>
            <select
              required
              className={fieldClass}
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  category: event.target.value as Category,
                }))
              }
            >
              <option value="">Select</option>
              <option value="general">General</option>
              <option value="obc">OBC</option>
              <option value="sc">SC</option>
              <option value="st">ST</option>
              <option value="ews">EWS</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium">Gender</span>
            <select
              required
              className={fieldClass}
              value={form.gender}
              onChange={(event) =>
                setForm((current) => ({ ...current, gender: event.target.value as Gender }))
              }
            >
              <option value="">Select</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other / prefer not to say</option>
            </select>
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium">State or UT</span>
          <select
            required
            className={fieldClass}
            value={form.state}
            onChange={(event) =>
              setForm((current) => ({ ...current, state: event.target.value }))
            }
          >
            <option value="">Select</option>
            {INDIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">Annual family income (₹)</span>
            <input
              required
              type="number"
              min={0}
              step={1000}
              className={fieldClass}
              value={form.familyIncome}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  familyIncome: event.target.value,
                }))
              }
              placeholder="250000"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Latest marks (%)</span>
            <input
              required
              type="number"
              min={0}
              max={100}
              step={0.1}
              className={fieldClass}
              value={form.percentage}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  percentage: event.target.value,
                }))
              }
              placeholder="78"
            />
          </label>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Additional details</legend>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={form.isMinority}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  isMinority: event.target.checked,
                }))
              }
            />
            I belong to a notified minority community
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={form.isDisabled}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  isDisabled: event.target.checked,
                }))
              }
            />
            I have a disability certificate
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={form.isRural}
              onChange={(event) =>
                setForm((current) => ({ ...current, isRural: event.target.checked }))
              }
            />
            I study from a rural or village area
          </label>
        </fieldset>

        {error ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-700 px-6 py-4 text-lg font-semibold text-white enabled:active:bg-blue-800 disabled:opacity-60"
        >
          {loading ? "Finding matches…" : "Show scholarships I can apply for"}
        </button>
      </form>

      {result ? (
        <section id="results" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">{greeting}</h2>
            <p className="mt-1 text-slate-600">
              {result.eligibleCount} likely match
              {result.eligibleCount === 1 ? "" : "es"}
              {result.closeCount > 0
                ? ` · ${result.closeCount} close ${result.closeCount === 1 ? "option" : "options"}`
                : ""}
              . Always read the official notification before you apply.
            </p>
          </div>

          {result.eligible.length === 0 ? (
            <p className="rounded-2xl bg-amber-50 p-4 text-amber-900">
              No exact matches in this starter list. Check the close options below,
              or try a nearby education level if you are between courses.
            </p>
          ) : (
            <ul className="space-y-4">
              {result.eligible.map((item) => (
                <li key={item.scholarship.id}>
                  <ResultCard match={item} />
                </li>
              ))}
            </ul>
          )}

          {result.close.length > 0 ? (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Close matches</h3>
              <p className="text-sm text-slate-600">
                One rule did not match. You may still qualify if documents or
                cut-offs differ this year.
              </p>
              <ul className="space-y-4">
                {result.close.map((item) => (
                  <li key={item.scholarship.id}>
                    <ResultCard match={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

function ResultCard({ match }: { match: ScholarshipMatch }) {
  const { scholarship, eligible, failures } = match;

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
          {scholarship.kind}
        </span>
        {eligible ? (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            Likely eligible
          </span>
        ) : (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
            Close
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold">{scholarship.name}</h3>
      <p className="text-sm text-slate-500">{scholarship.provider}</p>
      <p className="mt-2 text-slate-700">{scholarship.description}</p>
      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-500">Benefit</dt>
          <dd>{scholarship.amountLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">When to apply</dt>
          <dd>{scholarship.deadlineLabel}</dd>
        </div>
      </dl>
      {!eligible && failures[0] ? (
        <p className="mt-3 text-sm text-amber-800">{failures[0].message}</p>
      ) : (
        <p className="mt-3 text-sm text-slate-600">{scholarship.eligibilitySummary}</p>
      )}
      <a
        href={scholarship.applyUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white"
      >
        Official application page
      </a>
    </article>
  );
}
