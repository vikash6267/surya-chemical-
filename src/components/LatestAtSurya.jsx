import { useState } from 'react';
import { Link } from 'react-router-dom';

const NEWSROOM_STORIES = [
  {
    id: 'story-1',
    tag: 'SCIENCE & R&D',
    date: 'Surya Labs Bhopal',
    src: '/assets/mosaic-editorial-lab.jpg',
    title: 'Precision pH, viscosity & stability testing in every batch.',
    summary: 'Every formulation undergoes calibrated analytical verification before dispatch.',
    body: 'Every batch manufactured at our Govindpura Industrial Area facility undergoes calibrated analytical verification—including pH balancing, viscosity profiling, and accelerated stability trials—ensuring consistent efficacy across households and institutions.',
    to: '/science',
    cta: 'Explore Science & R&D →',
  },
  {
    id: 'story-2',
    tag: 'BRAND PORTFOLIO',
    date: '85+ Formulations',
    src: '/assets/mosaic-formulation-craft.jpg',
    title: 'Seven specialized brands built for homes & hospitality.',
    summary: 'From Surya Hygiene and Surya Luxury to H2O Chlore and Hygiene Professional.',
    body: 'Surya Labs brings together 85+ batch-verified formulations across 14 product categories serving everyday households, luxury personal care, swimming pool sanitation, and 5L–50L institutional cleaning.',
    to: '/solutions#catalogue',
    cta: 'Explore All 85+ Products →',
  },
  {
    id: 'story-3',
    tag: 'PARTNERSHIPS',
    date: 'Since 1986',
    src: '/assets/mosaic-home-luxury.jpg',
    title: 'Scalable private-label & 5L–50L bulk manufacturing.',
    summary: 'Turnkey custom formulation and regional distribution from Govindpura.',
    body: 'Partner with Surya Labs for turnkey private-label formulation, 5L–50L bulk institutional supply, and regional distributorships backed by Surya Group (Since 1986) in Bhopal.',
    to: '/contact',
    cta: 'Partner With Us →',
  },
];

export default function LatestAtSurya() {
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
