import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CvLink from '../components/CvLink';
import { ArrowRightIcon, LocationIcon } from '../components/Icons';
import profilePic from '../assets/images/profile_picture.jpg';
import PageTitle from '../components/PageTitle';

const highlights = [
  { value: '4+ years', label: 'of professional experience' },
  { value: 'Backend focus', label: 'Authentication, APIs and microservices' },
  { value: 'Full-stack and AI', label: 'Next.js apps and LLM integration' }
];

function Main() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <PageTitle />
      <section className="content-main hero">
        <img
          src={profilePic}
          alt={t('Daniel Gustavo Rodriguez Jimenez')}
          className="hero-photo"
        />
        <div className="hero-text">
          <p className="hero-eyebrow">{t("Hi, I'm")}</p>
          <h1 className="hero-name">{t('Daniel Gustavo Rodriguez Jimenez')}</h1>
          <p className="hero-role">{t('Full-Stack Software Engineer')}</p>
          <p className="hero-location">
            <LocationIcon /> Costa Rica
          </p>
          <p className="hero-tagline">{t('hero_tagline')}</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              {t('View projects')} <ArrowRightIcon />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              {t('Contact me')}
            </Link>
            <CvLink />
          </div>
        </div>
      </section>

      <ul className="highlights">
        {highlights.map((item) => (
          <li key={item.value} className="highlight">
            <span className="highlight-value">{t(item.value)}</span>
            <span className="highlight-label">{t(item.label)}</span>
          </li>
        ))}
      </ul>

      <section className="content-main">
        <h2>{t('About me')}</h2>
        <p>{t('about_1')}</p>
        <p>{t('about_2')}</p>
        <p>{t('about_3')}</p>
      </section>
    </div>
  );
}

export default Main;
