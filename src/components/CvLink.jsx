import { useTranslation } from 'react-i18next';
import { DownloadIcon } from './Icons';

// The CV is optional: drop a PDF into src/assets/cv/ and the download link
// appears; with no file there, this component renders nothing.
// Supported names: cv-en.pdf / cv-es.pdf (per language) or cv.pdf (any language).
const cvFiles = import.meta.glob('../assets/cv/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default'
});

function getCvUrl(lang) {
  return cvFiles[`../assets/cv/cv-${lang}.pdf`]
    ?? cvFiles['../assets/cv/cv.pdf']
    ?? Object.values(cvFiles)[0]
    ?? null;
}

function CvLink({ className = 'btn btn-secondary' }) {
  const { t, i18n } = useTranslation();
  const url = getCvUrl(i18n.resolvedLanguage);

  if (!url) return null;

  return (
    <a href={url} download="Daniel-Rodriguez-CV.pdf" className={className}>
      <DownloadIcon /> {t('Download CV')}
    </a>
  );
}

export default CvLink;
