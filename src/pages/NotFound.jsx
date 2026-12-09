import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeftIcon } from '../components/Icons';
import PageTitle from '../components/PageTitle';

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="content-main not-found">
      {/* React 19 hoists these into <head>. Vercel answers 200 for every path
          (SPA rewrite), so noindex keeps unknown URLs out of search results. */}
      <PageTitle page="Page not found" />
      <meta name="robots" content="noindex" />

      <p className="not-found-code" aria-hidden="true">404</p>
      <h2>{t('Page not found')}</h2>
      <p>{t("The page you are looking for doesn't exist or has been moved.")}</p>
      <Link to="/" className="not-found-link">
        <ArrowLeftIcon /> {t('Back to home')}
      </Link>
    </div>
  );
}

export default NotFound;
