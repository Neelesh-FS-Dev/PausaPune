/**
 * Replays the legacy IX3 interaction payload with GSAP.
 *
 * The export drove its animations from data (27 interactions over 27 timelines)
 * interpreted by a 1.4 MB vendor runtime. The data is kept in `interactions.ts`;
 * this module is the interpreter, built on the same libraries the old runtime
 * used underneath (GSAP + ScrollTrigger + SplitText).
 *
 * `mount()` wires every interaction for the document and returns a cleanup
 * function, so a route change tears its animations down and rebuilds them.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { DEFAULT_DURATION, easeName } from "./easings";
import { interactions, timelines } from "./interactions";
import { TweenType } from "./types";
import type {
  Interaction,
  SplitTextConfig,
  TargetRef,
  Timeline,
  TimelineAction,
  Trigger,
  ValuePair,
} from "./types";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Properties that belong to the transform matrix and need unit-aware handling. */
const PERCENT_AS_SELF = new Set(["x", "y"]);

type Cleanup = () => void;

function selectorFor(ref: TargetRef): string | null {
  if (ref[0] === "wf:attribute") return ref[1] as string;
  if (ref[0] === "wf:class") {
    const first = (ref[1] as Array<string | string[]>)[0];
    if (typeof first === "string") return "." + first.split(".").filter(Boolean).join(".");
  }
  return null;
}

/**
 * Resolves a timeline action's targets.
 *
 * Targets are resolved relative to the element that triggered the interaction so
 * that repeated components (every `.product-container`, every `.color-overlay`)
 * animate their own contents rather than every instance on the page.
 */
export function resolveTargets(ref: TargetRef, trigger: Element | null, scope: ParentNode): Element[] {
  if (ref[0] === "wf:trigger-only") return trigger ? [trigger] : [];

  if (ref[0] === "wf:attribute") {
    const selector = ref[1] as string;
    if (trigger?.matches(selector)) return [trigger];
    return Array.from(scope.querySelectorAll(selector));
  }

  const parts = ref[1] as Array<string | ["descendants", string]>;
  const [rawClass, ...modifiers] = parts;
  if (typeof rawClass !== "string") return [];
  const selector = "." + rawClass.split(".").filter(Boolean).join(".");

  // Prefer the instance the trigger belongs to, then one inside it, then the page.
  let roots: Element[] = [];
  if (trigger) {
    const self = trigger.closest(selector);
    if (self) roots = [self];
    else roots = Array.from(trigger.querySelectorAll(selector));
  }
  if (roots.length === 0) roots = Array.from(scope.querySelectorAll(selector));

  for (const modifier of modifiers) {
    if (modifier === "children") {
      roots = roots.flatMap((el) => Array.from(el.children));
    } else if (Array.isArray(modifier) && modifier[0] === "descendants") {
      roots = roots.flatMap((el) => Array.from(el.querySelectorAll(modifier[1])));
    }
  }
  return roots;
}

/**
 * Turns an action's stored `[from, to]` pairs into GSAP vars.
 *
 * The runtime recorded a tween type alongside them: `To` animates to the second
 * value from wherever the element is, `From` animates from the first value to the
 * element's natural state, and `FromTo` uses both. The unused side is stored as
 * null, so the type -- not the data -- decides which side is authoritative.
 */
export function buildVars(action: TimelineAction): { from: gsap.TweenVars; to: gsap.TweenVars } {
  const from: gsap.TweenVars = {};
  const to: gsap.TweenVars = {};
  const tweenType = action.tt ?? TweenType.FromTo;

  for (const group of [action.properties["wf:transform"], action.properties["wf:style"]]) {
    if (!group) continue;

    for (const [prop, pair] of Object.entries(group) as Array<[string, ValuePair]>) {
      const [rawFrom, rawTo] = pair;
      // "-100%" on x/y means "100% of the element", which GSAP spells xPercent/yPercent.
      const isSelfPercent = (value: unknown) =>
        typeof value === "string" && value.endsWith("%") && PERCENT_AS_SELF.has(prop);
      const key = isSelfPercent(rawFrom) || isSelfPercent(rawTo)
        ? (prop === "x" ? "xPercent" : "yPercent")
        : prop;
      const coerce = (value: unknown): gsap.TweenValue => {
        if (isSelfPercent(value)) return Number.parseFloat(value as string);
        // opacity is unitless, so the stored "100%" means 1.
        if (prop === "opacity" && typeof value === "string" && value.endsWith("%")) {
          return Number.parseFloat(value) / 100;
        }
        return value as gsap.TweenValue;
      };

      const defined = (value: unknown) => value !== null && value !== undefined;

      // A null on the authoritative side means the property is not part of this
      // tween -- the original runtime left such properties alone rather than
      // substituting the other side.
      if (tweenType === TweenType.From) {
        if (defined(rawFrom)) from[key] = coerce(rawFrom);
        continue;
      }
      if (tweenType === TweenType.To) {
        if (defined(rawTo)) to[key] = coerce(rawTo);
        continue;
      }
      if (defined(rawFrom)) from[key] = coerce(rawFrom);
      if (defined(rawTo)) to[key] = coerce(rawTo);
    }
  }
  return { from, to };
}

