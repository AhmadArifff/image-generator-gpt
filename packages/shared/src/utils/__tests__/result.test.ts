import { describe, it, expect } from "vitest";
import { Result } from "../result";

describe("Result Pattern Utility", () => {
  it("should create successful Result with data", () => {
    const res = Result.ok({ id: 1, name: "gptcommand" });
    expect(res.isSuccess).toBe(true);
    expect(res.isFailure).toBe(false);
    expect(res.data).toEqual({ id: 1, name: "gptcommand" });
  });

  it("should create failed Result with error message", () => {
    const res = Result.fail<string>("Validation failed: invalid key");
    expect(res.isSuccess).toBe(false);
    expect(res.isFailure).toBe(true);
    expect(res.error).toBe("Validation failed: invalid key");
  });
});
