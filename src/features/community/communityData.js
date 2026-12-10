const b = (en, zh) => ({ en, 'zh-TW': zh });

// Fictional schools only. The ids of the first three must match the `schools`
// table in Supabase; the last two exist only for the demo data below.
// `hue` is the school's colour, used by its official clubs (see clubHue()).
export const SCHOOLS = [
  // `short` is for tight spaces like the club list.
  { id: 'riverside', hue: 214, name: b('Riverside Middle School', '河畔國中'), short: b('Riverside', '河畔') }, // blue
  { id: 'maple', hue: 20, name: b('Maple Grove Middle School', '楓林國中'), short: b('Maple Grove', '楓林') }, // orange
  { id: 'lakeview', hue: 172, name: b('Lakeview Middle School', '湖景國中'), short: b('Lakeview', '湖景') }, // teal
  { id: 'cedar', hue: 268, name: b('Cedar Hill Middle School', '杉丘國中'), short: b('Cedar Hill', '杉丘') }, // purple
  { id: 'harbour', hue: 330, name: b('Harbour Bay Middle School', '港灣國中'), short: b('Harbour Bay', '港灣') }, // pink
];

export const GROUPS = [
  { id: 'crafts', emoji: '🎨', hue: 20, name: b('Arts & crafts', '美術與手作') },
  { id: 'dance', emoji: '💃', hue: 320, name: b('Dance & performing', '舞蹈與表演') },
  { id: 'sports', emoji: '⚽', hue: 140, name: b('Sports', '運動') },
  { id: 'music', emoji: '🎵', hue: 260, name: b('Music', '音樂') },
  { id: 'games', emoji: '♟️', hue: 45, name: b('Games', '棋類與桌遊') },
  { id: 'tech', emoji: '💻', hue: 200, name: b('Tech & making', '科技與創作') },
];

