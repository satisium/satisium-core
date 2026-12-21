/**
 * Quiet Precision motion physics (re-exported from compiled Motion Engine v1.7)
 * plus canonical Satisium shell geometry constants.
 */
export {
  getMotionPresets,
  getMotionTransitions,
  motionCurves,
  motionPanelTransitions,
  motionPresets,
  motionSprings,
  motionTransitions,
  staggerDelay,
  withReducedBlur,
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
