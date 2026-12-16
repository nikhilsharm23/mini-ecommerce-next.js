import Rating from "./Rating";

export default function Reviews({ rating }: { rating: number }) {
  return <section className="reviews-section"><div className="section-heading"><div><span className="eyebrow">KIND WORDS</span><h2>Customer reviews</h2></div><span className="review-overall"><Rating value={rating} /> {rating.toFixed(1)} / 5</span></div><div className="review-grid">{[["Maya R.", "Really lovely quality and exactly what I was hoping for."], ["Jordan L.", "Arrived quickly and feels like it was made to last."], ["Sam K.", "A great everyday pick. Would absolutely recommend."]].map(([name, text]) => <article className="review-card" key={name}><Rating value={5} /><p>“{text}”</p><strong>{name}</strong><span>Verified buyer</span></article>)}</div></section>;
}
