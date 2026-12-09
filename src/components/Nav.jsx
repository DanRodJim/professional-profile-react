import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/studies', label: 'Studies' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/hobbies', label: 'Hobbies' },
  { to: '/contact', label: 'Contact' }
];

function Nav() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu on any navigation (including the brand link)
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  return (
    <nav aria-label={t('Main menu')}>
      {/* NavLink adds the "active" class and aria-current="page" on its own */}
      <ul id="navMenu" className={menuOpen ? 'active' : ''}>
        {LINKS.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} onClick={() => setMenuOpen(false)}>
              {t(label)}
            </NavLink>
          </li>
        ))}
      </ul>

      <LanguageSelector />

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="navMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Nav;
