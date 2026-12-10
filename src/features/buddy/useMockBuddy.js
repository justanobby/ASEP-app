import { useMemo, useState } from 'react';
import { useLocalStorage } from '../../utils/useLocalStorage';
import { useAuth } from '../community/useAuth';
import { MOCK_BUDDIES } from './mockBuddies';

// Same surface as useBuddy(), but with no database: picks are local and the
// "matches" are demo bots.
const PICK_KEY = 'asep.demoBuddy';

const intersects = (a = [], b = []) => a.filter((x) => b.includes(x));

export function useMockBuddy() {
  const { userId, profile } = useAuth();
  const [mine, setMine] = useLocalStorage(PICK_KEY, null);
  const [filters, setFilters] = useState({ needTime: false, needLevel: false });

  const matches = useMemo(() => {
    if (!mine) return [];
    return MOCK_BUDDIES.map((bot) => {
      const m = bot.matches;
      const shared_interests = intersects(mine.interests, m.interests);
      if (shared_interests.length === 0) return null;
      if (filters.needTime && !(mine.times ?? []).some((t) => m.times.includes(t))) return null;
      if (filters.needLevel && mine.level && mine.level !== m.level) return null;
      return {
        buddy_id: bot.id,
        nickname: bot.nickname,
        is_bot: true,
        shared_interests,
        shared_goals: intersects(mine.goals ?? [], m.goals),
        shared_times: intersects(mine.times ?? [], m.times),
        same_level: mine.level && mine.level === m.level ? m.level : null,
        same_style: mine.style && mine.style === m.style ? m.style : null,
      };
    }).filter(Boolean);
  }, [mine, filters]);

  const save = async (interests, goals, extras) => {
    setMine({ interests, goals, level: extras.level, times: extras.times, style: extras.style });
    return true;
  };

  const leave = async () => {
    setMine(null);
    setFilters({ needTime: false, needLevel: false });
    return true;
  };

  return {
    userId,
    profile,
    loading: false,
    failed: false,
    mine,
    matches,
    filters,
    setFilters,
    save,
    leave,
  };
}
