export const EDUCATION_LEVELS = [
  "class-10",
  "class-12",
  "diploma",
  "undergraduate",
  "postgraduate",
  "phd",
] as const;

export const STREAMS = [
  "any",
  "science",
  "commerce",
  "arts",
  "engineering",
  "medical",
] as const;

export const CATEGORIES = ["general", "obc", "sc", "st", "ews"] as const;

export const GENDERS = ["female", "male", "other"] as const;

export type EducationLevel = (typeof EDUCATION_LEVELS)[number];
export type Stream = (typeof STREAMS)[number];
export type Category = (typeof CATEGORIES)[number];
export type Gender = (typeof GENDERS)[number];
export type OpportunityKind = "scholarship" | "exam";

export type StudentProfile = {
  fullName?: string;
  educationLevel: EducationLevel;
  stream: Stream;
  category: Category;
  gender: Gender;
  state: string;
  familyIncome: number;
  percentage: number;
  isMinority: boolean;
  isDisabled: boolean;
  isRural: boolean;
};

export type EligibilityRule = {
  educationLevels?: EducationLevel[];
  streams?: Stream[];
  categories?: Category[];
  genders?: Gender[];
  states?: string[];
  maxFamilyIncome?: number;
  minPercentage?: number;
  minorityOnly?: boolean;
  disabilityOnly?: boolean;
  ruralPreferred?: boolean;
};

export type Scholarship = {
  id: string;
  name: string;
  provider: string;
  kind: OpportunityKind;
  amountLabel: string;
  deadlineLabel: string;
  applyUrl: string;
  description: string;
  eligibilitySummary: string;
  eligibility: EligibilityRule;
};

export type MatchFailure = {
  field: string;
  message: string;
};

export type ScholarshipMatch = {
  scholarship: Scholarship;
  eligible: boolean;
  score: number;
  failures: MatchFailure[];
};
