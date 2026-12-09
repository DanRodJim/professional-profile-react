import { useTranslation } from 'react-i18next';

// Renders a comma-separated tech stack ("Node.js, TypeScript, ...") as tags.
function TechChips({ stack }) {
  const { t } = useTranslation();
  const items = stack.split(',').map((item) => item.trim()).filter(Boolean);

  return (
    <div className="tech-stack">
      <span className="tech-stack-label">{t('Tech Stack:')}</span>
      <ul className="chips">
        {items.map((item) => (
          <li key={item} className="chip">{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default TechChips;
