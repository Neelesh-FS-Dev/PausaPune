export default function ChangelogPage() {
  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-hero">
            <div className="h1-center">
              <div className="p1">Resources</div>
              <h1 stagger-page="letter" className="display-2">Changelog</h1>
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
                Initial release - Version 1.0
                <br />
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
