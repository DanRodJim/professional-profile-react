import { useTranslation } from 'react-i18next';

const SITE_NAME = 'Daniel Rodríguez';

// React 19 hoists <title> into <head>. `page` is an i18n key; without it the
// home title is used.
function PageTitle({ page }) {
  const { t } = useTranslation();
  const title = page
    ? `${t(page)} | ${SITE_NAME}`
    : `${SITE_NAME} | ${t('Full-Stack Software Engineer')}`;
  return <title>{title}</title>;
}

export default PageTitle;