/**
 * Applies SplitText to the action's targets and returns the pieces to animate.
 * Returns the originals untouched when the action does not split text.
 */
function applySplit(
  elements: Element[],
  config: SplitTextConfig | undefined,
  disposers: Cleanup[],
  splits: Map<Element, Element[]>,
): Element[] {
  if (!config) return elements;
  const typeKey = config.type;
  // Characters are split inside word wrappers, as the original runtime did.
  // Without the word level, every character becomes a direct child of the
  // target -- which breaks any target that is a flex container with a gap
  // (the price, for one: "$ 1 9 . 9 9 U S D").
  const splitType = typeKey === "chars" ? "chars,words" : typeKey;

  const out: Element[] = [];
  for (const element of elements) {
    // Splitting an element again replaces its pieces, so earlier tweens would
    // animate nodes that are no longer in the DOM. Reuse the first split.
    let pieces = splits.get(element);
    if (!pieces) {
      const split = new SplitText(element, {
        type: splitType,
        mask: config.mask,
        // Keeps screen readers on the original wording, not the split pieces.
        aria: "hidden",
      });
      disposers.push(() => split.revert());
      pieces = (split[typeKey] ?? []) as Element[];
      splits.set(element, pieces);
    }
    out.push(...pieces);
  }
  return out.length > 0 ? out : elements;
}

function buildTimeline(
  timeline: Timeline,
  trigger: Element | null,
  scope: ParentNode,
  disposers: Cleanup[],
): gsap.core.Timeline | null {
  // Shared by every action in this timeline, so a target is split only once.
  const splits = new Map<Element, Element[]>();
  const tl = gsap.timeline({
    paused: true,
    repeat: timeline.settings?.repeat ?? 0,
    yoyo: timeline.settings?.yoyo ?? false,
  });

  let populated = false;
  for (const action of timeline.actions ?? []) {
    const targets = action.targets.flatMap((ref) => resolveTargets(ref, trigger, scope));
    if (targets.length === 0) continue;

    const pieces = applySplit(targets, action.splitText, disposers, splits);
    if (pieces.length === 0) continue;

    const { from, to } = buildVars(action);
    if (Object.keys(from).length === 0 && Object.keys(to).length === 0) continue;

    const timing = action.timing ?? {};
    const shared: gsap.TweenVars = {
      duration: timing.duration ?? DEFAULT_DURATION,
      ease: easeName(timing.ease),
    };
    if (timing.stagger?.each !== undefined) {
      shared.stagger = {
        each: timing.stagger.each,
        from: timing.stagger.from as gsap.StaggerVars["from"],
      };
    }

    const at = timing.position ?? 0;
    const tweenType = action.tt ?? TweenType.FromTo;
    if (tweenType === TweenType.From) {
      tl.from(pieces, { ...from, ...shared }, at);
    } else if (tweenType === TweenType.To) {
      tl.to(pieces, { ...to, ...shared }, at);
    } else {
      tl.fromTo(pieces, { ...from }, { ...to, ...shared }, at);
    }
    populated = true;
  }

  if (!populated) {
    tl.kill();
    return null;
  }
  // A paused timeline already at time 0 never renders its "from" states, so they
  // only appear on the first scroll. Step to the end and back to apply them now.
  tl.progress(1, true).progress(0, true);
  return tl;
}

