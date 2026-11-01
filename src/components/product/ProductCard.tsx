import { Link } from "react-router";

import type { Product } from "@/data/products";

/**
 * The product tile used by the shop, menu, home and product pages.
 * The export repeated this markup in every grid on every page.
 *
 * The overlay div is the hover/scroll animation target the engine looks for
 * (`.loading-overlay` / `.color-overlay`), so it stays in the markup.
 */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <div role="listitem" className="item-product w-dyn-item">
      <Link to={`/product/${product.slug}`} className="product-container w-inline-block">
        <div className="loading-overlay">
          <div className="color-overlay"></div>
        </div>
        <img
          loading="lazy"
          src={product.image}
          srcSet={product.srcset ?? undefined}
          sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
          alt={product.name}
          className="product-image"
        />
        <div className="product-info">
          <div stagger-scroll="word" className="product-title">
            <h3 className="p1">{product.name}</h3>
            <div className="paragraph">{product.roast}</div>
          </div>
          <div stagger-scroll="letter" className="price">
            <div>{product.price}</div>
          </div>
        </div>
      </Link>
    </div>
  );
}
