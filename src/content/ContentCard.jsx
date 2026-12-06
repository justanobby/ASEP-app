import { useLanguage } from '../../i18n/useLanguage';
import { formatDuration } from '../../utils/formatDuration';

// Receives one ContentItem through props and displays it.
export default function ContentCard({ item }) {
  const { t, localize } = useLanguage();

  const { emoji, hue } = item.visual;
  const thumbStyle = {
    background: `linear-gradient(135deg, hsl(${hue} 80% 72%), hsl(${hue + 40} 70% 56%))`,
  };

  // Articles show reading time, videos show length, photos show nothing.
  let length = null;
  if (item.contentType === 'video') {
    length = formatDuration(item.durationSec);
  } else if (item.contentType === 'article') {
    length = `${Math.round(item.durationSec / 60)} ${t('card.minRead')}`;
  }

  return (
    <article className="content-card">
      <div className="content-card__thumb" style={thumbStyle}>
        <span className="content-card__emoji" aria-hidden="true">{emoji}</span>
        {item.isShortForm && (
          <span className="content-card__badge">{t('card.short')}</span>
        )}
      </div>

      <div className="content-card__body">
        <h3 className="content-card__title">{localize(item.title)}</h3>
        <div className="content-card__creator">{item.creator}</div>

        <div className="content-card__meta">
          <span>{t(`contentType.${item.contentType}`)}</span>
          {length && <span>· {length}</span>}
        </div>

        <div className="content-card__topics">
          {item.topics.map((topic) => (
            <span key={topic} className="chip">{t(`topics.${topic}`)}</span>
          ))}
        </div>
      </div>
    </article>
  );
}