import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Recomputes scroll-trigger positions once late-loading assets have changed the
 * layout. Returns a cleanup function.
 */
export function refreshOnAssetLoad(): () => void {
  const refresh = () => ScrollTrigger.refresh();

  const images = Array.from(document.images).filter((img) => !img.complete);
  for (const img of images) {
    img.addEventListener("load", refresh, { once: true });
    img.addEventListener("error", refresh, { once: true });
  }

  let fontsDone: Promise<unknown> | null = null;
  if ("fonts" in document) {
    fontsDone = document.fonts.ready.then(refresh);
  }

  const onLoad = () => refresh();
  window.addEventListener("load", onLoad, { once: true });

  return () => {
    for (const img of images) {
      img.removeEventListener("load", refresh);
      img.removeEventListener("error", refresh);
    }
    window.removeEventListener("load", onLoad);
    void fontsDone;
  };
}
