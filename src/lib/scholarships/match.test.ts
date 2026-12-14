import { describe, expect, it } from "vitest";
import { SCHOLARSHIPS } from "./catalog";
import { evaluateRule, matchScholarships } from "./match";
import { parseStudentProfile } from "./profile";
import type { StudentProfile } from "./types";

const baseProfile: StudentProfile = {
  fullName: "Asha",
  educationLevel: "undergraduate",
  stream: "engineering",
  category: "obc",
  gender: "female",
  state: "Maharashtra",
  familyIncome: 180000,
  percentage: 82,
  isMinority: false,
  isDisabled: false,
  isRural: true,
};

describe("parseStudentProfile", () => {
  it("accepts a complete student form payload", () => {
    expect(parseStudentProfile(baseProfile).state).toBe("Maharashtra");
  });

  it("rejects an unknown state", () => {
    expect(() =>
      parseStudentProfile({ ...baseProfile, state: "Narnia" })
    ).toThrow();
  });
});

describe("evaluateRule", () => {
  it("passes when every published rule matches", () => {
    const failures = evaluateRule(
      {
        educationLevels: ["undergraduate"],
        streams: ["engineering"],
        categories: ["obc"],
        genders: ["female"],
        maxFamilyIncome: 800000,
      },
      baseProfile
    );
    expect(failures).toEqual([]);
  });

  it("fails income, category, and gender independently", () => {
    const failures = evaluateRule(
      {
        categories: ["sc"],
        genders: ["male"],
        maxFamilyIncome: 100000,
      },
      baseProfile
    );
    expect(failures.map((item) => item.field).sort()).toEqual([
      "category",
      "familyIncome",
      "gender",
    ]);
  });
});

describe("matchScholarships", () => {
  it("lists AICTE Pragati for a girl in engineering under the income cap", () => {
    const matches = matchScholarships(SCHOLARSHIPS, baseProfile);
    const pragati = matches.find((item) => item.scholarship.id === "aicte-pragati");
    expect(pragati?.eligible).toBe(true);
  });

  it("does not mark Pragati eligible for male students", () => {
    const matches = matchScholarships(SCHOLARSHIPS, {
      ...baseProfile,
      gender: "male",
    });
    const pragati = matches.find((item) => item.scholarship.id === "aicte-pragati");
    expect(pragati?.eligible).toBe(false);
    expect(pragati?.failures.some((item) => item.field === "gender")).toBe(true);
  });

  it("matches Ishan Uday only for North-East states", () => {
    const fromAssam = matchScholarships(SCHOLARSHIPS, {
      ...baseProfile,
      educationLevel: "undergraduate",
      stream: "science",
      state: "Assam",
      familyIncome: 200000,
    });
    const fromDelhi = matchScholarships(SCHOLARSHIPS, {
      ...baseProfile,
      educationLevel: "undergraduate",
      stream: "science",
      state: "Delhi",
      familyIncome: 200000,
    });

    expect(
      fromAssam.find((item) => item.scholarship.id === "ishan-uday")?.eligible
    ).toBe(true);
    expect(
      fromDelhi.find((item) => item.scholarship.id === "ishan-uday")?.eligible
    ).toBe(false);
  });

  it("puts eligible schemes before close matches", () => {
    const matches = matchScholarships(SCHOLARSHIPS, baseProfile);
    const firstIneligible = matches.findIndex((item) => !item.eligible);
    const lastEligible = matches.reduce(
      (index, item, current) => (item.eligible ? current : index),
      -1
    );
    expect(lastEligible).toBeGreaterThanOrEqual(0);
    expect(firstIneligible).toBeGreaterThan(lastEligible);
  });
});
