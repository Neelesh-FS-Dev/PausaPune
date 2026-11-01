import { reviewRating, reviews } from "@/data/reviews";

const LISTING = "https://www.google.com/search?q=Pausa+a+moment+to+slow+down+Balewadi+Pune";

/** Guest quotes from the Google listing, with a link through to all reviews. */
export default function Reviews() {
  return (
    <section className="section reviews-section">
      <div className="w-layout-blockcontainer page_container w-container">
        <div className="content">
          <div className="feed-header">
            <h2 stagger-scroll="letter" className="display-2">What guests say</h2>
            <a href={LISTING} target="_blank" rel="noreferrer" className="b1" aria-label={`${reviewRating.score} out of 5 from ${reviewRating.count} Google reviews (opens in a new tab)`}>
              {reviewRating.score} · {reviewRating.count} Google reviews
            </a>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <figure key={review.author} className="review-card">
                <blockquote className="p1">“{review.text}”</blockquote>
                <figcaption className="paragraph bold">{review.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
