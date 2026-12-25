export default function BlogPost({ title, author, content, imageUrl }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <article className="blog-post">
            <div className="row">
              <div className="col-md-6">
                {imageUrl && (
                  <div className="img-container">
                    <img src={imageUrl} alt="" className="img-fluid" />
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <header>
                  <h4>{title}</h4>
                  <p className="author">{author}</p>
                </header>
                <p className="post-content">{content}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
