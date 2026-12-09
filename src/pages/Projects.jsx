import { useTranslation } from 'react-i18next';
import { ExternalLinkIcon, GitHubIcon } from '../components/Icons';
import TechChips from '../components/TechChips';
import PageTitle from '../components/PageTitle';
import tabibitoImg from '../assets/images/project-tabibito.webp';
import tabibitoImgSmall from '../assets/images/project-tabibito-640.webp';
import portfolioImg from '../assets/images/project-portfolio.webp';
import portfolioImgSmall from '../assets/images/project-portfolio-640.webp';

// Thumbnail: 320px wide next to the title; full card width on phones (see .project-header)
const THUMB_SIZES = '(max-width: 768px) calc(100vw - 90px), 320px';

const projects = [
  {
    title: 'Travel Planning Platform',
    dates: '2025 - Present',
    url: 'https://www.tabibitotravel.com',
    image: tabibitoImg,
    srcSet: `${tabibitoImgSmall} 640w, ${tabibitoImg} 900w`,
    items: [
      'Designed and developed a full-stack travel planning platform for managing trips, flights, accommodations, activities, expenses, and travel companions.',
      'Built scalable REST APIs using FastAPI and PostgreSQL following clean architecture principles and structured data access patterns.',
      'Implemented JWT and OAuth 2.0 authentication with role-based access control and request validation.',
      'Integrated Groq and OpenRouter LLM APIs to generate itemized travel budget estimates based on user preferences, destinations, trip duration, and planned activities.',
      'Developed asynchronous background processing and comprehensive API documentation using OpenAPI/Swagger.',
      'Implemented automated tests, structured logging, observability, and centralized error handling to improve system reliability and maintainability.'
    ],
    stack: 'Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js, Groq API, OpenRouter, Docker, JWT, OAuth 2.0'
  },
  {
    title: 'Professional Portfolio',
    dates: '2026 - Present',
    repo: 'https://github.com/DanRodJim/professional-profile-react',
    image: portfolioImg,
    srcSet: `${portfolioImgSmall} 640w, ${portfolioImg} 900w`,
    items: [
      'Designed and built this bilingual (English/Spanish) portfolio with React, Vite and hand-written CSS, detecting the visitor\'s language and remembering their choice.',
      'Reached 100 in all four Lighthouse categories (performance, accessibility, best practices and SEO) with responsive images, font preloading and semantic, accessible markup.',
      'Covered every page in both languages with Playwright end-to-end tests on desktop and mobile, run by GitHub Actions on every push together with linting and the production build.',
      'Deployed on Vercel with client-side routing, SEO and social sharing metadata, a sitemap and analytics.'
    ],
    stack: 'React, Vite, React Router, i18next, CSS, Playwright, GitHub Actions, Vercel'
  }
];

function Projects() {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle page="Projects" />
      {projects.map((project, index) => (
        <article className="content-main project" key={project.title}>
          <div className="project-header">
            <div className="project-title">
              <h2>{t(project.title)}</h2>
              <h3>{t(project.dates)}</h3>
            </div>

            {project.image && (
              // Mouse shortcut to the same place as the buttons; kept out of the
              // tab order and the accessibility tree so it isn't announced twice
              <a
                href={project.url ?? project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-thumb"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={project.image}
                  srcSet={project.srcSet}
                  sizes={THUMB_SIZES}
                  width="640"
                  height="360"
                  alt=""
                  className="project-image"
                  loading={index === 0 ? undefined : 'lazy'}
                />
              </a>
            )}

            <div className="project-links">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {t('Visit site')} <ExternalLinkIcon />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon /> {t('View code')}
                </a>
              )}
            </div>
          </div>

          <ul className="experience-list">
            {project.items.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
          <TechChips stack={project.stack} />
        </article>
      ))}
    </>
  );
}

export default Projects;
