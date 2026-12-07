import { useLocalStorage } from '../../utils/useLocalStorage';

export const MAX_POST_LENGTH = 280;

export function useCommunityState() {
  const [schoolId, setSchoolId] = useLocalStorage('beyonda.schoolId', '');
  const [nickname, setNickname] = useLocalStorage('beyonda.nickname', '');
  const [joined, setJoined] = useLocalStorage('beyonda.joinedClubs', []);
  const [userPosts, setUserPosts] = useLocalStorage('beyonda.userPosts', []);
  const [reported, setReported] = useLocalStorage('beyonda.reportedPosts', []);
  const [liked, setLiked] = useLocalStorage('beyonda.likedPosts', []);

  const toggleJoin = (clubId) =>
    setJoined((prev) =>
      prev.includes(clubId) ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );

  const addPost = (clubId, text) => {
    const clean = text.trim().slice(0, MAX_POST_LENGTH);
    if (!clean) return;
    setUserPosts((prev) => [
      { id: `u-${Date.now()}`, clubId, schoolId, author: nickname, text: clean, createdAt: Date.now() },
      ...prev,
    ]);
  };

  const deletePost = (postId) =>
    setUserPosts((prev) => prev.filter((p) => p.id !== postId));

  const reportPost = (postId) =>
    setReported((prev) => (prev.includes(postId) ? prev : [...prev, postId]));

  const toggleLike = (postId) =>
    setLiked((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );

  return {
    schoolId, setSchoolId, nickname, setNickname,
    joined, userPosts, reported, liked,
    toggleJoin, addPost, deletePost, reportPost, toggleLike,
  };
}