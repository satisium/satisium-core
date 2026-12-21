import { describe, expect, it } from "vitest";
import {
  motionCurves,
  motionPanelTransitions,
  motionPresets,
  motionSprings,
  withReducedBlur,
} from "@/lib/motion";

describe("Motion Engine v1.7 socket wrapper", () => {
  it("exposes core springs, curves, and panel transitions from compiled socket", () => {
    expect(motionSprings.snappy.type).toBe("spring");
    expect(motionCurves.sheet).toEqual([0.32, 0.72, 0, 1]);
    expect(motionPanelTransitions.flank.duration).toBeGreaterThan(0);
    expect(motionPanelTransitions.collapse.duration).toBeGreaterThan(0);
    expect(motionPanelTransitions.stage.duration).toBeGreaterThan(0);
  });

  it("normalizes surface distancePx: 0 cleanly without negative zero", () => {
    const bottom = motionPresets.surface("bottom");
    const right = motionPresets.surface("right");
    expect(Object.is(bottom.initial.y, -0)).toBe(false);
    expect(Object.is(right.initial.x, -0)).toBe(false);
  });

  it("strips animated blur filters when reduced motion is active", () => {
    const variants = {
      initial: { opacity: 0, filter: "blur(4px)" },
      animate: { opacity: 1, filter: "blur(0px)" },
    };
    expect(withReducedBlur(variants, false)).toBe(variants);
    expect(withReducedBlur(variants, true)).toEqual({
      initial: { opacity: 0, filter: "blur(0px)" },
      animate: { opacity: 1, filter: "blur(0px)" },
    });
  });
});
