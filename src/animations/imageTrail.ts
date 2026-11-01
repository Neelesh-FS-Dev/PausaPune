/**
 * The cursor image-trail effect from the home page hero.
 *
 * Ported from the inline script in the export: images follow the pointer, each
 * one fading in as the pointer travels past a distance threshold. Reads its
 * settings from the same `trail-image-*` attributes the markup already carries.
 */
import { gsap } from "gsap";

interface TrailOptions {
  threshold: number;
  opacityFrom: number;
  opacityTo: number;
  scaleFrom: number;
  scaleTo: number;
  mainDuration: number;
  mainEase: string;
  fadeOutDuration: number;
  fadeOutDelay: number;
  fadeOutEase: string;
  resetIndex: boolean;
  resetIndexDelay: number;
}

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

function numberAttr(el: Element, name: string, fallback: number): number {
  const parsed = Number.parseFloat(el.getAttribute(name) ?? "");
  return Number.isNaN(parsed) ? fallback : parsed;
}

function readOptions(el: Element): TrailOptions {
  return {
    threshold: numberAttr(el, "trail-image-threshold", 100),
    opacityFrom: numberAttr(el, "trail-image-opacity-from", 0.6),
    opacityTo: numberAttr(el, "trail-image-opacity-to", 1),
    scaleFrom: numberAttr(el, "trail-image-scale-from", 0.8),
    scaleTo: numberAttr(el, "trail-image-scale-to", 1),
    mainDuration: numberAttr(el, "trail-image-main-duration", 0.7),
    mainEase: el.getAttribute("trail-image-main-ease") ?? "power3",
    fadeOutDuration: numberAttr(el, "trail-image-fade-out-duration", 1),
    fadeOutDelay: numberAttr(el, "trail-image-fade-out-delay", 0.3),
    fadeOutEase: el.getAttribute("trail-image-fade-out-ease") ?? "power3",
    resetIndex: el.getAttribute("trail-image-reset-index") === "true",
    resetIndexDelay: numberAttr(el, "trail-image-reset-index-delay", 200),
  };
}

/**
 * Activates every `[trail-image=component]` inside `scope`.
 * Returns a cleanup function that removes listeners and stops the loop.
 */
export function mountImageTrail(scope: ParentNode = document): () => void {
  const disposers: Array<() => void> = [];

  for (const component of scope.querySelectorAll("[trail-image=component]")) {
    const list = component.querySelector("[trail-image=list]");
    if (!list) continue;
    const images = Array.from(list.querySelectorAll("img"));
    if (images.length === 0) continue;

    const options = readOptions(component);
    const pointer = { x: 0, y: 0 };
    const lastShown = { x: 0, y: 0 };
    const smoothed = { x: 0, y: 0 };
    let index = 0;
    let zIndex = 1;
    let idleFrames = 0;
    let frame = 0;
    let running = false;

    const isActive = (img: HTMLImageElement) =>
      gsap.isTweening(img) || img.style.opacity !== "0";

    const show = () => {
      const img = images[index];
      gsap.killTweensOf(img);

      const rotation = gsap.utils.random(-15, 15);
      const rect = img.getBoundingClientRect();
      const xStart = (smoothed.x / window.innerWidth) * 100;
      const xEnd = (pointer.x / window.innerWidth) * 100;

      gsap
        .timeline()
        .set(img, {
          opacity: options.opacityFrom,
          scale: options.scaleFrom,
          zIndex,
          x: `${xStart}vw`,
          y: smoothed.y - rect.height / 2,
          rotationZ: rotation,
        })
        .to(img, {
          ease: options.mainEase,
          x: `${xEnd}vw`,
          y: pointer.y - rect.height / 2,
          opacity: options.opacityTo,
          scale: options.scaleTo,
          rotationZ: rotation,
          duration: options.mainDuration,
        })
        .to(img, {
          ease: options.fadeOutEase,
          opacity: 0,
          scale: options.scaleFrom,
          duration: options.fadeOutDuration,
          delay: options.fadeOutDelay,
          onComplete: () => {
            gsap.set(img, { x: 0, y: 0, scale: 1, opacity: 0, zIndex: 1, rotationZ: 0 });
          },
        });
    };

    const render = () => {
      if (!running) return;
      const travelled = Math.hypot(pointer.x - lastShown.x, pointer.y - lastShown.y);
      smoothed.x = lerp(smoothed.x || pointer.x, pointer.x, 0.1);
      smoothed.y = lerp(smoothed.y || pointer.y, pointer.y, 0.1);

      if (travelled > options.threshold) {
        show();
        zIndex += 1;
        index = index < images.length - 1 ? index + 1 : 0;
        lastShown.x = pointer.x;
        lastShown.y = pointer.y;
      }

      if (!images.some(isActive)) {
        idleFrames += 1;
        if (options.resetIndex && idleFrames >= options.resetIndexDelay) {
          idleFrames = 0;
          index = 0;
        }
        zIndex = 1;
      }

      frame = requestAnimationFrame(render);
    };

    const onMove = (event: Event) => {
      const mouse = event as MouseEvent;
      const rect = component.getBoundingClientRect();
      if (options.resetIndex && idleFrames > 0) idleFrames = 0;
      pointer.x = mouse.clientX - rect.left;
      pointer.y = mouse.clientY - rect.top;
    };
    const onEnter = () => {
      if (running) return;
      running = true;
      if (options.resetIndex) {
        index = 0;
        idleFrames = 0;
      }
      frame = requestAnimationFrame(render);
    };
    const onLeave = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    component.addEventListener("mousemove", onMove);
    component.addEventListener("mouseenter", onEnter);
    component.addEventListener("mouseleave", onLeave);

    disposers.push(() => {
      running = false;
      cancelAnimationFrame(frame);
      component.removeEventListener("mousemove", onMove);
      component.removeEventListener("mouseenter", onEnter);
      component.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(images);
    });
  }

  return () => {
    for (const dispose of disposers) dispose();
  };
}
