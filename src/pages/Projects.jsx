import { useTranslation } from 'react-i18next';
import { ExternalLinkIcon } from '../components/Icons';
import TechChips from '../components/TechChips';
import PageTitle from '../components/PageTitle';

const projects = [
  {
    title: 'Travel Planning Platform',
    dates: '2025 - Present',
    url: 'https://www.tabibitotravel.com',
    items: [
      'Designed and developed a full-stack travel planning platform for managing trips, flights, accommodations, activities, expenses, and travel companions.',
      'Built scalable REST APIs using FastAPI and PostgreSQL following clean architecture principles and structured data access patterns.',
      'Implemented JWT and OAuth 2.0 authentication with role-based access control and request validation.',
      'Integrated Groq and OpenRouter LLM APIs to generate itemized travel budget estimates based on user preferences, destinations, trip duration, and planned activities.',
      'Developed asynchronous background processing and comprehensive API documentation using OpenAPI/Swagger.',
      'Implemented automated tests, structured logging, observability, and centralized error handling to improve system reliability and maintainability.'
    ],
    stack: 'Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js, Groq API, OpenRouter, Docker, JWT, OAuth 2.0'
  }
];

function Projects() {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle page="Projects" />
      {projects.map((project) => (
        <div className="content-main" key={project.title}>
          <h2>{t(project.title)}</h2>
          <h3>{t(project.dates)}</h3>
          <ul className="experience-list">
            {project.items.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
          <TechChips stack={project.stack} />
          {project.url && (
            <div className="project-links">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t('Visit site')} <ExternalLinkIcon />
              </a>
            </div>
          )}
        </div>
      ))}
    </>
  );
}

export default Projects;
