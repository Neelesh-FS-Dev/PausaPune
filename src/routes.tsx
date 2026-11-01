import { lazy } from "react";
import { createBrowserRouter } from "react-router";

import RootLayout from "@/components/layout/RootLayout";
import { products } from "@/data/products";

// Each page is its own lazily-loaded chunk, so a visitor downloads the route
// they asked for instead of all 18 pages at once.
const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const MenuPage = lazy(() => import("@/pages/MenuPage"));
const ShopPage = lazy(() => import("@/pages/ShopPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const ProductPage = lazy(() => import("@/pages/ProductPage"));
const StyleGuidePage = lazy(() => import("@/pages/StyleGuidePage"));
const ChangelogPage = lazy(() => import("@/pages/ChangelogPage"));
const LicensesPage = lazy(() => import("@/pages/LicensesPage"));
const InstructionsPage = lazy(() => import("@/pages/InstructionsPage"));
const GsapGuidePage = lazy(() => import("@/pages/GsapGuidePage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

/** Slugs the product route accepts, for prerendering and sitemaps. */
export const productSlugs = products.map((product) => product.slug);

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "menu", Component: MenuPage },
      { path: "shop", Component: ShopPage },
      { path: "contact", Component: ContactPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "legal", Component: LegalPage },
      { path: "product/:slug", Component: ProductPage },
      {
        path: "resources",
        children: [
          { path: "style-guide", Component: StyleGuidePage },
          { path: "changelog", Component: ChangelogPage },
          { path: "licenses", Component: LicensesPage },
          { path: "instructions", Component: InstructionsPage },
          { path: "gsap-guide", Component: GsapGuidePage },
        ],
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
