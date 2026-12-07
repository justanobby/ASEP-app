import { useLanguage } from '../../i18n/useLanguage';
import { SCHOOLS, getSchool, getSeedMembers } from './communityData';

export default function MembersTab({ club, scope, community }) {
  const { t, localize } = useLanguage();
  const { schoolId, nickname, joined } = community;
  const isJoined = joined.includes(club.id);

  const visibleSchools = scope === 'mine'
    ? [getSchool(schoolId)].filter(Boolean)
    : SCHOOLS;

  return (
    <div>
      {visibleSchools.map((school) => {
        const members = getSeedMembers(club.id, school.id);
        const showYou = isJoined && nickname && school.id === schoolId;
        return (
          <section key={school.id} className="cm-box">
            <h3>{localize(school.name)}</h3>
            <div>
              {showYou && <span className="cm-chip cm-chip-you">{nickname} ({t('community.you')})</span>}
              {members.map((name) => (
                <span key={name} className="cm-chip">{name}</span>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}