function triggerElements(trigger: Trigger, scope: ParentNode): Array<Element | null> {
  const ref = trigger[2];
  if (!ref) return [null];
  if (ref[0] === "wf:trigger-only") return [null];
  const selector = selectorFor(ref);
  if (!selector) return [null];

  let elements = Array.from(scope.querySelectorAll(selector));
  const parts = ref[0] === "wf:class" ? (ref[1] as Array<string | string[]>).slice(1) : [];
  for (const modifier of parts) {
    if (modifier === "children") elements = elements.flatMap((el) => Array.from(el.children));
    else if (Array.isArray(modifier) && modifier[0] === "descendants") {
      elements = elements.flatMap((el) => Array.from(el.querySelectorAll(modifier[1])));
    }
  }
  return elements.length > 0 ? elements : [];
}

/** GSAP's toggleActions string is ordered onEnter onLeave onEnterBack onLeaveBack. */
function toggleActions(config: NonNullable<Trigger[1]["scrollTriggerConfig"]>): string {
  return [
    config.enter ?? "play",
    config.leave ?? "none",
    config.enterBack ?? "none",
    config.leaveBack ?? "none",
  ].join(" ");
}

function wireInteraction(
  interaction: Interaction,
  scope: ParentNode,
  disposers: Cleanup[],
): void {
  // A hover interaction stores two trigger entries -- one to play, one to
  // reverse -- pointing at the same timelines. They have to share one timeline
  // instance per element, or "reverse" would run on a fresh timeline sitting at
  // time 0 and nothing would move.
  const perElement = new Map<Element | null, gsap.core.Timeline[]>();

  const timelinesFor = (element: Element | null): gsap.core.Timeline[] => {
    const cached = perElement.get(element);
    if (cached) return cached;

    const built = interaction.timelineIds
      .map((id) => timelines[id])
      .filter((timeline): timeline is Timeline => Boolean(timeline))
      .map((timeline) => buildTimeline(timeline, element, scope, disposers))
      .filter((tl): tl is gsap.core.Timeline => tl !== null);

    for (const tl of built) disposers.push(() => tl.kill());
    perElement.set(element, built);
    return built;
  };

  for (const trigger of interaction.triggers) {
    const [, config] = trigger;

    for (const element of triggerElements(trigger, scope)) {
      const built = timelinesFor(element);
      if (built.length === 0) continue;

      if (config.controlType === "load") {
        for (const tl of built) tl.play(0);
        continue;
      }

      if (config.controlType === "scroll") {
        const scrollConfig = config.scrollTriggerConfig ?? {};
        const scrub = scrollConfig.scrub;
        const start = scrollConfig.start ?? "top bottom";
        for (const tl of built) {
          const st = ScrollTrigger.create({
            trigger: (element ?? undefined) as Element | undefined,
            // `clamp` kept the legacy trigger inside the scrollable range.
            start: scrollConfig.clamp ? `clamp(${start})` : start,
            end: scrollConfig.end ?? "bottom top",
            animation: tl,
            scrub: typeof scrub === "number" ? scrub : false,
            pin: scrollConfig.pin ?? false,
            ...(typeof scrub === "number" ? {} : { toggleActions: toggleActions(scrollConfig) }),
          });
          disposers.push(() => st.kill());
        }
        continue;
      }

      // controlType "standard": a hover pair, one entry playing and one reversing.
      if (!element) continue;
      const reverse = config.control === "reverse";
      const eventName = config.pluginConfig?.type ?? (reverse ? "mouseleave" : "mouseenter");
      const handler = () => {
        for (const tl of built) {
          if (reverse) tl.reverse();
          else tl.play();
        }
      };
      element.addEventListener(eventName, handler);
      disposers.push(() => element.removeEventListener(eventName, handler));
    }
  }
}

/**
 * Wires every interaction against the live DOM.
 * Call after the route's markup is committed; the returned function tears it down.
 */
export function mount(scope: ParentNode = document): Cleanup {
  const disposers: Cleanup[] = [];
  const context = gsap.context(() => {
    for (const interaction of interactions) {
      wireInteraction(interaction, scope, disposers);
    }
  });

  ScrollTrigger.refresh();

  return () => {
    for (const dispose of disposers.reverse()) {
      try {
        dispose();
      } catch {
        // A disposer can fail if React already removed the node; nothing to undo.
      }
    }
    context.revert();
  };
}
