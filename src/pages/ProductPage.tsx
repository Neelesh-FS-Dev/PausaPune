// Structure generated from the legacy product pages, then made data-driven: the six
// exported pages were ~99.8% identical markup. The per-product copy lives in
// src/data/products.ts and the related grid reuses <ProductCard/>.
import { Link, useParams } from "react-router";

import ProductCard from "@/components/product/ProductCard";
import { productBySlug, products } from "@/data/products";
import NotFoundPage from "@/pages/NotFoundPage";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug[slug] : undefined;

  if (!product) return <NotFoundPage />;

  // The original pages listed every other product underneath, in catalogue order.
  // The exported page listed four other products alongside the current one.
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content product-hero">
            <div className="product-container page">
              <div className="loading-overlay-page">
                <div className="color-overlay-page"></div>
              </div>
              <img
                loading="lazy"
                src={product.image}
                srcSet={product.srcset ?? undefined}
                sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                alt={product.name}
                className="product-image-page"
              />
            </div>
            <div className="product-content">
              <div stagger-page="letter" className="product-title-page">
                <h1 className="display-2">{product.name}</h1>
                <div className="price-page">{product.price}</div>
              </div>
              <div stagger-page="line" className="p1">{product.description}</div>
              <div stagger-page="word" className="product-info-list">
                {product.details.map((detail) => (
                  <div key={detail.label} className="product-details">
                    <div className="paragraph">{detail.label}</div>
                    <div className="paragraph bold">{detail.value}</div>
                  </div>
                ))}
              </div>
              <div className="add-to-cart">
                <form className="w-commerce-commerceaddtocartform cart-product-page">
                  <div stagger-page="word" className="quantity">
                    <label htmlFor="quantity-330e93414fe58e964fd8bce208bb8ec8" className="paragraph">Quantity</label>
                    <input type="number" pattern="^[0-9]+$" inputMode="numeric" id="quantity-330e93414fe58e964fd8bce208bb8ec8" name="commerce-add-to-cart-quantity-input" min="1" className="w-commerce-commerceaddtocartquantityinput quantity-selector" value="1" />
                  </div>
                  <div stagger-page="word" className="buttons-product">
                    <input type="submit" aria-busy="false" aria-haspopup="dialog" className="w-commerce-commerceaddtocartbutton b1" value="Add to Cart" />
                    <Link to="/checkout" aria-busy="false" aria-haspopup="false" className="w-commerce-commercebuynowbutton b1">Buy now</Link>
                  </div>
                </form>
                <div style={{ display: "none" }} className="w-commerce-commerceaddtocartoutofstock" tabIndex={0}>
                  <div>This product is out of stock.</div>
                </div>
                <div aria-live="assertive" style={{ display: "none" }} className="w-commerce-commerceaddtocarterror">
                  <div>Product is not available in this quantity.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content products-home">
            <div className="grid-2c">
              <h2 stagger-scroll="letter" className="display-2">more coffee</h2>
              <div id="w-node-_7406819d-4d88-5ecd-0fe8-e766ac8d1daf-d27a50d8" className="button-wrapper">
                <Link to="/shop" id="w-node-_7d95712f-9708-f7bd-9d1f-6d76b9197794-b9197794" className="b1 w-inline-block">
                  <div className="button-text">
                    <div className="text-track">
                      <div>View all</div>
                      <div>View all</div>
                    </div>
                  </div>
                  <div className="arrow-circle">
                    <div className="arrow-container">
                      <div className="arrow-track">
                        <div className="arrow _1 w-embed">
                          <svg className="icon-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15">
                            <path fill="currentColor" fillRule="evenodd" d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0" clipRule="evenodd"></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            <div>
              <div className="w-dyn-list">
                <div role="list" className="list-products-home w-dyn-items">
                  {related.map((item) => (
                    <ProductCard key={item.slug} product={item} />
                  ))}



                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section about-home">
        <div className="w-layout-blockcontainer page_container height-100 w-container">
          <div className="content height-100">
            <div className="image-wrapper">
              <div className="loading-overlay">
                <div className="color-overlay"></div>
              </div>
              <div className="dark-gradient"></div>
              <div className="image"></div>
              <div className="list-hours desktop">
                <div className="tag-hour-1 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a3f3-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag w-condition-invisible">
                          <div className="bold">Monday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag">
                          <div className="bold">Monday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-2 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a401-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Tuesday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Tuesday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-3 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a40f-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Wednesday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Wednesday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-4 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a41d-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Thursday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Thursday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-5 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a42b-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Friday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Friday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-6 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a439-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Saturday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Saturday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tag-hour-7 desktop">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a447-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag w-condition-invisible">
                          <div className="bold">Sunday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag">
                          <div className="bold">Sunday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="image-content">
                <h2 stagger-scroll="letter" className="display-2 white center">
                  OPENING
                  <br />
                  HOURS
                </h2>
              </div>
              <div className="list-hours mobile">
                <div tag-slide="up" className="tag-hour-1 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a45b-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag w-condition-invisible">
                          <div className="bold">Monday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag">
                          <div className="bold">Monday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-2 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a469-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Tuesday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Tuesday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-3 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a477-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Wednesday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Wednesday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-4 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a485-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Thursday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Thursday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-5 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a493-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Friday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Friday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-6 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a4a1-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag">
                          <div className="bold">Saturday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag w-condition-invisible">
                          <div className="bold">Saturday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div tag-slide="up" className="tag-hour-7 mobile">
                  <div className="w-dyn-list">
                    <div role="list" className="list-opening w-dyn-items">
                      <div stagger-scroll="letter" id="w-node-bbcd4472-9122-cc9e-83e7-c1dd82c0a4af-82c0a3e7" role="listitem" className="item-opening w-dyn-item">
                        <div className="tag w-condition-invisible">
                          <div className="bold">Sunday</div>
                          <div>15:00 to 23:00</div>
                        </div>
                        <div className="tag">
                          <div className="bold">Sunday</div>
                          <div>CLOSED</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
