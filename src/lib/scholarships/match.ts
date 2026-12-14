import type {
  EligibilityRule,
  MatchFailure,
  Scholarship,
  ScholarshipMatch,
  StudentProfile,
} from "./types";

function includesOrOpen<T>(allowed: T[] | undefined, value: T): boolean {
  return !allowed || allowed.length === 0 || allowed.includes(value);
}

export function evaluateRule(
  rule: EligibilityRule,
  profile: StudentProfile
): MatchFailure[] {
  const failures: MatchFailure[] = [];

  if (!includesOrOpen(rule.educationLevels, profile.educationLevel)) {
    failures.push({
      field: "educationLevel",
      message: "Your current class or course level is outside this scheme.",
    });
  }

  if (rule.streams && rule.streams.length > 0 && profile.stream !== "any") {
    if (!rule.streams.includes(profile.stream) && !rule.streams.includes("any")) {
      failures.push({
        field: "stream",
        message: "This scheme is for a different stream or course.",
      });
    }
  }

  if (!includesOrOpen(rule.categories, profile.category)) {
    failures.push({
      field: "category",
      message: "Your category is not listed in the eligibility rules.",
    });
  }

  if (!includesOrOpen(rule.genders, profile.gender)) {
    failures.push({
      field: "gender",
      message: "This scheme is limited by gender.",
    });
  }

  if (!includesOrOpen(rule.states, profile.state)) {
    failures.push({
      field: "state",
      message: "This scheme is for students from other states or regions.",
    });
  }

  if (
    typeof rule.maxFamilyIncome === "number" &&
    profile.familyIncome > rule.maxFamilyIncome
  ) {
    failures.push({
      field: "familyIncome",
      message: "Family income is above the published cap.",
    });
  }

  if (
    typeof rule.minPercentage === "number" &&
    profile.percentage < rule.minPercentage
  ) {
    failures.push({
      field: "percentage",
      message: `Marks are below the typical cutoff of ${rule.minPercentage}%.`,
    });
  }

  if (rule.minorityOnly && !profile.isMinority) {
    failures.push({
      field: "isMinority",
      message: "This scheme is for notified minority communities.",
    });
  }

  if (rule.disabilityOnly && !profile.isDisabled) {
    failures.push({
      field: "isDisabled",
      message: "This scheme is for students with a disability certificate.",
    });
  }

  return failures;
}

export function scoreMatch(failures: MatchFailure[]): number {
  if (failures.length === 0) return 100;
  return Math.max(0, 100 - failures.length * 20);
}

export function matchScholarships(
  scholarships: Scholarship[],
  profile: StudentProfile
): ScholarshipMatch[] {
  return scholarships
    .map((scholarship) => {
      const failures = evaluateRule(scholarship.eligibility, profile);
      const eligible = failures.length === 0;
      let score = scoreMatch(failures);

      if (eligible && scholarship.eligibility.ruralPreferred && profile.isRural) {
        score = Math.min(100, score + 5);
      }

      return { scholarship, eligible, score, failures };
    })
    .sort((a, b) => {
      if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
      return b.score - a.score;
    });
}
