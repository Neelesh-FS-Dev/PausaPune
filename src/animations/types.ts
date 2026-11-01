/** Shape of the legacy IX3 interaction payload replayed by `engine.ts`. */

/** How a tween's stored `[from, to]` pair is applied. Mirrors the runtime's enum. */
export const TweenType = { To: 0, From: 1, FromTo: 2 } as const;

/** A stored property value: `[from, to]`, either side nullable. */
export type ValuePair = [unknown, unknown];

/** `["wf:class", ["navbar"]]`, `["wf:attribute", '[stagger-scroll="word"]']`, … */
export type TargetRef =
  | ["wf:trigger-only", string | [string, string]]
  | ["wf:class", Array<string | ["descendants", string]>]
  | ["wf:attribute", string];

export interface SplitTextConfig {
  type: "chars" | "words" | "lines";
  mask?: "chars" | "words" | "lines";
}

export interface ActionTiming {
  duration?: number;
  position?: number;
  ease?: number;
  stagger?: { each?: number; from?: string | number };
}

export interface TimelineAction {
  id: string;
  targets: TargetRef[];
  timing?: ActionTiming;
  /** `TweenType` */
  tt?: number;
  properties: {
    "wf:transform"?: Record<string, ValuePair>;
    "wf:style"?: Record<string, ValuePair>;
    "wf:class"?: Record<string, unknown>;
  };
  splitText?: SplitTextConfig;
}

export interface Timeline {
  id: string;
  deleted?: boolean;
  actions?: TimelineAction[];
  settings?: { repeat?: number; yoyo?: boolean };
}

export interface ScrollTriggerConfig {
  clamp?: boolean;
  start?: string;
  end?: string;
  scrub?: number | null;
  enter?: string;
  leave?: string;
  enterBack?: string;
  leaveBack?: string;
  pin?: boolean;
}

export interface TriggerConfig {
  controlType: "load" | "scroll" | "standard";
  /** Set on marquee-style looping interactions. */
  speed?: number;
  control?: string;
  scrollTriggerConfig?: ScrollTriggerConfig;
  pluginConfig?: { type?: string; hover?: string };
}

export type Trigger = [string, TriggerConfig, TargetRef?];

export interface Interaction {
  id: string;
  triggers: Trigger[];
  timelineIds: string[];
  deleted?: boolean;
}
