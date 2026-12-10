import { useLanguage } from '../../i18n/useLanguage';
import { getSchool } from './communityData';
import { useAuth } from './useAuth';
import { UI } from './demoUI';

export default function ProfileBar() {
  const { t, localize } = useLanguage();
  const { profile, signOut, isDemo } = useAuth();
  const school = getSchool(profile.school_id);

  return (
    <div className="cm-box cm-row">
      <span>
        👤 {t('community.youAre', {
          nickname: profile.nickname,
          school: school ? localize(school.name) : '',
        })}
      </span>
      <span className="cm-row">
        {isDemo && (
          <button className="btn btn--ghost" onClick={signOut}>{localize(UI.switchUser)}</button>
        )}
        <button className="btn" onClick={signOut}>{t('community.logout')}</button>
      </span>
    </div>
  );
}