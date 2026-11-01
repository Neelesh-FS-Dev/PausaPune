/**
 * The runtime stored eases as an index into this table, so the numbers in
 * `interactions.ts` (0, 1, 2, 20 …) map straight onto GSAP ease names.
 * Copied verbatim from the legacy bundle's ease list.
 */
export const EASINGS = [
  "none",
  "power1.in", "power1.out", "power1.inOut",
  "power2.in", "power2.out", "power2.inOut",
  "power3.in", "power3.out", "power3.inOut",
  "power4.in", "power4.out", "power4.inOut",
  "back.in", "back.out", "back.inOut",
  "bounce.in", "bounce.out", "bounce.inOut",
  "circ.in", "circ.out", "circ.inOut",
  "elastic.in", "elastic.out", "elastic.inOut",
  "expo.in", "expo.out", "expo.inOut",
  "sine.in", "sine.out", "sine.inOut",
] as const;

export const DEFAULT_DURATION = 0.5;

export function easeName(index: number | undefined): string {
  if (index === undefined) return "none";
  return EASINGS[index] ?? "none";
}
