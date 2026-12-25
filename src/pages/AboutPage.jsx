import MemberCard from '../components/MemberCard';
import PageBanner from '../components/PageBanner';
import bannerImage from '../assets/images/about-banner.jpg';
import missionImage from '../assets/images/about-mission.jpg';
import welcomeImage from '../assets/images/contact-film-reels.jpg';
import { TEAM } from '../data/team';

export default function AboutPage() {
  return (
    <>
      <PageBanner name="about-us" title="ABOUT US" image={bannerImage} size="display-3" />

      <div className="welcome">
        <div className="welcome-img">
          <img className="about-us-img" src={welcomeImage} alt="Welcome!" />
        </div>
        <div className="welcome-details">
          <h2 className="h2">WELCOME TO REELVIEWS</h2>
          <hr />
          <p>
            Welcome to Reelviews, your premier destination for insightful reviews, engaging
            discussions, and captivating blog posts about movies and series.
          </p>
          <p>
            It is a platform for in-depth discussions, genre explorations, and thought-provoking
            articles that delve into the rich and diverse landscape of visual storytelling. From
            examining the latest trends to analyzing the cultural and social implications of
            specific narratives, Reelviews strives to offer a new and fresh perspective and foster a
            deeper appreciation for the different medium.
          </p>
        </div>
      </div>

      <div className="mission">
        <div className="mission-details">
          <h2 className="h2 text-white">OUR MISSION</h2>
          <hr />
          <p className="text-white">
            At Reelviews, our mission is to provide a comprehensive understanding of the artistry,
            storytelling, and impact of the audiovisual medium. Through thoughtful reviews and
            analysis, I aim to deliver honest and well-informed assessments of movies and series,
            helping you make informed decisions about your viewing choices.
          </p>
        </div>
        <div className="mission-img-div">
          <img className="mission-img" src={missionImage} alt="Our Mission" />
        </div>
      </div>

      <div className="ntmy">
        <div className="ntmy-details">
          <h2 className="h2">NICE TO MEET YOU!</h2>
          <hr className="ntmy-line" />
          <p>
            Hi, we are BSIT3 students and dedicated movie and series bloggers. Welcome to our blog,
            where we share our passion for storytelling through in-depth reviews and
            recommendations. With a lifelong fascination for cinema and television, we delve into
            the world of entertainment to offer honest and unbiased perspectives on the latest
            releases, hidden gems, and binge-worthy series.
          </p>
          <p>
            Through our blog, we aim to create a platform for fellow movie and series enthusiasts to
            connect and engage in vibrant discussions. We believe that movies and series have the
            power to inspire, challenge, and shape our perspectives. We meticulously analyze various
            aspects like plot, characters, and cinematography to bring you comprehensive critiques
            that enrich your viewing experiences.
          </p>
          <p>
            Join us on this cinematic journey as we explore the vast universe of movies and series
            together. Let&apos;s celebrate the art of storytelling, discover new stories that
            resonate with us, and engage in lively discussions that fuel our shared love for this
            incredible medium of entertainment!
          </p>
        </div>
      </div>

      <div className="members">
        {TEAM.map((member) => (
          <MemberCard key={member.name} {...member} />
        ))}
      </div>
    </>
  );
}
