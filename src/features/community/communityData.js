const b = (en, zh) => ({ en, 'zh-TW': zh });

// Fictional schools only.
export const SCHOOLS = [
  { id: 'riverside', name: b('Riverside Middle School', '河畔國中') },
  { id: 'maple', name: b('Maple Grove Middle School', '楓林國中') },
  { id: 'lakeview', name: b('Lakeview Middle School', '湖景國中') },
];

export const GROUPS = [
  { id: 'crafts', emoji: '🎨', hue: 20, name: b('Arts & crafts', '美術與手作') },
  { id: 'dance', emoji: '💃', hue: 320, name: b('Dance & performing', '舞蹈與表演') },
  { id: 'sports', emoji: '⚽', hue: 140, name: b('Sports', '運動') },
  { id: 'music', emoji: '🎵', hue: 260, name: b('Music', '音樂') },
  { id: 'games', emoji: '♟️', hue: 45, name: b('Games', '棋類與桌遊') },
  { id: 'tech', emoji: '💻', hue: 200, name: b('Tech & making', '科技與創作') },
];

// hobbyId links a club to a hobby kit (used later by the finder).
export const CLUBS = [
  { id: 'origami', groupId: 'crafts', emoji: '🦢', hobbyId: 'origami',
    name: b('Origami Club', '摺紙社'),
    description: b('Fold paper into cranes, boxes and more. Beginners welcome.', '把紙摺成紙鶴、盒子和更多東西，歡迎新手。') },
  { id: 'drawing', groupId: 'crafts', emoji: '🖌️',
    name: b('Sketch & Paint', '素描與繪畫社'),
    description: b('Draw, paint and share your work.', '一起畫畫、上色、分享作品。') },
  { id: 'hiphop', groupId: 'dance', emoji: '🎤',
    name: b('Hip-hop Crew', '街舞社'),
    description: b('Learn routines and perform together.', '學習舞蹈編排，一起上台表演。') },
  { id: 'drama', groupId: 'dance', emoji: '🎭',
    name: b('Drama Club', '戲劇社'),
    description: b('Acting, scripts and stage crew.', '表演、劇本和舞台工作人員。') },
  { id: 'tabletennis', groupId: 'sports', emoji: '🏓', hobbyId: 'pingpong',
    name: b('Table Tennis Club', '桌球社'),
    description: b('Practice, doubles and friendly matches.', '練習、雙打和友誼賽。') },
  { id: 'football', groupId: 'sports', emoji: '⚽',
    name: b('Football Club', '足球社'),
    description: b('Drills and matches for all levels.', '各種程度都能參加的練習和比賽。') },
  { id: 'band', groupId: 'music', emoji: '🎸',
    name: b('Band & Guitar', '樂團與吉他社'),
    description: b('Jam, learn songs and form a band.', '一起演奏、學歌、組樂團。') },
  { id: 'chess', groupId: 'games', emoji: '♟️',
    name: b('Chess Club', '西洋棋社'),
    description: b('Puzzles, practice games and tournaments.', '謎題、練習對局和比賽。') },
  { id: 'coding', groupId: 'tech', emoji: '💻', hobbyId: 'coding',
    name: b('Coding Club', '程式社'),
    description: b('Build games and websites together.', '一起做遊戲和網頁。') },
];

// daysAgo is relative to today, so the demo never looks stale.
export const SEED_POSTS = [
  { id: 's1', clubId: 'origami', schoolId: 'riverside', author: 'Calm Heron', daysAgo: 1,
    text: b('Finally folded my first crane! Took me 12 tries 😅', '終於摺出我的第一隻紙鶴了！試了 12 次 😅') },
  { id: 's2', clubId: 'origami', schoolId: 'maple', author: 'Mellow Seal', daysAgo: 3,
    text: b('Does anyone know a good way to get sharp creases?', '有人知道怎麼讓摺痕更俐落嗎？') },
  { id: 's3', clubId: 'tabletennis', schoolId: 'riverside', author: 'Swift Fox', daysAgo: 0,
    text: b('Looking for a doubles partner for Friday practice.', '週五練習想找雙打搭檔。') },
  { id: 's4', clubId: 'tabletennis', schoolId: 'maple', author: 'Lucky Newt', daysAgo: 2,
    text: b('Tip: watch the ball, not the paddle. It helped me a lot.', '小技巧：看球，不要看球拍，對我幫助很大。') },
  { id: 's5', clubId: 'hiphop', schoolId: 'lakeview', author: 'Bright Finch', daysAgo: 1,
    text: b('We learned the first 8 counts today. Slow but fun!', '今天學會了前八拍，雖然慢但很好玩！') },
  { id: 's6', clubId: 'chess', schoolId: 'riverside', author: 'Silver Crane', daysAgo: 0,
    text: b('Puzzle of the day: can you find mate in 2?', '今日謎題：你能找到兩步將死嗎？') },
  { id: 's7', clubId: 'coding', schoolId: 'riverside', author: 'Quick Gecko', daysAgo: 2,
    text: b('My first game: a number-guessing game in Scratch.', '我的第一個遊戲：用 Scratch 做的猜數字遊戲。') },
  { id: 's8', clubId: 'coding', schoolId: 'lakeview', author: 'Misty Owl', daysAgo: 4,
    text: b('Does anyone want to team up on a small web page project?', '有人想一起做一個小網頁專案嗎？') },
  { id: 's9', clubId: 'drawing', schoolId: 'maple', author: 'Gentle Moth', daysAgo: 5,
    text: b('Tried watercolour for the first time. The sky turned out muddy but I like it.', '第一次嘗試水彩，天空畫得有點髒，但我很喜歡。') },
  { id: 's10', clubId: 'football', schoolId: 'lakeview', author: 'Bold Badger', daysAgo: 1,
    text: b('Short passing drills today. Everyone improved!', '今天練短傳，大家都進步了！') },
  { id: 's11', clubId: 'band', schoolId: 'riverside', author: 'Sunny Koala', daysAgo: 3,
    text: b('We need a drummer! Beginners welcome.', '我們需要鼓手！歡迎新手。') },
  { id: 's12', clubId: 'drama', schoolId: 'maple', author: 'Happy Quokka', daysAgo: 2,
    text: b('Who wants to help paint the backdrop for the play?', '誰想來幫忙畫舞台背景？') },
];

