import type { MediaItem } from "@/data/media";

/** A single photo in a grid. Used by the Instagram feed and the menu gallery. */
export default function PhotoTile({ photo }: { photo: MediaItem }) {
  const widths = photo.widths ?? {};
  return (
    <figure className="feed-tile">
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
}
