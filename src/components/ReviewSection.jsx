import ReviewCard from './ReviewCard';

export default function ReviewSection({ heading, reviews }) {
  return (
    <section className="py-5">
      <h2>{heading}</h2>
      <hr />
      <div className="container py-3">
        <div className="row">
          {reviews.map((review) => (
            <ReviewCard key={review.title} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
