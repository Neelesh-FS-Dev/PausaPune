import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";

import SiteAnimations from "@/animations/SiteAnimations";

import Footer from "./Footer";
import Navbar from "./Navbar";

/**
 * The chrome every page shared in the export: the navbar, the page wrapper and
 * the footer. Previously duplicated across all 18 HTML files.
 */
export default function RootLayout() {
  return (
    <>
      <Navbar />
      <div className="page_wrapper">
        {/* The footer sits inside the boundary too, so it doesn't show alone before the page arrives. */}
        <Suspense fallback={<div className="page-skeleton" aria-hidden="true" />}>
          <Outlet />
          {/* Inside the boundary on purpose: it must not mount until the route's
              markup exists, because the animations are wired against the DOM. */}
          <SiteAnimations />
          <Footer />
        </Suspense>
      </div>
      <ScrollRestoration />
    </>
  );
}
