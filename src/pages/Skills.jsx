import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import PageTitle from '../components/PageTitle';

const TABS = [
  { id: 'hard', label: 'Hard Skills' },
  { id: 'soft', label: 'Soft Skills' }
];

// Proficiency is shown in three tiers.
const TIERS = {
  3: 'Advanced',
  2: 'Intermediate',
  1: 'Basic'
};

// level: 3 = Advanced, 2 = Intermediate, 1 = Basic
const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'Python', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'JavaScript', level: 3 },
      { name: 'SQL', level: 3 },
      { name: 'C++', level: 1 },
      { name: 'Java', level: 1 },
      { name: 'C#', level: 1 },
      { name: 'Go', level: 1 }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 3 },
      { name: 'Express', level: 3 },
      { name: 'REST APIs', level: 3 },
      { name: 'FastAPI', level: 3 },
      { name: 'Pydantic', level: 3 },
      { name: 'Django', level: 1 },
      { name: 'GraphQL', level: 1 }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 3 },
      { name: 'Prisma', level: 3 },
      { name: 'SQLAlchemy', level: 3 },
      { name: 'MongoDB', level: 2 }
    ]
  },
  {
    category: 'Authentication',
    skills: [
      { name: 'JWT', level: 3 },
      { name: 'RBAC', level: 3 }
    ]
  },
  {
    category: 'Architecture',
    skills: [
      { name: 'Microservices', level: 2 },
      { name: 'Kafka', level: 2 }
    ]
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'Git', level: 3 },
      { name: 'Amazon Web Services', level: 2 },
      { name: 'Docker', level: 2 },
      { name: 'Jenkins', level: 1 }
    ]
  },
  {
    category: 'AI',
    skills: [
      { name: 'LLM Integration', level: 2 },
      { name: 'Claude Code', level: 2 }
    ]
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML', level: 2 },
      { name: 'React', level: 1 },
      { name: 'Next.js', level: 1 },
      { name: 'CSS', level: 1 }
    ]
  },
  {
    category: 'Tools & practices',
    skills: [
      { name: 'Postman', level: 3 },
      { name: 'Scrum', level: 3 },
      { name: 'Pytest', level: 2 },
      { name: 'Pandas', level: 1 }
    ]
  }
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

function LevelDots({ level }) {
  const { t } = useTranslation();
  const label = t(TIERS[level]);
  return (
    <span className="skill-level" data-level={level} role="img" aria-label={label} title={label}>
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
    </span>
  );
}

function Skills() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('hard');
  const tabRefs = useRef({});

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
      <PageTitle page="Skills" />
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
          <div className="skills-intro">
            <h2>{t('Technical skills by area')}</h2>
            <ul className="skill-legend" aria-label={t('Proficiency levels')}>
              {[3, 2, 1].map((level) => (
                <li key={level}>
                  <LevelDots level={level} />
                  <span>{t(TIERS[level])}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group) => (
              <section key={group.category} className="skill-group">
                <h3>{t(group.category)}</h3>
                <ul className="chips">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="chip skill-chip">
                      <span>{t(skill.name)}</span>
                      <LevelDots level={skill.level} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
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
          <ul className="chips soft-skills">
            {softSkills.map((skill) => (
              <li key={skill} className="chip">{t(skill)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Skills;
