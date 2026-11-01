import { describe, expect, it } from "vitest";

import { buildVars } from "./engine";
import { TweenType } from "./types";
import type { TimelineAction } from "./types";

const action = (tt: number, transform: Record<string, [unknown, unknown]>): TimelineAction => ({
  id: "t",
  targets: [],
  tt,
  properties: { "wf:transform": transform as TimelineAction["properties"]["wf:transform"] },
});

describe("buildVars", () => {
  it("From tweens take only the first value", () => {
    const { from, to } = buildVars(action(TweenType.From, { y: ["-100%", "0%"] }));
    expect(from).toEqual({ yPercent: -100 });
    expect(to).toEqual({});
  });

  it("To tweens take only the second value", () => {
    const { from, to } = buildVars(action(TweenType.To, { scale: [1, 1.05] }));
    expect(from).toEqual({});
    expect(to).toEqual({ scale: 1.05 });
  });

  it("FromTo keeps both sides and drops nulls", () => {
    const { from, to } = buildVars(action(TweenType.FromTo, { y: ["0%", "-100%"], scale: [null, 2] }));
    expect(from).toEqual({ yPercent: 0 });
    expect(to).toEqual({ yPercent: -100, scale: 2 });
  });

  it("converts stored opacity percentages to unitless values", () => {
    const { from } = buildVars(action(TweenType.From, { opacity: [null, "100%"] }));
    expect(from).toEqual({});
    const { to } = buildVars(action(TweenType.To, { opacity: [null, "100%"] }));
    expect(to).toEqual({ opacity: 1 });
  });
});
