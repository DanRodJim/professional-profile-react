import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Nav from './Nav';

// Same "DR" mark as public/favicon.svg
function LogoMark() {
  return (
    <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#2563eb" />
      <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 9h3a7 7 0 0 1 0 14h-3z" />
        <path d="M19 23V9h4a3.5 3.5 0 0 1 0 7h-4M22.5 16l4 7" />
      </g>
    </svg>
  );
}

// One sticky bar: brand on the left, menu and language selector on the right
function Header() {
  const { t } = useTranslation();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand">
          <LogoMark />
          <span className="brand-text">
            <span className="brand-name">Daniel Rodríguez</span>
            <span className="brand-role">{t('Full-Stack Software Engineer')}</span>
          </span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
