import { useTranslation } from 'react-i18next';
import { AwardIcon, ExternalLinkIcon, GraduationIcon } from '../components/Icons';
import PageTitle from '../components/PageTitle';

const certifications = [
  {
    title: 'AWS Serverless APIs & Apps - A Complete Introduction',
    platform: 'Udemy',
    date: 'February 2026',
    url: 'https://www.udemy.com/certificate/UC-67af0c2a-acd0-438c-9a24-38db57fe6794/'
  },
  {
    title: 'OWASP TOP 10 Web 2021 + 2017',
    platform: 'Udemy',
    date: 'July 2025',
    url: 'https://www.udemy.com/certificate/UC-c887db15-0bf6-4149-8ff9-f2cab5bc8ecc/'
  },
  {
    title: 'Learning Node.js',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/b7005846cfaf8257b8583e2ce0566b68382672415475fc2d8ed9a54bc2dd49db?trk=share_certificate'
  },
  {
    title: 'GraphQL Essential Training',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/5a7fe2cae3d672865dcabba52076f340bf988e335d687e8ddc00e31b8374f322?trk=share_certificate'
  },
  {
    title: 'Master TypeScript: Integration with Node',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/bc889e1ca844ab20b8c27e5de8d8431cee36920a6e78f6b54ddd6e539f639310?trk=share_certificate'
  },
  {
    title: 'Microservices with a coffee',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/b83c8909f74365ef2ed1ea0a9c96dc704afafdc3f51dee788d963f68da8121ee?trk=share_certificate'
  },
  {
    title: 'Azure: Microservices Essential',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/5cc9179c059b3a3e5a2b277a00b22517b12e56afff714c6dfbcbda435891be03?trk=share_certificate'
  },
  {
    title: 'Master Python: Data Manipulation with Pandas',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/bd4f3006a8a7002fcb28cab017ae1c53770da6cbddc8537257fd74da9e6155ae?trk=share_certificate'
  },
  {
    title: 'Leading with Vision',
    platform: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/937b57b7a0ed754a08a476860ab3436c904012ad02b2909e59c3fe0308699256?trk=share_certificate'
  },
  {
    title: 'Python Workshop',
    platform: 'CapDevCR',
    url: 'https://drive.google.com/file/d/1juSU7NiDTSzf8GNqZFBntUXmb9EKKBoi/view?usp=sharing'
  }
];

function Studies() {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle page="Studies" />
      <section className="content-main education">
        <h2>{t('Education')}</h2>
        <div className="degree">
          <span className="degree-icon" aria-hidden="true"><GraduationIcon /></span>
          <div>
            <h3 className="degree-title">{t('B.S. in Computer Engineering')}</h3>
            <p className="degree-meta">Tecnológico de Costa Rica · 2020</p>
          </div>
        </div>
        <p>{t('university_description')}</p>
      </section>

      <section className="content-main">
        <h2>{t('Certifications')}</h2>
        <ul className="cert-grid">
          {certifications.map((cert) => (
            <li key={cert.url}>
              <a
                href={cert.url}
                className="cert-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="cert-icon" aria-hidden="true"><AwardIcon /></span>
                <span className="cert-title">{cert.title}</span>
                <span className="cert-meta">
                  {cert.platform}{cert.date && ' · ' + t(cert.date)}
                </span>
                <span className="cert-link">
                  {t('View credential')} <ExternalLinkIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default Studies;
