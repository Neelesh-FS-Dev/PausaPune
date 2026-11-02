import { useState } from "react";

import InstagramFeed from "@/components/feed/InstagramFeed";
import Reviews from "@/components/reviews/Reviews";
import { trailPhotos } from "@/data/media";
import { Link } from "react-router";

export default function HomePage() {
  // The shimmer covers the photo area until the first hero photo has loaded or failed.
  const [photoSettled, setPhotoSettled] = useState(false);
  const settle = () => setPhotoSettled(true);

  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-hero">
            <div className="gsap-code w-embed w-script"></div>
            <div trail-image-fade-out-duration="0.5" trail-image="component" trail-image-threshold="300" trail-image-reset-index="true" trail-image-main-duration="1" trail-image-fade-out-delay="0.5" className="trail-images-component">
              <div className={`trail-skeleton${photoSettled ? " done" : ""}`} aria-hidden="true"></div>
              <div trail-image="list" className="trail-images">
                {trailPhotos.map((photo) => (
                  <img
                    key={photo.id}
                    src={photo.widths?.[720]}
                    srcSet={Object.entries(photo.widths ?? {}).map(([w, url]) => `${url} ${w}w`).join(", ")}
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                    loading="lazy"
                    onLoad={settle}
                    onError={settle}
                    alt=""
                    className="trail-item image"
                  />
                ))}
              </div>
            </div>
            <div className="h1-center">
              <h1 stagger-page="letter" className="display-1 brand-hero">PAUSAPAUS</h1>
            </div>
            <div className="hero-info-container">
              <div className="hero-text-container">
                <div stagger-page="word" className="paragraph center-mobile">A moment to slow down. Cozy European corner, specialty coffee and Neapolitan pizza.</div>
              </div>
              <a href="https://www.google.com/" target="_blank" className="nav-link right w-nav-brand">
                <div stagger-page="word" className="paragraph center-mobile bold-mobile">
                  Samrudhi 6, Ram Indu Park Rd, Balewadi, Pune, Maharashtra 411045
                </div>
              </a>
              <div stagger-page="word" className="paragraph center-mobile bold-mobile">Open 3 PM – 11 PM</div>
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
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content about-home">
            <div className="about-home-info">
              <h2 stagger-scroll="letter" className="display-2">About us</h2>
              <div className="flex-vertical-left">
                <div className="button-wrapper">
                  <Link to="/about" id="w-node-_7d95712f-9708-f7bd-9d1f-6d76b9197794-b9197794" className="b1 w-inline-block">
                    <div className="button-text">
                      <div className="text-track">
                        <div>Learn more</div>
                        <div>Learn more</div>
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
                <p stagger-scroll="line" className="p2">
                  We started with a simple idea: make coffee that feels like home and tastes like joy. Everything we serve is handmade, heartfelt, and a little unexpected.
                </p>
              </div>
            </div>
            <div className="images-wrapper-about-home">
              <div className="loading-overlay">
                <div className="color-overlay"></div>
              </div>
              <div className="image-about-1"></div>
              <div className="image-about-2"></div>
              <div className="image-about-3"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-menu">
            <Link to="/menu" className="menu-home-link w-inline-block"></Link>
            <div className="marquee-wrapper">
              <div className="marquee-component-1">
                <h2 className="display-1 yellow">VIEW</h2>
                <h2 className="display-1 yellow">✸</h2>
                <h2 className="display-1 yellow">VIEW</h2>
                <h2 className="display-1 yellow">✸</h2>
                <h2 className="display-1 yellow">VIEW</h2>
              </div>
              <div className="marquee-component-2">
                <h2 className="display-1 yellow">✸</h2>
                <h2 className="display-1 yellow">MENU</h2>
                <h2 className="display-1 yellow">✸</h2>
                <h2 className="display-1 yellow">MENU</h2>
                <h2 className="display-1 yellow">✸</h2>
                <h2 className="display-1 yellow">MENU</h2>
              </div>
            </div>
            <div className="marquee-wrapper overlay">
              <div className="marquee-component-1">
                <h2 className="display-1">VIEW</h2>
                <h2 className="display-1">✸</h2>
                <h2 className="display-1">VIEW</h2>
                <h2 className="display-1">✸</h2>
                <h2 className="display-1">VIEW</h2>
              </div>
              <div className="marquee-component-2">
                <h2 className="display-1">✸</h2>
                <h2 className="display-1">MENU</h2>
                <h2 className="display-1">✸</h2>
                <h2 className="display-1">MENU</h2>
                <h2 className="display-1">✸</h2>
                <h2 className="display-1">MENU</h2>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Reviews />
      <InstagramFeed />
    </>
  );
}
