import type { Dictionary } from '@/content/dictionaries';
import { siteConfig } from '@/lib/site';

const stageIcons = [
  <svg key="1" className="path__icon" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v0z"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  <svg key="2" className="path__icon" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
    <circle cx="16" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
    <path
      d="M3 19c0-2.5 2.5-4.5 6-4.5s6 2 6 4.5M14 19c.3-1.5 1.5-2.7 3.5-3.2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>,
  <svg key="3" className="path__icon" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M8 9h8M8 13h5M8 17h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  <svg key="4" className="path__icon" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="2" />
    <circle cx="8" cy="15" r="1.25" fill="currentColor" />
  </svg>,
  <svg key="5" className="path__icon" viewBox="0 0 24 24" fill="none">
    <path
      d="M7 21V10l5-3 5 3v11"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M10 21v-5h4v5" stroke="currentColor" strokeWidth="2" />
    <path d="M4 21h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
];

export function Path({ dict }: { dict: Dictionary['path'] }) {
  return (
    <section id="path" className="path" aria-labelledby="path-title">
      <div className="path__inner">
        <header className="path__header">
          <p className="path__label">{dict.label}</p>
          <h2 id="path-title" className="path__title">
            {dict.titleBefore}
            <span className="accent">{dict.titleAccent}</span>
          </h2>
          <p className="path__subtitle">{dict.subtitle}</p>
        </header>

        <ol className="path__map" aria-label="Student path stages">
          {dict.stages.map((stage, i) => (
            <li key={stage.title} className={`path__node path__node--${i + 1}`}>
              <div className="path__bubble" aria-hidden="true">
                {stageIcons[i]}
              </div>
              <span className="path__stage">{stage.stage}</span>
              <h3 className="path__node-title">{stage.title}</h3>
              <p className="path__node-text">{stage.text}</p>
            </li>
          ))}
        </ol>

        <div className="path__finish" aria-hidden="true">
          <span className="path__finish-flag">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 21V4h9l-1.5 3.5L14 11H5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>{dict.finish}</span>
        </div>

        <div className="path__cta">
          <a
            href={siteConfig.telegram}
            className="btn btn--teal"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.ctaPrimary}
          </a>
          <a href="#programs" className="btn btn--outline">
            {dict.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
