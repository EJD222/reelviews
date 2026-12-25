import { REELVIEWS_ARTICLES } from '../../data/reviews';

const CATEGORIES = ['Collections', 'Movies', 'Series'];

export default function BlogSidebar() {
  return (
    <aside>
      {/* Search is not wired up yet. */}
      <div className="widget-search">
        <form className="search-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="sidebar-search" className="sr-only">
            Search
          </label>
          <input type="text" id="sidebar-search" placeholder="Search..." />
        </form>
      </div>
      <div className="widget-recents">
        <h5 className="sidebar-heading rp-title">RECENT POSTS</h5>
        <div className="list-unstyled">
          {REELVIEWS_ARTICLES.map(({ title }) => (
            <p key={title} className="list-group-item-text custom-link">
              {title}
            </p>
          ))}
        </div>
      </div>
      <div className="widget-categories">
        <h5 className="sidebar-heading categories-title">CATEGORIES</h5>
        <ul className="list-unstyled">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <p className="custom-link category">{category}</p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
