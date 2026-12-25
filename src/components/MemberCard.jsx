const NETWORKS = ['instagram', 'facebook', 'github'];

export default function MemberCard({ name, role, section, image, links }) {
  return (
    <div className="membercard">
      <div className="membercard-2">
        <div className="membercard-3">
          <img className="member-image" src={image} alt={name} />
          <h4 className="member-name h4">{name}</h4>
          <h5 className="member-role h6">{role}</h5>
          <p className="member-section">{section}</p>
          <div className="socials-icons">
            {NETWORKS.map((network) => (
              <a
                key={network}
                href={links[network]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on ${network}`}
              >
                <i className={`bi bi-${network}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
