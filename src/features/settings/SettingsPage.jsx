import { useLanguage } from '../../i18n/useLanguage';
import { isDemoMode } from '../community/demoMode';
import { UI as DEMO_UI } from '../community/demoUI';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import MascotSetup from '../mascot/MascotSetup';
import { UI } from '../mascot/mascotData';
import { useSay } from '../mascot/useSay';
import '../mascot/mascot.css';

export default function SettingsPage() {
  const { t, localize } = useLanguage();
  const say = useSay();

  return (
    <>
      <h1 className="page-title">{t('sections.settings.title')}</h1>
      <p className="page-description">{t('sections.settings.description')}</p>

      <section className="card">
        <h2 className="card__title">{t('settings.language')}</h2>
        <LanguageSwitcher />
      </section>

      <section className="card">
        <h2 className="card__title">{say(UI.title)}</h2>
        <MascotSetup />
      </section>

      {isDemoMode && (
        <section className="card">
          <h2 className="card__title">{localize(DEMO_UI.settingsDemo)}</h2>
          <p className="cm-muted">{localize(DEMO_UI.settingsDemoText)}</p>
        </section>
      )}
    </>
  );
}