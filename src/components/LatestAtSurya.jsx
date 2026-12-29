import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function LatestAtSurya() {
  const { updates: NEWSROOM_STORIES = [] } = useStore();
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section className="section-pad unilever-news-section" id="latest">
      <div className="container">
        <div className="unilever-section-head">
          <div className="galaxy-section-head" style={{ marginBottom: 0 }}>
            <span className="galaxy-slash" aria-hidden="true">/</span>
            <h2 className="display-heading">Latest at Surya Labs</h2>
          </div>
          <Link to="/science" className="unilever-text-link">
            View science &amp; R&amp;D →
          </Link>
        </div>

        <div className="unilever-news-grid">
          {NEWSROOM_STORIES.map((story) => (
            <article
              key={story.id}
              className="unilever-news-card"
              onClick={() => setActiveStory(story)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveStory(story);
                }
              }}
            >
              <div className="unilever-news-media">
                <img src={story.src} alt={story.title} />
              </div>
              <div className="unilever-news-body">
                <div className="unilever-news-meta">
                  <span>{story.tag}</span>
                  <span>•</span>
                  <span>{story.date}</span>
                </div>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
                <span className="unilever-read-link">
                  Read more <span>→</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeStory && (
        <div
          className="unilever-story-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveStory(null)}
        >
          <div className="unilever-story-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="unilever-story-close"
              onClick={() => setActiveStory(null)}
              aria-label="Close story"
            >
              ✕
            </button>
            <img src={activeStory.src} alt={activeStory.title} />
            <div className="unilever-story-modal-body">
              <span className="kicker" style={{ marginBottom: '8px' }}>{activeStory.tag}</span>
              <h3>{activeStory.title}</h3>
              <p>{activeStory.body}</p>
              <Link
                to={activeStory.to}
                className="unilever-btn unilever-btn-primary"
                onClick={() => setActiveStory(null)}
              >
                {activeStory.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
