/**
 * Quiet Precision motion & shell timing tokens.
 * Zero runtime dependencies; pure constants for CSS/WAAPI and component transitions.
 */

export const SPRING = {
  snappy: { stiffness: 420, damping: 32, mass: 0.9 },
  gentle: { stiffness: 260, damping: 28, mass: 1 },
  tactile: { stiffness: 520, damping: 36, mass: 0.8 },
} as const;

export const EASE = {
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  snap: "cubic-bezier(0.2, 1, 0.2, 1)",
  cinematic: "cubic-bezier(0.65, 0, 0.076, 1)",
} as const;

export const DURATION = {
  instant: 120,
  fast: 180,
  normal: 240,
  slow: 360,
} as const;

export const SATISIUM_SHELL_HEADER_HEIGHT = 56;
export const SATISIUM_SHELL_RAIL_WIDTH = 240;
export const SATISIUM_SHELL_MAX_WIDTH = 1280;
