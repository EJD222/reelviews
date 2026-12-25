export default function ReviewCard({ category, title, excerpt, image }) {
  return (
    <div className="col-12 col-sm-8 col-md-6 col-lg-4">
      <div className="card h-100 d-flex flex-column">
        <img className="card-img" src={image} alt="" />
        <div className="card-body">
          <span className="btn btn-sm text-white mb-auto">{category}</span>
          <h5 className="card-title py-3">{title}</h5>
          <p className="card-text">{excerpt}</p>
        </div>
        <div className="mt-auto mb-3 ml-3">
          {/* Full articles are not written yet. */}
          <button type="button" className="card-btn">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
