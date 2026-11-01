import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

import { mount } from "./engine";
import { mountImageTrail } from "./imageTrail";
import { refreshOnAssetLoad } from "./refresh";

/**
 * Builds the page's animations after each navigation and tears them down before
 * the next one. `useLayoutEffect` runs before the browser paints, so elements
 * that start off-screen are put at their "from" state without flashing first.
 */
export function useSiteAnimations(): void {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const teardownInteractions = mount(document);
    // Animations have placed every element at its start state; reveal the page.
    document.documentElement.setAttribute("data-animations-ready", "");
    const teardownTrail = mountImageTrail(document);
    // Images and webfonts change element heights, which moves every scroll
    // trigger's start/end positions.
    const teardownRefresh = refreshOnAssetLoad();

    return () => {
      teardownRefresh();
      teardownTrail();
      teardownInteractions();
    };
  }, [pathname]);
}
