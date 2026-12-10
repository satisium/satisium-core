/* ============================================================================
 * MOTION PHYSICS MODULE (Motion Engine v1.6 — Do Not Edit)
 * Zero Imports | Pure Data | 1:1 Per-Scope Parity With motion.generated.css
 * ============================================================================ */

export type MotionScope = "app" | "landing";
export type MotionSide = "top" | "bottom" | "left" | "right";
export type MotionStyleMap = Record<string, string | number>;

export interface MotionPresetOptions {
  style?: MotionStyleMap;
}

const SPRINGS_BY_SCOPE = {
  "app": {
    "snappy": { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.9 },
    "smooth": { type: "spring" as const, stiffness: 300, damping: 30, mass: 1 },
    "drawer": { type: "spring" as const, stiffness: 320, damping: 32, mass: 1 },
    "gentle": { type: "spring" as const, stiffness: 260, damping: 28, mass: 1 },
    "tactile": { type: "spring" as const, stiffness: 520, damping: 36, mass: 0.8 },
  },
  "landing": {
    "snappy": { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.9 },
    "smooth": { type: "spring" as const, stiffness: 300, damping: 30, mass: 1 },
    "drawer": { type: "spring" as const, stiffness: 320, damping: 32, mass: 1 },
    "gentle": { type: "spring" as const, stiffness: 260, damping: 28, mass: 1 },
    "tactile": { type: "spring" as const, stiffness: 520, damping: 36, mass: 0.8 },
  },
} as const;

export const motionSprings = SPRINGS_BY_SCOPE["app"];

export const motionCurves = {
  "out": [0.16, 1, 0.3, 1] as const,
  "inOut": [0.4, 0, 0.2, 1] as const,
  "cinematic": [0.65, 0, 0.076, 1] as const,
  "outExpo": [0.16, 1, 0.3, 1] as const,
  "snap": [0.2, 1, 0.2, 1] as const,
} as const;

const TRANSITIONS_BY_SCOPE = {
  "app": {
    instant: {
      enter: { duration: 0.12, ease: motionCurves["outExpo"] },
      exit: { duration: 0.086, ease: motionCurves["outExpo"] },
    },
    micro: {
      enter: { duration: 0.18, ease: motionCurves["outExpo"] },
      exit: { duration: 0.13, ease: motionCurves["outExpo"] },
    },
    surface: {
      enter: SPRINGS_BY_SCOPE["app"]["snappy"],
      exit: { duration: 0.117, ease: motionCurves["out"] },
    },
    overlay: {
      enter: { duration: 0.236, ease: motionCurves["out"] },
      exit: { duration: 0.17, ease: motionCurves["out"] },
    },
    drawer: {
      enter: SPRINGS_BY_SCOPE["app"]["gentle"],
      exit: { duration: 0.17, ease: motionCurves["out"] },
    },
    layout: SPRINGS_BY_SCOPE["app"]["snappy"],
  },
  "landing": {
    instant: {
      enter: { duration: 0.12, ease: motionCurves["outExpo"] },
      exit: { duration: 0.086, ease: motionCurves["outExpo"] },
    },
    micro: {
      enter: { duration: 0.18, ease: motionCurves["outExpo"] },
      exit: { duration: 0.13, ease: motionCurves["outExpo"] },
    },
    surface: {
      enter: SPRINGS_BY_SCOPE["landing"]["snappy"],
      exit: { duration: 0.117, ease: motionCurves["out"] },
    },
    overlay: {
      enter: { duration: 0.236, ease: motionCurves["out"] },
      exit: { duration: 0.17, ease: motionCurves["out"] },
    },
    drawer: {
      enter: SPRINGS_BY_SCOPE["landing"]["gentle"],
      exit: { duration: 0.17, ease: motionCurves["out"] },
    },
    layout: SPRINGS_BY_SCOPE["landing"]["snappy"],
  },
} as const;

export function getMotionTransitions(scope: MotionScope = "app") {
  return TRANSITIONS_BY_SCOPE[scope];
}

export const motionTransitions = TRANSITIONS_BY_SCOPE["app"];

const SURFACE_DIRECTION: Record<MotionSide, { x: number; y: number; origin: string }> = {
  top: { x: 0, y: 6, origin: "bottom center" },
  bottom: { x: 0, y: -6, origin: "top center" },
  left: { x: 6, y: 0, origin: "right center" },
  right: { x: -6, y: 0, origin: "left center" },
};

const DRAWER_OFFSET: Record<MotionSide, { x: string | number; y: string | number }> = {
  top: { x: 0, y: "-100%" },
  bottom: { x: 0, y: "100%" },
  left: { x: "-100%", y: 0 },
  right: { x: "100%", y: 0 },
};

export function getMotionPresets(scope: MotionScope = "app") {
  const transitions = TRANSITIONS_BY_SCOPE[scope];

  return {
    surface(side: MotionSide = "bottom", options?: MotionPresetOptions) {
      const dir = SURFACE_DIRECTION[side];
      return {
        initial: { opacity: 0, scale: 0.96, x: dir.x, y: dir.y },
        animate: { opacity: 1, scale: 1, x: 0, y: 0, transition: transitions.surface.enter },
        exit: { opacity: 0, scale: 0.96, x: dir.x, y: dir.y, transition: transitions.surface.exit },
        style: { transformOrigin: dir.origin, ...options?.style },
      };
    },

    drawer(side: MotionSide = "right", options?: MotionPresetOptions) {
      const offset = DRAWER_OFFSET[side];
      return {
        initial: { x: offset.x, y: offset.y },
        animate: { x: 0, y: 0, transition: transitions.drawer.enter },
        exit: { x: offset.x, y: offset.y, transition: transitions.drawer.exit },
        ...(options?.style ? { style: options.style } : {}),
      };
    },

    overlay: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: transitions.overlay.enter },
      exit: { opacity: 0, transition: transitions.overlay.exit },
    },

    layout: {
      transition: transitions.layout,
    },
  };
}

export const motionPresets = getMotionPresets("app");

/* Scope "landing" Exclusive JS Presets (Path-guarded via motion.contract.json) */
export const motionLandingPresets = {
  "reveal": {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0, transition: SPRINGS_BY_SCOPE["landing"]["gentle"] },
    viewport: { once: true, amount: "some" as const },
  },
} as const;

export function staggerDelay(index: number, cap = 6): number {
  return Math.min(Math.max(index, 0), cap) * 0.035;
}
