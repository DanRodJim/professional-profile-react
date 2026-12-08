import { useTranslation } from 'react-i18next';
import windriverLogo from '../assets/images/windriver-logo.jpg';
import golabsLogo from '../assets/images/golabs-logo.jpg';

const experiences = [
  {
    title: 'Senior Software Engineer - Wind River',
    dates: 'September 2020 - May 2024',
    logo: windriverLogo,
    logoAlt: 'Wind River',
    items: [
      'Designed and developed backend services for high-scale authentication and authorization systems, supporting secure access control across enterprise applications.',
      'Improved system performance by optimizing database queries and service logic, reducing response times and improving application efficiency.',
      'Implemented asynchronous communication using Kafka to improve system scalability, reliability, and fault tolerance.',
      'Contributed to microservices architecture design, enhancing system maintainability and scalability.',
      'Improved observability across backend services by implementing structured logging and robust error handling, enabling more effective troubleshooting and improving system reliability.',
      'Led code reviews to maintain code quality, enforce development best practices, and improve maintainability.',
      'Collaborated with cross-functional teams to investigate and resolve complex technical issues across the software development lifecycle.'
    ],
    stack: 'Node.js, TypeScript, PostgreSQL, Kafka, JWT, Prisma, Git, Jenkins, Agile/Scrum'
  },
  {
    title: 'Software Developer Intern - GoLabs Tech',
    dates: 'January 2020 - February 2020',
    logo: golabsLogo,
    logoAlt: 'GoLabs Tech',
    items: [
      'Migrated a production application from Ruby on Rails 5 to Rails 6 while maintaining system stability and compatibility.',
      'Collaborated with engineering and QA teams to validate application functionality throughout the migration.',
      'This internship was part of the prize for winning a programming contest.'
    ],
    stack: 'Ruby on Rails, JavaScript, Docker, Git'
  },
  {
    title: 'Software Developer (Part-time) - KeynaSoft',
    dates: 'September 2018 - November 2018',
    items: [
      'Developed custom Odoo ERP modules using Python and PostgreSQL.',
      'Implemented new features to extend system functionality based on user requirements.',
      'Conducted root-cause analysis to troubleshoot and resolve software defects and data inconsistencies.'
    ],
    stack: 'Python, PostgreSQL, Odoo'
  }
];

function Experience() {
  const { t } = useTranslation();

  return (
    <>
      {experiences.map((job) => (
        <div className="content-main" key={job.title}>
          {job.logo && (
            <img src={job.logo} alt={job.logoAlt} className="experience-image" />
          )}

          <h2>{t(job.title)}</h2>
          <h3>{t(job.dates)}</h3>
          <p><strong>{t('Some of my responsibilities and achievements:')}</strong></p>
          <ul className="experience-list">
            {job.items.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
          <p className="tech-stack">
            <strong>{t('Tech Stack:')}</strong> {job.stack}
          </p>
        </div>
      ))}
    </>
  );
}

export default Experience;
