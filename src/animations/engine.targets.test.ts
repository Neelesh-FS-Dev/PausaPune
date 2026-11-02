// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";

import { resolveTargets } from "./engine";

// jsdom has no matchMedia, and GSAP's ScrollTrigger calls it when the engine loads.
vi.hoisted(() => {
  window.matchMedia = () =>
    ({ matches: false, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
});

const labelsOf = (els: Element[]) => els.map((el) => el.textContent);

describe("resolveTargets", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="card" id="a"><span class="label">A</span></div>
      <div class="card" id="b"><span class="label">B</span></div>`;
  });

  it("picks the descendant inside the clicked card, not the other card's", () => {
    const trigger = document.getElementById("a");
    const ref = ["wf:class", ["card", ["descendants", ".label"]]] as const;
    expect(labelsOf(resolveTargets(ref as never, trigger, document))).toEqual(["A"]);
  });

  it("falls back to every match on the page when there is no trigger", () => {
    const ref = ["wf:class", ["card", ["descendants", ".label"]]] as const;
    expect(labelsOf(resolveTargets(ref as never, null, document))).toEqual(["A", "B"]);
  });
});
