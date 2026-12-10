/**
 * Quiet Precision motion physics (re-exported from compiled Motion Engine v1.6)
 * plus canonical Satisium shell geometry constants.
 */
export {
  getMotionPresets,
  getMotionTransitions,
  motionCurves,
  motionPresets,
  motionSprings,
  motionTransitions,
  staggerDelay,
} from "@/styles/motion/motion.generated";
export type {
  MotionPresetOptions,
  MotionScope,
  MotionSide,
  MotionStyleMap,
} from "@/styles/motion/motion.generated";

export const SATISIUM_SHELL_HEADER_HEIGHT = 56;
export const SATISIUM_SHELL_RAIL_WIDTH = 240;
export const SATISIUM_SHELL_MAX_WIDTH = 1280;
