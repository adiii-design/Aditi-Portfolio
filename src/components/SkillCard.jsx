import { Binary, Blocks, Code2, Cpu } from 'lucide-react';

function TechIcon({ iconKey }) {
  const svgProps = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    'aria-hidden': 'true',
  };

  switch (iconKey) {
    case 'c':
      return (
        <svg {...svgProps}>
          <path d="M16.5 8.5a6 6 0 1 0 0 7" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg {...svgProps}>
          <path d="M12 3c-2.8 0-4 1.2-4 3v2h5v1H6.5C4.6 9 3 10.4 3 12.5S4.6 16 6.5 16H8v-2c0-1.6 1.3-3 3-3h4c1.4 0 2.5-1.1 2.5-2.5V6c0-1.8-1.5-3-5.5-3Z" />
          <path d="M12 21c2.8 0 4-1.2 4-3v-2h-5v-1h6.5c1.9 0 3.5-1.4 3.5-3.5S19.4 8 17.5 8H16v2c0 1.6-1.3 3-3 3H9c-1.4 0-2.5 1.1-2.5 2.5V18c0 1.8 1.5 3 5.5 3Z" />
        </svg>
      );
    case 'java':
      return (
        <svg {...svgProps}>
          <path d="M6 12h9v3a4.5 4.5 0 0 1-9 0v-3Z" />
          <path d="M15 13h1.8a1.7 1.7 0 0 1 0 3.4H15" />
          <path d="M9 5c1 1.2-.5 2.3.5 3.5M12.5 4.5c1 1.2-.5 2.3.5 3.5" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...svgProps}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5a2 2 0 0 1-2 2H7.5" strokeLinecap="round" />
          <path d="M16.5 11.2c-.4-.7-1.1-1.2-2-1.2-1 0-1.8.6-1.8 1.5 0 1 .9 1.3 2 1.7 1.2.4 2 .9 2 2 0 1.1-.9 1.8-2.2 1.8-1.1 0-1.9-.5-2.3-1.3" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg {...svgProps}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" strokeLinejoin="round" />
          <path d="M8.5 8h7l-.3 3H9l.3 3.2L12 15l2.7-.8.2-2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg {...svgProps}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" strokeLinejoin="round" />
          <path d="M8.5 8h7l-1.2 3.5H10l-.3 2.7L12 15l2.3-.8.3-1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...svgProps}>
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg {...svgProps}>
          <path d="M4 8h6M4 12h5M4 16h6" strokeLinecap="round" />
          <path d="m13 8 7 8M20 8l-7 8" strokeLinecap="round" />
        </svg>
      );
    case 'flask':
      return (
        <svg {...svgProps}>
          <path d="M9 3h6M10 3v5.2L5.2 17A2.2 2.2 0 0 0 7.1 20h9.8a2.2 2.2 0 0 0 1.9-3L14 8.2V3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'postgresql':
    case 'sqlite':
      return (
        <svg {...svgProps}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...svgProps}>
          <path d="M12 2.5C15.5 6.5 17 10 17 13.5a5 5 0 0 1-10 0C7 10 8.5 6.5 12 2.5Z" strokeLinejoin="round" />
          <path d="M12 8v13.5" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg {...svgProps}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M18 8.2a6 6 0 0 1-6 6H8.2" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg {...svgProps}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vscode':
      return (
        <svg {...svgProps}>
          <path d="M16.5 3.5 20 5.2v13.6l-3.5 1.7-8.5-7.8L4.8 15 3.5 14V10l1.3-1 3.2 2.3 8.5-7.8Z" strokeLinejoin="round" />
        </svg>
      );
    case 'dsa':
      return <Binary size={17} aria-hidden="true" />;
    case 'algo':
      return <Cpu size={17} aria-hidden="true" />;
    case 'oop':
      return <Blocks size={17} aria-hidden="true" />;
    default:
      return <Code2 size={17} aria-hidden="true" />;
  }
}

export function SkillCard({ category }) {
  return (
    <article className="skill-card">
      <div className="skill-card__head">
        <span className="skill-card__num">{category.number}</span>
        <h3 className="skill-card__title">{category.title}</h3>
      </div>

      <div className="skill-card__items">
        {category.items.map((item) => (
          <div key={item.name} className="skill-item">
            <span className="skill-item__icon" aria-hidden="true">
              <TechIcon iconKey={item.iconKey} />
            </span>
            <span className="skill-item__name">{item.name}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
