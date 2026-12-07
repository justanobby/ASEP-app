import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { SCHOOLS, getSchool } from './communityData';

export default function ProfileSetup({ community }) {
  const { t, localize } = useLanguage();
  const { schoolId, nickname, setSchoolId, setNickname } = community;

  const isSet = Boolean(getSchool(schoolId) && nickname);
  const [editing, setEditing] = useState(false);
  const [draftSchool, setDraftSchool] = useState(schoolId);
  const [draftName, setDraftName] = useState(nickname);

  const cleanName = draftName.trim();
  const valid = draftSchool && cleanName.length >= 2 && cleanName.length <= 24;

  const handleSave = (e) => {
    e.preventDefault();
    if (!valid) return;
    setSchoolId(draftSchool);
    setNickname(cleanName);
    setEditing(false);
  };

  if (isSet && !editing) {
    return (
      <div className="cm-box cm-row">
        <span>
          👤 {t('community.youAre', { nickname, school: localize(getSchool(schoolId).name) })}
        </span>
        <button className="btn" onClick={() => setEditing(true)}>
          {t('community.change')}
        </button>
      </div>
    );
  }

  return (
    <form className="cm-box" onSubmit={handleSave}>
      <h2>{t('community.setupTitle')}</h2>

      <label className="cm-label">
        {t('community.school')}
        <select value={draftSchool} onChange={(e) => setDraftSchool(e.target.value)}>
          <option value="">{t('community.chooseSchool')}</option>
          {SCHOOLS.map((s) => (
            <option key={s.id} value={s.id}>{localize(s.name)}</option>
          ))}
        </select>
      </label>

      <label className="cm-label">
        {t('community.nickname')}
        <input
          value={draftName}
          maxLength={24}
          onChange={(e) => setDraftName(e.target.value)}
        />
      </label>
      <p className="cm-muted">{t('community.nicknameHint')}</p>

      <button className="btn" type="submit" disabled={!valid}>
        {t('community.save')}
      </button>
    </form>
  );
}