// A club is either run by one school (schoolId set -> school colour + school
// tag) or open to everyone (no schoolId -> grey, "all schools" tag).
// hobbyId links a club to a hobby kit.
export const CLUBS = [
  // ----- Official school clubs -----
  { id: 'origami', groupId: 'crafts', emoji: '🦢', hobbyId: 'origami', schoolId: 'riverside',
    name: b('Origami Club', '摺紙社'),
    description: b('Fold paper into cranes, boxes and more. Beginners welcome.', '把紙摺成紙鶴、盒子和更多東西，歡迎新手。') },
  { id: 'tabletennis', groupId: 'sports', emoji: '🏓', hobbyId: 'pingpong', schoolId: 'riverside',
    name: b('Table Tennis Club', '桌球社'),
    description: b('Practice, doubles and friendly matches.', '練習、雙打和友誼賽。') },
  { id: 'coding', groupId: 'tech', emoji: '💻', hobbyId: 'coding', schoolId: 'riverside',
    name: b('Coding Club', '程式社'),
    description: b('Build games and websites together.', '一起做遊戲和網頁。') },
  { id: 'band', groupId: 'music', emoji: '🎸', schoolId: 'riverside',
    name: b('Band & Guitar', '樂團與吉他社'),
    description: b('Jam, learn songs and form a band.', '一起演奏、學歌、組樂團。') },
  { id: 'reading', groupId: 'crafts', emoji: '📚', schoolId: 'riverside',
    name: b('Reading Circle', '閱讀小圈圈'),
    description: b('One book a month, then talk about it over lunch.', '每月一本書，午餐時一起聊聊。') },

  { id: 'drawing', groupId: 'crafts', emoji: '🖌️', schoolId: 'maple',
    name: b('Sketch & Paint', '素描與繪畫社'),
    description: b('Draw, paint and share your work.', '一起畫畫、上色、分享作品。') },
  { id: 'drama', groupId: 'dance', emoji: '🎭', schoolId: 'maple',
    name: b('Drama Club', '戲劇社'),
    description: b('Acting, scripts and stage crew.', '表演、劇本和舞台工作人員。') },
  { id: 'football', groupId: 'sports', emoji: '⚽', schoolId: 'maple',
    name: b('Football Club', '足球社'),
    description: b('Drills and matches for all levels.', '各種程度都能參加的練習和比賽。') },
  { id: 'chess', groupId: 'games', emoji: '♟️', schoolId: 'maple',
    name: b('Chess Club', '西洋棋社'),
    description: b('Puzzles, practice games and tournaments.', '謎題、練習對局和比賽。') },
  { id: 'puzzles', groupId: 'games', emoji: '🧩', schoolId: 'maple',
    name: b('Puzzle & Logic', '益智解謎社'),
    description: b('Riddles, logic puzzles and escape-room challenges.', '謎語、邏輯題和密室逃脫挑戰。') },

  { id: 'hiphop', groupId: 'dance', emoji: '🎤', schoolId: 'lakeview',
    name: b('Hip-hop Crew', '街舞社'),
    description: b('Learn routines and perform together.', '學習舞蹈編排，一起上台表演。') },
  { id: 'swimming', groupId: 'sports', emoji: '🏊', schoolId: 'lakeview',
    name: b('Swim Team', '游泳隊'),
    description: b('Lane practice twice a week, all speeds welcome.', '每週兩次水道練習，各種速度都歡迎。') },
  { id: 'astronomy', groupId: 'tech', emoji: '🔭', schoolId: 'lakeview',
    name: b('Astronomy Club', '天文社'),
    description: b('Telescope nights and star maps.', '夜間觀測和星圖。') },
  { id: 'manga', groupId: 'crafts', emoji: '🖊️', schoolId: 'lakeview',
    name: b('Manga Drawing', '漫畫社'),
    description: b('Panels, characters and short comics.', '分鏡、角色和短篇漫畫。') },

  { id: 'robotics', groupId: 'tech', emoji: '🤖', schoolId: 'cedar',
    name: b('Robotics Lab', '機器人實驗室'),
    description: b('Build small robots and race them.', '組裝小型機器人，來場競速。') },
  { id: 'gamejam', groupId: 'games', emoji: '🎮', schoolId: 'cedar',
    name: b('Indie Game Jam', '獨立遊戲社'),
    description: b('Make a tiny game in a weekend.', '用一個週末做出一款小遊戲。') },
  { id: 'garden', groupId: 'crafts', emoji: '🌱', schoolId: 'cedar',
    name: b('Garden Crew', '園藝小隊'),
    description: b('Look after the school garden and grow herbs.', '照顧校園菜園，種香草。') },

  { id: 'skate', groupId: 'sports', emoji: '🛹', schoolId: 'harbour',
    name: b('Surf & Skate', '衝浪滑板社'),
    description: b('Skate practice after school, beach trips in spring.', '放學後滑板練習，春天去海邊。') },
  { id: 'ukulele', groupId: 'music', emoji: '🎶', schoolId: 'harbour',
    name: b('Ukulele Club', '烏克麗麗社'),
    description: b('Four strings, easy songs, sing-alongs.', '四條弦、簡單的歌，一起唱。') },
  { id: 'zine', groupId: 'crafts', emoji: '📰', schoolId: 'harbour',
    name: b('Comic Zine', '漫畫小誌'),
    description: b('Cut, paste and print a tiny magazine.', '剪貼、排版，印出一本小雜誌。') },

  // ----- Open clubs: no single school, anyone can join -----
  { id: 'sketchswap', groupId: 'crafts', emoji: '✏️',
    name: b('Sketch Swap (all schools)', '交換速寫（跨校）'),
    description: b('Draw something, post it, get one back from another school.', '畫一張貼上來，換另一所學校的作品回去。') },
  { id: 'chessladder', groupId: 'games', emoji: '🏆',
    name: b('City Chess Ladder (all schools)', '城市西洋棋階梯賽（跨校）'),
    description: b('Friendly online ladder between schools.', '跨校的友誼線上排名賽。') },
  { id: 'musiccollab', groupId: 'music', emoji: '🎧',
    name: b('Music Collab (all schools)', '音樂共創（跨校）'),
    description: b('Share a track, add a part, pass it on.', '分享一段音樂，加一個部分，再傳下去。') },
  { id: 'weekendmakers', groupId: 'tech', emoji: '🛠️',
    name: b('Weekend Makers (all schools)', '週末動手做（跨校）'),
    description: b('Show what you built at home, ask for help.', '分享你在家做的東西，也能求助。') },
];

// Events are still fictional demo content (not in the database).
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
  { id: 'e12', clubId: 'robotics', schoolIds: ['cedar'], inDays: 4,
    title: b('Robot race day', '機器人競速日'),
    place: b('Cedar Hill workshop', '杉丘國中工作坊') },
  { id: 'e13', clubId: 'skate', schoolIds: ['harbour'], inDays: 5,
    title: b('After-school skate session', '放學滑板時光'),
    place: b('Harbour Bay skate park', '港灣國中滑板場') },
  { id: 'e14', clubId: 'sketchswap', schoolIds: ['riverside', 'maple', 'lakeview', 'cedar', 'harbour'], inDays: 6,
    title: b('Sketch swap round 3', '第三輪速寫交換'),
    place: b('Online', '線上') },
  { id: 'e15', clubId: 'chessladder', schoolIds: ['riverside', 'maple', 'cedar'], inDays: 2,
    title: b('Ladder night', '階梯賽之夜'),
    place: b('Online', '線上') },
];

export const getClub = (id) => CLUBS.find((c) => c.id === id);
export const getGroup = (id) => GROUPS.find((g) => g.id === id);
export const getSchool = (id) => SCHOOLS.find((s) => s.id === id);
export const getClubByHobby = (hobbyId) => CLUBS.find((c) => c.hobbyId === hobbyId);

// A club run by one school, or null for an open club.
export const getClubSchool = (club) => (club?.schoolId ? getSchool(club.schoolId) : null);

// Official clubs take their school's colour; open clubs stay neutral (grey).
export const clubHue = (club) => {
  const school = getClubSchool(club);
  if (school) return school.hue;
  return getGroup(club?.groupId)?.hue ?? 220;
};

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
