import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { getClub, getGroup, totalSeedMembers } from './communityData';
import { useCommunityState } from './useCommunityState';
import PostsTab from './PostsTab';
import EventsTab from './EventsTab';
import MembersTab from './MembersTab';
import ScopeToggle from './ScopeToggle';

const TABS = ['posts', 'events', 'members'];
const RULES = ['rule1', 'rule2', 'rule3', 'rule4'];

export default function ClubPage() {
  const { t, localize } = useLanguage();
  const { clubId } = useParams();
  const community = useCommunityState();
  const [tab, setTab] = useState('posts');
  const [scopeChoice, setScopeChoice] = useState(community.schoolId ? 'mine' : 'all');

  // All hooks are above this line, so returning early is safe.
  const club = getClub(clubId);
  if (!club) {
    return (
      <div className="cm-page">
        <p>{t('community.notFound')}</p>
        <Link to="/community">{t('community.back')}</Link>
      </div>
    );
  }

  const group = getGroup(club.groupId);
  const isJoined = community.joined.includes(club.id);
  const profileReady = Boolean(community.schoolId && community.nickname);
  const scope = community.schoolId ? scopeChoice : 'all';
  const members = totalSeedMembers(club.id) + (isJoined ? 1 : 0);

  const tabContent = {
    posts: <PostsTab club={club} scope={scope} community={community} />,
    events: <EventsTab club={club} scope={scope} community={community} />,
    members: <MembersTab club={club} scope={scope} community={community} />,
  };

  return (
    <div className="cm-page" style={{ '--hue': group.hue }}>
      <Link to="/community" className="back-link">{t('community.back')}</Link>

      <div className="cm-banner" />
      <div className="cm-club-head">
        <div className="cm-avatar">{club.emoji}</div>
        <div className="cm-club-titles">
          <h1 className="page-title">{localize(club.name)}</h1>
          <span className="cm-muted">{group.emoji} {localize(group.name)}</span>
        </div>
        {profileReady && (
          <button className="btn" onClick={() => community.toggleJoin(club.id)}>
            {isJoined ? t('community.leave') : t('community.join')}
          </button>
        )}
      </div>

      {!profileReady && (
        <p className="cm-muted">
          {t('community.needSetup')} <Link to="/community">{t('community.goSetup')}</Link>
        </p>
      )}

      <div className="cm-tabs">
        {TABS.map((id) => (
          <button
            key={id}
            className={tab === id ? 'cm-tab active' : 'cm-tab'}
            onClick={() => setTab(id)}
          >
            {t(`community.tab_${id}`)}
          </button>
        ))}
      </div>

      <div className="cm-layout">
        <main className="cm-main">
          <ScopeToggle scope={scope} onChange={setScopeChoice} hasSchool={Boolean(community.schoolId)} />
          {tabContent[tab]}
        </main>

        <aside className="cm-side">
          <section className="cm-card">
            <h2 className="cm-section-title">{t('community.about')}</h2>
            <p>{localize(club.description)}</p>
            <p className="cm-muted">👥 {t('community.members', { n: members })}</p>
          </section>
          <section className="cm-card">
            <h2 className="cm-section-title">{t('community.rulesTitle')}</h2>
            <ol className="cm-rules">
              {RULES.map((r) => <li key={r}>{t(`community.${r}`)}</li>)}
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}