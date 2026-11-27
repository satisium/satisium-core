export interface PrecisionSample {
  readonly label: string;
  readonly value: number;
  readonly unit: string;
}

export interface NormalizedPrecisionReadout {
  readonly label: string;
  readonly formatted: string;
  readonly ratio: number;
}

/**
 * Normalizes a numeric sample against a bounded range for deterministic display.
 * Pure domain logic with zero framework or browser dependencies.
 */
export function normalizePrecisionSample(
  sample: PrecisionSample,
  min = 0,
  max = 100,
): NormalizedPrecisionReadout {
  const span = max - min;
  const clamped = Math.min(Math.max(sample.value, min), max);
  const ratio = span > 0 ? Number(((clamped - min) / span).toFixed(4)) : 0;

  return {
    label: sample.label.trim() || "Untitled",
    formatted: `${clamped.toFixed(2)} ${sample.unit}`.trim(),
    ratio,
  };
}
