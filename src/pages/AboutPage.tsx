import Slider from "@/components/ui/Slider";
import { media } from "@/data/media";

/** Pausa photos shown in the barista slider, in slide order. */
const barista = [
  media.find((m) => m.id === "2026-10-27-064344-1")!,
  media.find((m) => m.id === "2026-10-27-064344-2")!,
  media.find((m) => m.id === "2026-10-14-125934")!,
];

// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML
// in legacy/ and re-run, or take ownership of this file and delete this header.
export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-hero">
            <div className="h1-center">
              <h1 stagger-page="letter" className="display-1">ABOUT</h1>
            </div>
            <div className="hero-info-container">
              <div className="hero-text-container">
                <div stagger-page="word" className="paragraph center-mobile">Whether you’re here for a quiet morning or a vibrant catch-up, we’ve saved you a seat.</div>
              </div>
              <a href="https://www.google.com/" target="_blank" className="nav-link right w-nav-brand">
                <div stagger-page="word" className="paragraph center-mobile bold-mobile">
                  Samrudhi 6, Ram Indu Park Rd, Balewadi, Pune, Maharashtra 411045
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content">
            <div className="about-tiles-slider">
              <div className="text-scroll-about first">
                <h2 className="display-2 soft-yellow center">Nothing rushed. Everything crafted.</h2>
              </div>
              <div className="text-scroll-about second">
                <h2 className="display-2 soft-yellow center">A space for slow sips and still moments.</h2>
              </div>
            </div>
            <div className="image-about-slider">
              <div id="w-node-ac4d7752-db6b-8e82-31e3-7c8fb871683f-d137a2a1" className="image-scroll">
                <div className="image-wrapper-overflow">
                  <div className="loading-overlay">
                    <div className="color-overlay"></div>
                  </div>
                  <div className="image-about _1">
                    <div className="dark-gradient"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content about-story">
            <div className="about-home-info">
              <h2 stagger-scroll="letter" className="display-2">
                Our
                <br />
                Story
              </h2>
            </div>
            <div className="flex-vertical-left center">
              <p stagger-scroll="line" className="p2">
                At Pausapaus, coffee is more than a drink — it’s a daily ritual, a moment of warmth, and a reason to slow down. Born from a love of design and café culture, we set out to create a space that feels both comforting and inspiring. Everything we serve is made with care: carefully sourced beans, in-house baked goods, and a menu that changes with the seasons. Whether you’re here for a quiet morning or a vibrant catch-up, we’ve saved you a seat.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content barrista">
            <div className="images-wrapper-about-home">
              <div className="loading-overlay">
                <div className="color-overlay"></div>
              </div>
              <div>
                <Slider
                  className="slider-barista"
                  autoplayDelay={4000}
                  duration={500}
                  slides={[
                    <img key="image-barista-1" className="barista-photo" alt="A barista at work behind the counter" src={barista[0].widths?.[1080]} loading="lazy" />,
                    <img key="image-barista-2" className="barista-photo" alt="Barista pouring steamed milk into a latte" src={barista[1].widths?.[1080]} loading="lazy" />,
                    <img key="image-barista-3" className="barista-photo" alt="Latte art in a ceramic cup" src={barista[2].widths?.[1080]} loading="lazy" />,
                  ]}
                />
              </div>
            </div>
            <div id="w-node-d2a6be67-fdeb-a6aa-b697-6d608779277c-d137a2a1" className="about-home-info">
              <h2 stagger-scroll="letter" className="display-2">
                Meet our
                <br />
                barista
              </h2>
              <div className="flex-vertical-left">
                <p stagger-scroll="line" className="p2">
                  Our baristas aren’t just coffee-makers — they’re mood-setters, early-morning anchors, and the calm behind the counter. They know your order before you speak, and sometimes, they know what you need even better than you do. Behind every perfect pour is a steady hand, a practiced ritual, and a whole lot of love for the craft.
                </p>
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
