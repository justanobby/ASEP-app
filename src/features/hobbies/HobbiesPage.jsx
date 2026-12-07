import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { HOBBIES } from './hobbyData';

export default function HobbiesPage() {
  const { t, localize } = useLanguage();

  return (
    <>
      <h1 className="page-title">{t('sections.hobbies.title')}</h1>
      <p className="page-description">{t('sections.hobbies.description')}</p>

      <h2 className="results-title">{t('hobbies.choose')}</h2>

      <div className="hobby-grid">
        {HOBBIES.map((hobby) => (
          <Link key={hobby.id} to={`/hobbies/${hobby.id}`} className="hobby-card">
            <div
              className="hobby-card__top"
              style={{
                background: `linear-gradient(135deg, hsl(${hobby.hue} 80% 72%), hsl(${hobby.hue + 40} 70% 56%))`,
              }}
            >
              <span aria-hidden="true">{hobby.emoji}</span>
            </div>
            <div className="hobby-card__body">
              <h3 className="hobby-card__name">{localize(hobby.name)}</h3>
              <p className="hobby-card__tagline">{localize(hobby.tagline)}</p>
              <div className="content-card__topics">
                {hobby.topics.map((topic) => (
                  <span key={topic} className="chip">{t(`topics.${topic}`)}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}