// More than one school in schoolIds = inter-school event.
export const SEED_EVENTS = [
  { id: 'e1', clubId: 'tabletennis', schoolIds: ['riverside', 'maple'], inDays: 6,
    title: b('Friendly match: Riverside vs Maple Grove', '友誼賽：河畔 vs 楓林'),
    place: b('Riverside gym', '河畔國中體育館') },
  { id: 'e2', clubId: 'tabletennis', schoolIds: ['riverside'], inDays: 2,
    title: b('Beginner practice', '新手練習'),
    place: b('Riverside gym', '河畔國中體育館') },
  { id: 'e3', clubId: 'origami', schoolIds: ['maple'], inDays: 3,
    title: b('Paper crane workshop', '紙鶴工作坊'),
    place: b('Maple Grove art room', '楓林國中美術教室') },
  { id: 'e4', clubId: 'origami', schoolIds: ['riverside', 'maple', 'lakeview'], inDays: 12,
    title: b('Inter-school crane challenge', '跨校紙鶴挑戰'),
    place: b('Online photo challenge', '線上照片挑戰') },
  { id: 'e5', clubId: 'hiphop', schoolIds: ['lakeview'], inDays: 4,
    title: b('Open rehearsal', '公開排練'),
    place: b('Lakeview hall', '湖景國中禮堂') },
  { id: 'e6', clubId: 'chess', schoolIds: ['riverside', 'lakeview'], inDays: 8,
    title: b('Chess: Riverside vs Lakeview', '西洋棋：河畔 vs 湖景'),
    place: b('Lakeview library', '湖景國中圖書館') },
  { id: 'e7', clubId: 'coding', schoolIds: ['riverside'], inDays: 5,
    title: b('Intro to Scratch afternoon', 'Scratch 入門下午場'),
    place: b('Riverside computer room', '河畔國中電腦教室') },
  { id: 'e8', clubId: 'drama', schoolIds: ['maple'], inDays: 7,
    title: b('Script reading', '劇本朗讀'),
    place: b('Maple Grove hall', '楓林國中禮堂') },
  { id: 'e9', clubId: 'football', schoolIds: ['maple', 'lakeview'], inDays: 9,
    title: b('Friendly match: Maple Grove vs Lakeview', '友誼賽：楓林 vs 湖景'),
    place: b('Maple Grove field', '楓林國中操場') },
  { id: 'e10', clubId: 'drawing', schoolIds: ['lakeview'], inDays: 3,
    title: b('Outdoor sketching walk', '戶外寫生'),
    place: b('Lakeview park', '湖景公園') },
  { id: 'e11', clubId: 'band', schoolIds: ['riverside'], inDays: 10,
    title: b('Jam session', '即興合奏'),
    place: b('Riverside music room', '河畔國中音樂教室') },
];

// Fictional nicknames. Members are generated from a hash so they stay the same between visits.
const NICKNAMES = [
  'Blue Otter', 'Swift Fox', 'Calm Heron', 'Sunny Koala', 'Quick Gecko',
  'Brave Lynx', 'Mellow Seal', 'Bright Finch', 'Gentle Moth', 'Lucky Newt',
  'Silver Crane', 'Happy Quokka', 'Misty Owl', 'Bold Badger',
];

function hash(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 100000;
  return h;
}

export function getSeedMembers(clubId, schoolId) {
  const h = hash(clubId + schoolId);
  const count = 3 + (h % 5); // 3 to 7 members
  return Array.from({ length: count }, (_, i) => NICKNAMES[(h + i * 3) % NICKNAMES.length]);
}

export const getClub = (id) => CLUBS.find((c) => c.id === id);
export const getGroup = (id) => GROUPS.find((g) => g.id === id);
export const getSchool = (id) => SCHOOLS.find((s) => s.id === id);
export const clubsInGroup = (groupId) => CLUBS.filter((c) => c.groupId === groupId);
// Finder categories -> community groups. null = no matching group yet,
// so the finder links to the general Community page instead.
const CATEGORY_TO_GROUP = {
  crafts: 'crafts',
  media: 'tech',
  music: 'music',
  language: null,
  nature: null,
  tech: 'tech',
  games: 'games',
  sports: 'sports',
  food: null,
  culture: null,
};

export function communityUrlForCategory(category) {
  const groupId = CATEGORY_TO_GROUP[category];
  return groupId ? `/community?group=${groupId}` : '/community';
}

// Fictional like counts for seed posts (stable, based on the post id).
export const getBaseLikes = (postId) => hash(postId) % 12;

export const totalSeedMembers = (clubId) =>
  SCHOOLS.reduce((sum, s) => sum + getSeedMembers(clubId, s.id).length, 0);

export const getClubByHobby = (hobbyId) => CLUBS.find((c) => c.hobbyId === hobbyId);