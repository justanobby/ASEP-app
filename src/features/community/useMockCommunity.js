import { useCallback, useMemo } from 'react';
import { useLocalStorage } from '../../utils/useLocalStorage';
import { useAuth } from './useAuth';
import { MOCK_MEMBERS, MOCK_POSTS } from './mockData';

// Same surface as useCommunityData(), but backed by fake data in localStorage.
// Joining, posting, liking and reporting all work, and stay on this device.
export const MAX_POST_LENGTH = 280;

const STORE_KEY = 'asep.demoCommunity';
const EMPTY = { joined: [], posts: [], likes: {}, likedBy: [], hidden: [] };

const ago = (minutes) => new Date(Date.now() - minutes * 60 * 1000).toISOString();

// The demo members are stable: same nicknames in every club, keyed by nickname.
const DEMO_MEMBERS = Object.entries(MOCK_MEMBERS).flatMap(([clubId, list]) =>
  list.map((member) => ({ clubId, nickname: member.nickname, schoolId: member.schoolId }))
);

const DEMO_POSTS = MOCK_POSTS.map((post, index) => ({
  id: `mock-${index + 1}`,
  clubId: post.clubId,
  schoolId: post.schoolId,
  authorId: `mock-${post.author}`,
  author: post.author,
  text: post.text,
  createdAt: ago(post.minutesAgo),
  baseLikes: post.likes,
}));

export function useMockCommunity() {
  const { profile } = useAuth();
  const [store, setStore] = useLocalStorage(STORE_KEY, EMPTY);

  const userId = profile ? 'demo-you' : '';
  const schoolId = profile?.school_id ?? '';

  const memberships = useMemo(() => {
    const mine = store.joined.map((clubId) => ({
      clubId,
      userId: 'demo-you',
      nickname: profile?.nickname ?? '',
      schoolId,
    }));
    const demo = DEMO_MEMBERS.map((m) => ({
      clubId: m.clubId,
      userId: `mock-${m.nickname}`,
      nickname: m.nickname,
      schoolId: m.schoolId,
    }));
    return [...mine, ...demo];
  }, [store.joined, profile, schoolId]);

  const posts = useMemo(() => {
    const decorate = (post, isMine) => ({
      ...post,
      likeCount: Math.max(0, (post.baseLikes ?? 0) + (store.likes[post.id] ?? 0)),
      likedByMe: store.likedBy.includes(post.id),
      isMine,
    });
    return [
      ...store.posts.map((post) => decorate(post, true)),
      ...DEMO_POSTS.map((post) => decorate(post, false)),
    ];
  }, [store.posts, store.likes, store.likedBy]);

  const toggleJoin = useCallback(
    (clubId) =>
      setStore((prev) => ({
        ...prev,
        joined: prev.joined.includes(clubId)
          ? prev.joined.filter((id) => id !== clubId)
          : [...prev.joined, clubId],
      })),
    [setStore]
  );

  const addPost = useCallback(
    (clubId, text) => {
      const clean = text.trim().slice(0, MAX_POST_LENGTH);
      if (!clean || !profile) return;
      setStore((prev) => ({
        ...prev,
        posts: [
          {
            id: `me-${Date.now()}`,
            clubId,
            schoolId,
            authorId: 'demo-you',
            author: profile.nickname,
            text: { en: clean, 'zh-TW': clean },
            createdAt: new Date().toISOString(),
          },
          ...prev.posts,
        ],
      }));
    },
    [setStore, profile, schoolId]
  );

  const deletePost = useCallback(
    (postId) =>
      setStore((prev) => ({ ...prev, posts: prev.posts.filter((p) => p.id !== postId) })),
    [setStore]
  );

  const reportPost = useCallback(
    (postId) => setStore((prev) => ({ ...prev, hidden: [...prev.hidden, postId] })),
    [setStore]
  );

  const toggleLike = useCallback(
    (postId) =>
      setStore((prev) => {
        const liked = prev.likedBy.includes(postId);
        return {
          ...prev,
          likedBy: liked ? prev.likedBy.filter((id) => id !== postId) : [...prev.likedBy, postId],
          likes: {
            ...prev.likes,
            [postId]: Math.max(0, (prev.likes[postId] ?? 0) + (liked ? -1 : 1)),
          },
        };
      }),
    [setStore]
  );

  return {
    status: 'ready',
    actionError: false,
    retry: () => {},
    userId,
    schoolId,
    nickname: profile?.nickname ?? '',
    posts,
    memberships,
    joined: store.joined,
    reported: store.hidden,
    toggleJoin,
    addPost,
    deletePost,
    reportPost,
    toggleLike,
  };
}
