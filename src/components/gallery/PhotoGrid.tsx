import { media } from "@/data/media";

/** Every photo in the Pausa library, in a responsive grid. Shares the feed's styles. */
export default function PhotoGrid() {
  const photos = media.filter((item) => item.kind === "photo");
  return (
    <section className="section gallery-section">
      <div className="w-layout-blockcontainer page_container w-container">
        <div className="content">
          <div className="feed-header">
            <h2 stagger-scroll="letter" className="display-2">Gallery</h2>
          </div>
          <div className="feed-grid">
            {photos.map((photo) => {
              const widths = photo.widths ?? {};
              return (
                <figure key={photo.id} className="feed-tile">
                  <img
                    loading="lazy"
                    src={widths[720]}
                    srcSet={Object.entries(widths).map(([w, url]) => `${url} ${w}w`).join(", ")}
                    sizes="(max-width: 767px) 50vw, 25vw"
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                  />
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
