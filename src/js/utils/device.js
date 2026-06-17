export function isCoarsePointer() {
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}