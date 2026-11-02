import { lazy } from "react";
import { createBrowserRouter } from "react-router";

import RootLayout from "@/components/layout/RootLayout";

// Each page is its own lazily-loaded chunk, so a visitor downloads the route
// they asked for instead of all pages at once.
const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const MenuPage = lazy(() => import("@/pages/MenuPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    // A crash in one page shows this instead of a blank site; the header and footer stay up.
    errorElement: <NotFoundPage />,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "menu", Component: MenuPage },
      { path: "contact", Component: ContactPage },
      { path: "legal", Component: LegalPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
