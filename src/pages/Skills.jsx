import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const TABS = [
  { id: 'hard', label: 'Hard Skills' },
  { id: 'soft', label: 'Soft Skills' }
];

function Skills() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('hard');
  const tabRefs = useRef({});

  const hardSkills = [
    { name: 'Node.js', level: 8 },
    { name: 'Python', level: 8 },
    { name: 'Express', level: 8 },
    { name: 'TypeScript', level: 8 },
    { name: 'JavaScript', level: 8 },
    { name: 'PostgreSQL', level: 8 },
    { name: 'SQL', level: 8 },
    { name: 'REST APIs', level: 8 },
    { name: 'JWT', level: 8 },
    { name: 'Git', level: 7 },
    { name: 'PrismaORM', level: 7 },
    { name: 'FastApi', level: 7 },
    { name: 'SQLAlchemy', level: 7 },
    { name: 'Pydantic', level: 7 },
    { name: 'RBAC', level: 7 },
    { name: 'Postman', level: 7 },
    { name: 'Scrum', level: 7 },
    { name: 'LLM Integration', level: 6 },
    { name: 'Claude Code', level: 6 },
    { name: 'Pytest', level: 6 },
    { name: 'MongoDB', level: 5 },
    { name: 'Amazon Web Services', level: 5 },
    { name: 'Docker', level: 5 },
    { name: 'Kafka', level: 5 },
    { name: 'Microservices', level: 5 },
    { name: 'HTML', level: 4 },
    { name: 'React', level: 3 },
    { name: 'Next.js', level: 3 },
    { name: 'GraphQL', level: 3 },
    { name: 'Pandas', level: 3 },
    { name: 'CSS', level: 3 },
    { name: 'C++', level: 3 },
    { name: 'Django', level: 3 },
    { name: 'Java', level: 2 },
    { name: 'C#', level: 2 },
    { name: 'Go', level: 1 },
    { name: 'Jenkins', level: 1 }
  ];

  const softSkills = [
    'Problem Solving',
    'Adaptable',
    'Continuous Learning',
    'Assertive communication',
    'Empathic',
    'Proactive',
    'Time management and self-management',
    'Critical thinking',
    'Responsible',
    'Teamwork and Collaboration',
    'Focused on solutions',
    'Attention to detail'
  ];

  // WAI-ARIA tabs pattern: arrows/Home/End move between tabs and activate them.
  const handleTabKeyDown = (e) => {
    const index = TABS.findIndex((tab) => tab.id === activeTab);
    let next;
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;

    e.preventDefault();
    const nextId = TABS[next].id;
    setActiveTab(nextId);
    tabRefs.current[nextId]?.focus();
  };

  return (
    <div className="tabs">
      <div className="tab-buttons" role="tablist" onKeyDown={handleTabKeyDown}>
        {TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[tab.id] = el; }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              className={`tab-btn ${selected ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {t(tab.label)}
            </button>
          );
        })}
      </div>

      <div className="tab-content">
        <div
          id="panel-hard"
          role="tabpanel"
          aria-labelledby="tab-hard"
          tabIndex={0}
          hidden={activeTab !== 'hard'}
          className={`tab-panel ${activeTab === 'hard' ? 'active' : ''}`}
        >
          <h2>{t('These are my hard skills and the level of mastery I have in them:')}</h2>
          <ul className="skills-list">
            {hardSkills.map((skill) => (
              <li key={skill.name}>
                <span className="skill-name">{t(skill.name)}</span>
                <span
                  className="stars"
                  data-level={skill.level}
                  role="img"
                  aria-label={t('Level {{level}} out of 10', { level: skill.level })}
                >
                  <span className="stars-tooltip">{t(skill.name)} {skill.level}/10</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="panel-soft"
          role="tabpanel"
          aria-labelledby="tab-soft"
          tabIndex={0}
          hidden={activeTab !== 'soft'}
          className={`tab-panel ${activeTab === 'soft' ? 'active' : ''}`}
        >
          <h2>{t('These are some attributes that define me as a worker and as a person:')}</h2>
          <ul className="skills-list">
            {softSkills.map((skill) => (
              <li key={skill}>
                <span className="skill-name">{t(skill)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Skills;
