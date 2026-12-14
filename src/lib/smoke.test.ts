import { describe, it, expect } from "vitest";
import { required } from "./env.public";

describe("required()", () => {
  it("returns the value when it exists", () => {
    expect(required("X", "hello")).toBe("hello");
  });

  it("throws a helpful error when the value is missing", () => {
    expect(() => required("MY_VAR", undefined)).toThrow(/MY_VAR/);
  });
});