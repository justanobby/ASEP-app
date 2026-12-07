import { SEED_POSTS, getClub } from './communityData';

const DAY_MS = 24 * 60 * 60 * 1000;

// Filters: clubId (one club), groupId (all clubs in a group), scope ('mine' | 'all').
export function getPosts(community, { clubId = null, groupId = null, scope }) {
  const { schoolId, userPosts } = community;

  const mine = userPosts.map((p) => ({
    ...p,
    days: Math.floor((Date.now() - p.createdAt) / DAY_MS),
    isMine: true,
  }));
  const seeds = SEED_POSTS.map((p) => ({ ...p, days: p.daysAgo, isMine: false }));

  return [...mine, ...seeds]
    .filter((p) => !clubId || p.clubId === clubId)
    .filter((p) => !groupId || getClub(p.clubId)?.groupId === groupId)
    .filter((p) => scope === 'all' || p.schoolId === schoolId)
    .sort((a, b) => a.days - b.days); // newest first, no popularity ranking
}