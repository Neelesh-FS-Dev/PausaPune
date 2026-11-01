import { useEffect, useRef } from "react";

import { feedItems } from "@/data/media";
import type { MediaItem } from "@/data/media";

const PROFILE = "https://www.instagram.com/pausapune/";

/**
 * The home page's "from our Instagram" grid. Photos are plain images; videos
 * only download when they are about to play, and play only while on screen.
 */
export default function InstagramFeed() {
  return (
    <section className="section feed-section">
      <div className="w-layout-blockcontainer page_container w-container">
        <div className="content">
          <div className="feed-header">
            <h2 stagger-scroll="letter" className="display-2">From our Instagram</h2>
            <a href={PROFILE} target="_blank" rel="noreferrer" className="b1" aria-label="Follow Pausapaus on Instagram (opens in a new tab)">Follow @pausapune</a>
          </div>
          <div className="feed-grid">
            {feedItems.map((item) => (
              <FeedTile key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeedTile({ item }: { item: MediaItem }) {
  if (item.kind === "photo") {
    const widths = item.widths ?? {};
    return (
      <figure className="feed-tile">
        <img
          loading="lazy"
          src={widths[720]}
          srcSet={Object.entries(widths).map(([w, url]) => `${url} ${w}w`).join(", ")}
          sizes="(max-width: 767px) 50vw, 25vw"
          alt={item.alt}
          width={item.width}
          height={item.height}
        />
      </figure>
    );
  }
  return <FeedVideo item={item} />;
}

function FeedVideo({ item }: { item: MediaItem }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Autoplay is optional for motion-sensitive users; the poster still shows.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="feed-tile">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={item.poster}
        aria-label={item.alt}
        width={item.width}
        height={item.height}
      >
        <source src={item.src} type="video/mp4" />
      </video>
    </figure>
  );
}
