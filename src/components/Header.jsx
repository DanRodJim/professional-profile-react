import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

function Header() {
  const { t } = useTranslation();
  
  return (
    <header>
      <h2>{t('Daniel Gustavo Rodriguez Jimenez')}</h2>
      <p className="header-role">{t('Full-Stack Software Engineer')}</p>
      <LanguageSelector />
    </header>
  );
}

export default Header;