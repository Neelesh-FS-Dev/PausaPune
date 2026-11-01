// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML
// in legacy/ and re-run, or take ownership of this file and delete this header.
export default function InstructionsPage() {
  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-hero">
            <div className="h1-center">
              <div className="p1">Resources</div>
              <h1 stagger-page="letter" className="display-2">Instructions</h1>
            </div>
            <div className="hero-info-container"></div>
          </div>
        </div>
      </section>
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content resources">
            <div className="flex-vertical-left center">
              <p stagger-scroll="line" className="p2">
                *Make sure you use our page templates to build new pages correctly without bugs.
                <br />
                <br />
                1. To edit our template, please go to Variables and change the Colors/Font/Sizes/Radius/Padding. It will change across the entire website.
                <br />
                ‍
                <br />
                2. If you add/remove pages that are not CMS, make sure that you modify the Footer navigation and the Navbar navigation.
                <br />
                ‍
                <br />
                3. Once you purchase the template, remove all template resources and CMS items.
                <br />
                ‍
                <br />
                4. Create your proper CMS items that fit your business since the active one are only there for example.
                <br />
                <br />
                5. To learn about animations, go to the GSAP Guide page.
                <br />
              </p>
            </div>
            <div className="content-sg-right">
              <p className="p2">
                Add the Custom Attributes on the text/div below to activate the text animation on any element on this template.
              </p>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="letter" className="p1">Stagger letter</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="word" className="p1">Stagger word</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="line" className="p1">Stagger line</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="letter" className="p1">Stagger letter</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="word" className="p1">Stagger word</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="line" className="p1">Stagger line</h2>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
