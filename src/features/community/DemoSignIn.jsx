import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { SCHOOLS } from './communityData';
import { UI } from './demoUI';
import { useAuth } from './useAuth';

// Shown instead of the Supabase login form when the app runs on demo data.
// Picking a nickname + school is enough; nothing is sent anywhere.
export default function DemoSignIn() {
  const { localize } = useLanguage();
  const { demoSignIn } = useAuth();
  const [nickname, setNickname] = useState('');
  const [schoolId, setSchoolId] = useState(SCHOOLS[0].id);

  const clean = nickname.trim();
  const valid = clean.length >= 2 && clean.length <= 24;

  function handleSubmit(e) {
    e.preventDefault();
    if (!valid) return;
    demoSignIn({ nickname: clean, schoolId });
  }

  return (
    <div className="cm-page cm-auth">
      <h1 className="page-title">{localize(UI.signInTitle)}</h1>
      <p className="page-description">{localize(UI.signInIntro)}</p>

      <form className="cm-box" onSubmit={handleSubmit}>
        <p className="notice">{localize(UI.demoNotice)}</p>

        <label className="cm-label">
          {localize(UI.nickname)}
          <input
            value={nickname}
            maxLength={24}
            autoComplete="off"
            placeholder="papercrane_pip"
            onChange={(e) => setNickname(e.target.value)}
          />
        </label>
        <p className="cm-muted">{localize(UI.nicknameHint)}</p>

        <label className="cm-label">
          {localize(UI.school)}
          <select value={schoolId} onChange={(e) => setSchoolId(e.target.value)}>
            {SCHOOLS.map((school) => (
              <option key={school.id} value={school.id}>
                {localize(school.name)}
              </option>
            ))}
          </select>
        </label>

        <button className="btn" type="submit" disabled={!valid}>
          {localize(UI.start)}
        </button>
      </form>
    </div>
  );
}
