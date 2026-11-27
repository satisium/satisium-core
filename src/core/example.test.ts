import { describe, expect, it } from "vitest";
import { normalizePrecisionSample } from "@/core/example";

describe("normalizePrecisionSample", () => {
  it("normalizes and formats a value within bounds", () => {
    const result = normalizePrecisionSample({
      label: "Tension",
      value: 42.5,
      unit: "ms",
    });

    expect(result).toEqual({
      label: "Tension",
      formatted: "42.50 ms",
      ratio: 0.425,
    });
  });

  it("clamps out-of-range values and falls back on empty label", () => {
    const result = normalizePrecisionSample({
      label: "   ",
      value: 150,
      unit: "%",
    });

    expect(result).toEqual({
      label: "Untitled",
      formatted: "100.00 %",
      ratio: 1,
    });
  });
});
