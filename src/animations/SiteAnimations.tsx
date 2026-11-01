import { useSiteAnimations } from "./useSiteAnimations";

/**
 * Renders nothing; exists so the animation wiring runs from inside the route's
 * Suspense boundary, once the page's markup is in the DOM.
 */
export default function SiteAnimations() {
  useSiteAnimations();
  return null;
}
