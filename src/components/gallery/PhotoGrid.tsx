import PhotoTile from "@/components/gallery/PhotoTile";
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
            {photos.map((photo) => (
              <PhotoTile key={photo.id} photo={photo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
