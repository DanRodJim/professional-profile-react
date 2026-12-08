import { useTranslation } from 'react-i18next';
import { LANGUAGE_STORAGE_KEY } from '../i18n';

function LanguageSelector() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (e) => {
    const lng = e.target.value;
    i18n.changeLanguage(lng);
    // Only an explicit choice is saved, so visitors who never pick a language
    // keep following their browser's language.
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
    } catch {
      // Storage unavailable: the choice still applies for this visit.
    }
  };

  return (
    <div className="language-selector">
      <form>
        <select
          value={i18n.resolvedLanguage}
          onChange={changeLanguage}
          aria-label={t('Language')}
        >
          <option value="en" lang="en">English</option>
          <option value="es" lang="es">Español</option>
        </select>
      </form>
    </div>
  );
}

export default LanguageSelector;
