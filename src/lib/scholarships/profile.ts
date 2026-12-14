import { z } from "zod";
import {
  CATEGORIES,
  EDUCATION_LEVELS,
  GENDERS,
  STREAMS,
  type StudentProfile,
} from "./types";
import { INDIAN_STATES } from "./states";

export const studentProfileSchema = z.object({
  fullName: z.string().trim().max(80).optional(),
  educationLevel: z.enum(EDUCATION_LEVELS),
  stream: z.enum(STREAMS),
  category: z.enum(CATEGORIES),
  gender: z.enum(GENDERS),
  state: z.enum(INDIAN_STATES),
  familyIncome: z.number().int().min(0).max(100_000_000),
  percentage: z.number().min(0).max(100),
  isMinority: z.boolean(),
  isDisabled: z.boolean(),
  isRural: z.boolean(),
});

export type StudentProfileInput = z.infer<typeof studentProfileSchema>;

export function parseStudentProfile(input: unknown): StudentProfile {
  return studentProfileSchema.parse(input);
}
