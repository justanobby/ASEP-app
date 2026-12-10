// Demo content for Community, used when Supabase is not configured
// (or when VITE_DEMO_MODE=true). Everything here is fictional.
// Names are nicknames, never real names.
const b = (en, zh) => ({ en, 'zh-TW': zh });

// clubId -> members. Each row is { nickname, schoolId }.
// These also set the member counts you see in the club list.
export const MOCK_MEMBERS = {
  origami: [
    { nickname: 'papercrane_pip', schoolId: 'riverside' },
    { nickname: 'foldmaster', schoolId: 'riverside' },
    { nickname: 'quiet_crane', schoolId: 'maple' },
    { nickname: 'tangram_kid', schoolId: 'lakeview' },
  ],
  tabletennis: [
    { nickname: 'spin_serve', schoolId: 'riverside' },
    { nickname: 'paddlepop', schoolId: 'riverside' },
    { nickname: 'topspin_tess', schoolId: 'maple' },
    { nickname: 'net_touch', schoolId: 'maple' },
    { nickname: 'looper_lin', schoolId: 'lakeview' },
  ],
  coding: [
    { nickname: 'bug_hunter', schoolId: 'riverside' },
    { nickname: 'scratch_cat', schoolId: 'riverside' },
    { nickname: 'pixel_pat', schoolId: 'maple' },
    { nickname: 'loop_lin', schoolId: 'cedar' },
  ],
  band: [
    { nickname: 'amp_andy', schoolId: 'riverside' },
    { nickname: 'lo_fi_lu', schoolId: 'riverside' },
    { nickname: 'drummer_kai', schoolId: 'lakeview' },
  ],
  reading: [
    { nickname: 'dogear_dana', schoolId: 'riverside' },
    { nickname: 'chapter_chew', schoolId: 'riverside' },
    { nickname: 'night_page', schoolId: 'cedar' },
  ],
  drawing: [
    { nickname: 'softpencil', schoolId: 'maple' },
    { nickname: 'ink_blob', schoolId: 'maple' },
    { nickname: 'shade_step', schoolId: 'harbour' },
  ],
  drama: [
    { nickname: 'backstage_bee', schoolId: 'maple' },
    { nickname: 'cue_card', schoolId: 'maple' },
    { nickname: 'spotlight_sam', schoolId: 'lakeview' },
  ],
  football: [
    { nickname: 'left_foot', schoolId: 'maple' },
    { nickname: 'goalie_gus', schoolId: 'maple' },
    { nickname: 'freekick_fay', schoolId: 'lakeview' },
    { nickname: 'midfield_max', schoolId: 'harbour' },
  ],
  chess: [
    { nickname: 'en_passant', schoolId: 'maple' },
    { nickname: 'quiet_rook', schoolId: 'maple' },
    { nickname: 'open_file', schoolId: 'cedar' },
    { nickname: 'zugzwang_zoe', schoolId: 'riverside' },
  ],
  puzzles: [
    { nickname: 'riddle_rue', schoolId: 'maple' },
    { nickname: 'logic_latch', schoolId: 'cedar' },
  ],
  hiphop: [
    { nickname: 'eight_count', schoolId: 'lakeview' },
    { nickname: 'freeze_frame', schoolId: 'lakeview' },
    { nickname: 'bounce_bo', schoolId: 'harbour' },
  ],
  swimming: [
    { nickname: 'lane_four', schoolId: 'lakeview' },
    { nickname: 'bubble_breath', schoolId: 'lakeview' },
    { nickname: 'flip_turn', schoolId: 'riverside' },
  ],
  astronomy: [
    { nickname: 'moonwatch', schoolId: 'lakeview' },
    { nickname: 'orion_ole', schoolId: 'lakeview' },
    { nickname: 'redshift_ray', schoolId: 'cedar' },
  ],
  manga: [
    { nickname: 'panel_one', schoolId: 'lakeview' },
    { nickname: 'speedline', schoolId: 'harbour' },
    { nickname: 'ink_dot', schoolId: 'maple' },
  ],
  robotics: [
    { nickname: 'servo_sam', schoolId: 'cedar' },
    { nickname: 'gear_girl', schoolId: 'cedar' },
    { nickname: 'solder_sue', schoolId: 'harbour' },
  ],
  gamejam: [
    { nickname: 'tinydev', schoolId: 'cedar' },
    { nickname: 'level_one', schoolId: 'cedar' },
    { nickname: 'crunch_free', schoolId: 'riverside' },
  ],
  garden: [
    { nickname: 'basil_bee', schoolId: 'cedar' },
    { nickname: 'compost_club', schoolId: 'cedar' },
    { nickname: 'leaflet', schoolId: 'lakeview' },
  ],
  skate: [
    { nickname: 'kickflip_kim', schoolId: 'harbour' },
    { nickname: 'waxed_rail', schoolId: 'harbour' },
    { nickname: 'pebble_hop', schoolId: 'maple' },
  ],
  ukulele: [
    { nickname: 'four_strings', schoolId: 'harbour' },
    { nickname: 'strum_along', schoolId: 'harbour' },
    { nickname: 'chord_chai', schoolId: 'lakeview' },
  ],
  zine: [
    { nickname: 'staple_it', schoolId: 'harbour' },
    { nickname: 'photocopy_pia', schoolId: 'harbour' },
  ],
  sketchswap: [
    { nickname: 'mailart_mo', schoolId: 'riverside' },
    { nickname: 'envelope_ed', schoolId: 'maple' },
    { nickname: 'stamp_pad', schoolId: 'cedar' },
    { nickname: 'drawerly', schoolId: 'harbour' },
  ],
  chessladder: [
    { nickname: 'ladder_lu', schoolId: 'riverside' },
    { nickname: 'night_queen', schoolId: 'maple' },
    { nickname: 'slowpawn', schoolId: 'cedar' },
  ],
  musiccollab: [
    { nickname: 'loop_library', schoolId: 'maple' },
    { nickname: 'midi_mia', schoolId: 'lakeview' },
    { nickname: 'sample_sid', schoolId: 'cedar' },
  ],
  weekendmakers: [
    { nickname: 'hotglue_hal', schoolId: 'riverside' },
    { nickname: 'sawdust_sam', schoolId: 'cedar' },
    { nickname: 'wire_strip', schoolId: 'harbour' },
  ],
};

