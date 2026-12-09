import { useState } from 'react';
import { NavLink } from 'react-router-dom';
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
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      <LanguageSelector />

      <button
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

      {/* NavLink adds the "active" class and aria-current="page" on its own */}
      <ul id="navMenu" className={menuOpen ? 'active' : ''}>
        {LINKS.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} onClick={closeMenu}>
              {t(label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
