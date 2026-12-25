import { Link } from 'react-router-dom';
import ReviewSection from '../components/ReviewSection';
import filmReelsImage from '../assets/images/contact-film-reels.jpg';
import workspaceImage from '../assets/images/contact-workspace.jpg';
import bannerImage from '../assets/images/home-banner.jpg';
import { REELVIEWS_ARTICLES, SPOTLIGHT_REVIEWS } from '../data/reviews';

export default function HomePage() {
  return (
    <>
      <div className="home-header">
        <h1 className="home-title display-3 text-white">WELCOME TO REELVIEWS!</h1>
        <hr className="home-hr" />
        <p className="home-subtitle h4 text-white">Your Source of Movie & Series Reviews!</p>
        <img className="home-img overlay" src={bannerImage} alt="" />
      </div>

      <ReviewSection heading="IN THE SPOTLIGHT" reviews={SPOTLIGHT_REVIEWS} />

      <div className="quote-container py-5">
        <h3 className="quote text-white">
          “Movies and series have the remarkable ability to transport us to different worlds, evoke
          emotions, and challenge our perspectives.”
        </h3>
        <p className="quote-by text-white">- Unknown</p>
      </div>

      <ReviewSection heading="FROM REELVIEWS" reviews={REELVIEWS_ARTICLES} />

      <div id="cta" className="cta">
        <div className="about-details ml-auto">
          <h2>ABOUT REELVIEWS</h2>
          <hr className="about-hr" />
          <p>
            Welcome to ReelViews, your premier destination for insightful reviews, engaging
            discussions, and captivating blog posts about movies and series. As founders and
            contributors of ReelViews, we&apos;re excited to share our passion for the world of
            cinema and television with you.
          </p>
          <Link to="/about" className="cta-btn">
            LET&apos;S MEET
          </Link>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-details">
          <h2 className="contact-title">
            WE&apos;D LOVE TO <br /> HEAR FROM YOU
          </h2>
          <hr className="contact-hr" />
          <p>
            We value your feedback, suggestions, and inquiries at ReelViews. If you have any
            questions, comments, or would like to get in touch with us, we are here to assist you.
          </p>
          <Link to="/contact" className="cta-btn">
            GET IN TOUCH
          </Link>
        </div>
        <div className="contact-images">
          <img className="contact-img-1" src={filmReelsImage} alt="Film reels" />
        </div>
        <div className="contact-images">
          <img className="contact-img-2" src={workspaceImage} alt="Writer working on a laptop" />
        </div>
      </div>
    </>
  );
}