// `minutesAgo` keeps the demo posts "recent" whenever the app is opened.
export const MOCK_POSTS = [
  { clubId: 'origami', schoolId: 'riverside', author: 'papercrane_pip', minutesAgo: 35, likes: 4,
    text: b('Folded my first crane that actually stands up. Took four tries.', '摺出第一隻站得起來的紙鶴，試了四次。') },
  { clubId: 'origami', schoolId: 'maple', author: 'quiet_crane', minutesAgo: 900, likes: 2,
    text: b('Does anyone have a good paper for wet folding? Mine keeps tearing.', '有人知道濕摺用什麼紙比較好嗎？我的紙一直破。') },
  { clubId: 'origami', schoolId: 'lakeview', author: 'tangram_kid', minutesAgo: 1600, likes: 6,
    text: b('The inter-school crane challenge sounds fun. I am in!', '跨校紙鶴挑戰聽起來很好玩，我參加！') },
  { clubId: 'tabletennis', schoolId: 'riverside', author: 'spin_serve', minutesAgo: 20, likes: 3,
    text: b('Practice moved to the small gym today, the big one is being cleaned.', '今天練習改到小體育館，大體育館在清掃。') },
  { clubId: 'tabletennis', schoolId: 'maple', author: 'topspin_tess', minutesAgo: 1500, likes: 5,
    text: b('Friendly match next week. Anyone from Riverside want to play doubles?', '下週友誼賽，河畔有人想打雙打嗎？') },
  { clubId: 'coding', schoolId: 'riverside', author: 'bug_hunter', minutesAgo: 60, likes: 7,
    text: b('I made a tiny game where a fox collects stars. Code is in the club folder.', '我做了一個小遊戲，狐狸收集星星，程式放在社團資料夾。') },
  { clubId: 'coding', schoolId: 'cedar', author: 'loop_lin', minutesAgo: 2200, likes: 1,
    text: b('Stuck on a loop that never ends. Any tips for spotting it?', '卡在一個停不下來的迴圈，有辨認的訣竅嗎？') },
  { clubId: 'band', schoolId: 'riverside', author: 'amp_andy', minutesAgo: 240, likes: 4,
    text: b('We need a bass player for the jam session. No experience needed, really.', '即興合奏缺一位貝斯手，真的不用有經驗。') },
  { clubId: 'band', schoolId: 'lakeview', author: 'drummer_kai', minutesAgo: 3000, likes: 3,
    text: b('Recorded our song on a phone. Sounds rough but you can hear the idea.', '用手機錄了我們的歌，音質普通但聽得出概念。') },
  { clubId: 'reading', schoolId: 'riverside', author: 'dogear_dana', minutesAgo: 90, likes: 2,
    text: b('This month is a mystery novel. No spoilers in the comments, please!', '這個月是推理小說，留言請不要劇透！') },
  { clubId: 'drawing', schoolId: 'maple', author: 'softpencil', minutesAgo: 300, likes: 5,
    text: b('Outdoor sketching on Thursday, bring a pencil and something to sit on.', '週四戶外寫生，帶鉛筆和可以坐的東西。') },
  { clubId: 'drawing', schoolId: 'harbour', author: 'shade_step', minutesAgo: 9000, likes: 8,
    text: b('Practising hands this week. Hands are so hard. Any good reference sites?', '這週練畫手，手真的很難。有推薦的參考網站嗎？') },
  { clubId: 'drama', schoolId: 'maple', author: 'backstage_bee', minutesAgo: 500, likes: 3,
    text: b('Script reading went well. We still need two people for stage crew.', '劇本朗讀很順利，舞台組還缺兩個人。') },
  { clubId: 'football', schoolId: 'maple', author: 'goalie_gus', minutesAgo: 120, likes: 6,
    text: b('Match against Lakeview in nine days. Bring water and shin pads.', '九天後對湖景，記得帶水和護腿。') },
  { clubId: 'chess', schoolId: 'cedar', author: 'open_file', minutesAgo: 45, likes: 4,
    text: b('Solved a three-move puzzle this morning, felt great. Anyone else?', '早上解開了三步殺，超有成就感。還有人解嗎？') },
  { clubId: 'chess', schoolId: 'riverside', author: 'zugzwang_zoe', minutesAgo: 800, likes: 2,
    text: b('Ladder night tomorrow. I am around 1200, looking for a friendly game.', '明天階梯賽之夜，我大約 1200 分，想找友誼對局。') },
  { clubId: 'puzzles', schoolId: 'maple', author: 'riddle_rue', minutesAgo: 70, likes: 3,
    text: b('New riddle on the board: I have keys but no locks. What am I?', '佈告欄有新謎題：我有鑰匙但沒有鎖。我是什麼？') },
  { clubId: 'hiphop', schoolId: 'lakeview', author: 'eight_count', minutesAgo: 380, likes: 9,
    text: b('Learning the new eight-count. Slow it down and it clicks.', '在學新的八拍，放慢速度就會了。') },
  { clubId: 'swimming', schoolId: 'lakeview', author: 'lane_four', minutesAgo: 200, likes: 3,
    text: b('Lane four is the slow lane today, come join if you are learning.', '今天第四水道是慢速道，在學的同學一起來。') },
  { clubId: 'astronomy', schoolId: 'lakeview', author: 'moonwatch', minutesAgo: 25, likes: 11,
    text: b('Clear sky tonight. The moon is amazing through the small telescope.', '今晚天空很乾淨，用小望遠鏡看月亮超美。') },
  { clubId: 'astronomy', schoolId: 'cedar', author: 'redshift_ray', minutesAgo: 4000, likes: 4,
    text: b('Saturn is visible around 8pm if anyone wants to come up to the roof.', '晚上八點左右看得到土星，想看的人可以上頂樓。') },
  { clubId: 'manga', schoolId: 'lakeview', author: 'panel_one', minutesAgo: 150, likes: 6,
    text: b('Drew a four-panel comic about a cat who is scared of printers.', '畫了一篇四格漫畫，關於一隻怕印表機的貓。') },
  { clubId: 'robotics', schoolId: 'cedar', author: 'servo_sam', minutesAgo: 65, likes: 5,
    text: b('Our robot can follow a line now. Next up: turning corners.', '我們的機器人會沿線走了，接著要學轉彎。') },
  { clubId: 'gamejam', schoolId: 'cedar', author: 'tinydev', minutesAgo: 480, likes: 7,
    text: b('Theme for the weekend jam: "too small". Any ideas?', '週末創作營主題是「太小了」，大家有什麼點子？') },
  { clubId: 'garden', schoolId: 'cedar', author: 'basil_bee', minutesAgo: 100, likes: 2,
    text: b('The basil is out of control, please take some home.', '羅勒長得太誇張了，歡迎帶一些回家。') },
  { clubId: 'skate', schoolId: 'harbour', author: 'kickflip_kim', minutesAgo: 55, likes: 4,
    text: b('Landed a kickflip after two weeks of trying. Keep going!', '試了兩週終於成功踢翻，繼續加油！') },
  { clubId: 'ukulele', schoolId: 'harbour', author: 'four_strings', minutesAgo: 700, likes: 3,
    text: b('Four chords are enough for about a hundred songs. Starting there.', '四個和弦就能彈上百首歌，就從那裡開始。') },
  { clubId: 'zine', schoolId: 'harbour', author: 'staple_it', minutesAgo: 260, likes: 5,
    text: b('Issue two is printed. It is 8 pages and mostly drawings of food.', '第二期印好了，共八頁，大部分是食物的畫。') },
  { clubId: 'sketchswap', schoolId: 'maple', author: 'envelope_ed', minutesAgo: 40, likes: 6,
    text: b('Sent my sketch to a Riverside artist today. Excited to get one back.', '今天把速寫寄給河畔的同學，好期待收到回信。') },
  { clubId: 'chessladder', schoolId: 'riverside', author: 'ladder_lu', minutesAgo: 180, likes: 2,
    text: b('Ladder night tonight, three schools playing. Good luck everyone.', '今晚階梯賽之夜，三所學校一起，祝大家好運。') },
  { clubId: 'musiccollab', schoolId: 'lakeview', author: 'midi_mia', minutesAgo: 330, likes: 4,
    text: b('Added a bassline to the track Sid posted. The file is in the shared folder.', '在 Sid 發的曲子上加了貝斯，檔案在共用資料夾。') },
  { clubId: 'weekendmakers', schoolId: 'harbour', author: 'wire_strip', minutesAgo: 420, likes: 3,
    text: b('Made a lamp out of an old jar. Photos coming when I borrow a camera.', '用舊罐子做了一盞燈，借到相機就拍照。') },
];

// Posts older than this many minutes are trimmed from the demo feed.
export const MOCK_LIKE_BASE = 0;

export function mockMembersFor(clubId) {
  return MOCK_MEMBERS[clubId] ?? [];
}
