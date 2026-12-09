import { useTranslation } from 'react-i18next';
import CvLink from '../components/CvLink';
import { EnvelopeIcon, GitHubIcon, LinkedInIcon } from '../components/Icons';
import PageTitle from '../components/PageTitle';

const EMAIL = 'dgrj.tec@gmail.com';
const REPO_URL = 'https://github.com/DanRodJim/professional-profile-react';

const channels = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: EnvelopeIcon },
  {
    label: 'LinkedIn',
    value: 'daniel-gustavo-rodriguez-jimenez',
    href: 'https://linkedin.com/in/daniel-gustavo-rodriguez-jimenez',
    Icon: LinkedInIcon,
    external: true
  },
  { label: 'GitHub', value: 'danrodjim', href: 'https://github.com/danrodjim', Icon: GitHubIcon, external: true }
];

function Contact() {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle page="Contact" />
      <section className="content-main contact">
        <h2>{t("Let's talk")}</h2>
        <p>{t('contact_intro')}</p>

        <ul className="contact-channels">
          {channels.map((channel) => {
            const { label, value, href, Icon, external } = channel;
            return (
              <li key={label}>
                <a
                  href={href}
                  className="contact-channel"
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <span className="contact-channel-icon"><Icon /></span>
                  <span className="contact-channel-text">
                    <span className="contact-channel-label">{t(label)}</span>
                    <span className="contact-channel-value">{value}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="contact-cv">
          <CvLink className="btn btn-primary" />
        </div>
      </section>

      <p className="site-credits">
        {t('This portfolio was built with React, Vite and hand-written CSS.')}{' '}
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
          {t('View the source code on GitHub')}
        </a>
      </p>
    </>
  );
}

export default Contact;
