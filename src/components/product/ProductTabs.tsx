import { useState } from "react";

import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";

/**
 * The shop's roast filter. The export shipped the legacy tabs widget: three
 * panes each repeating the whole product grid, switched by a script that is no
 * longer loaded. Here one grid is filtered from the product data instead.
 */
const TABS = [
  { label: "All", match: () => true },
  { label: "Dark roast", match: (roast: string) => roast === "Dark roast" },
  { label: "Light roast", match: (roast: string) => roast === "Light roast" },
] as const;

export default function ProductTabs() {
  const [active, setActive] = useState(0);
  const visible = products.filter((product) => TABS[active].match(product.roast));

  return (
    <div className="w-tabs">
      <div stagger-scroll="word" className="tabs-menu w-tab-menu" role="tablist">
        {TABS.map((tab, index) => (
          <a
            key={tab.label}
            role="tab"
            tabIndex={0}
            aria-selected={index === active}
            aria-controls="shop-products"
            className={`tab-link w-inline-block w-tab-link${index === active ? " w--current" : ""}`}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActive(index);
              }
            }}
          >
            <div>{tab.label}</div>
          </a>
        ))}
      </div>
      <div className="w-tab-content">
        <div id="shop-products" role="tabpanel" className="w-tab-pane w--tab-active">
          <div className="w-dyn-list">
            <div role="list" className="list-products-home w-dyn-items">
              {visible.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
