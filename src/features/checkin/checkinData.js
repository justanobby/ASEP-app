// Everything the 8-9-10 check-in shows. Strings are { en, 'zh-TW', vi } objects,
// the same shape the rest of the app uses, so `localize()` works on them.
const b = (en, zh, vi = en) => ({ en, 'zh-TW': zh, vi });

export const STORAGE_KEY = 'asep.checkin';

// One tap answers. `hours` is only used for the little summary in the history list.
export const SLEEP_OPTIONS = [
  { id: '5', label: b('5', '5', '5') },
  { id: '6', label: b('6', '6', '6') },
  { id: '7', label: b('7', '7', '7') },
  { id: '8', label: b('8', '8', '8') },
  { id: '9', label: b('9+', '9+', '9+') },
];

export const YES_NO = [
  { id: 'yes', label: b('Yes', '有', 'Có') },
  { id: 'no', label: b('Not yet', '還沒有', 'Chưa') },
];

// An answer counts as "met" when sleep is 8 or 9+, or the yes/no tap is "yes".
export const MET = {
  sleep: ['8', '9'],
  talk: ['yes'],
  read: ['yes'],
};

// The three habits, in order. `number` is the 8 / 9 / 10 shown in the card.
export const QUESTIONS = [
  {
    id: 'sleep',
    number: 8,
    title: b('How many hours did you sleep?', '你睡了幾個小時？', 'Bạn đã ngủ bao nhiêu giờ?'),
    hint: b('Aim for 8. No wrong answer.', '以 8 小時為目標，沒有標準答案。', 'Hướng tới 8 giờ. Không có câu trả lời sai.'),
    options: SLEEP_OPTIONS,
  },
  {
    id: 'talk',
    number: 9,
    title: b('Did you have a 9-minute talk with someone?', '你有和別人聊 9 分鐘嗎？', 'Bạn đã trò chuyện 9 phút với ai đó chưa?'),
    hint: b('Face to face, phones down.', '面對面，手機放下。', 'Nói chuyện trực tiếp, để điện thoại xuống.'),
    options: YES_NO,
  },
  {
    id: 'read',
    number: 10,
    title: b('Did you read for 10 minutes?', '你有閱讀 10 分鐘嗎？', 'Bạn đã đọc sách 10 phút chưa?'),
    hint: b('Paper or screen, a book you chose.', '紙本或螢幕都可以，選你自己想讀的書。', 'Giấy hay màn hình đều được, một cuốn bạn tự chọn.'),
    options: YES_NO,
  },
];

export const TIPS = {
  general: b(
    'Try one 9-minute talk at lunch, screen down.',
    '午餐時試著聊 9 分鐘，螢幕放下。',
    'Thử trò chuyện 9 phút vào bữa trưa, không dùng màn hình.'
  ),
  sleep: b(
    'Try lights out 30 minutes earlier tonight.',
    '今晚試試提早 30 分鐘關燈。',
    'Thử tắt đèn sớm hơn 30 phút tối nay.'
  ),
  talk: b(
    'Try one 9-minute talk at lunch, screen down.',
    '午餐時試著聊 9 分鐘，螢幕放下。',
    'Thử trò chuyện 9 phút vào bữa trưa, không dùng màn hình.'
  ),
  read: b(
    'Leave a book where you can see it, and read 10 minutes before bed.',
    '把書放在看得見的地方，睡前讀 10 分鐘。',
    'Để một cuốn sách ở nơi dễ thấy và đọc 10 phút trước khi ngủ.'
  ),
  allMet: b(
    'You hit 8-9-10. Do it again tomorrow, and invite a friend.',
    '你達成了 8-9-10。明天再做一次，也邀請朋友一起。',
    'Bạn đã đạt 8-9-10. Làm lại vào ngày mai nhé, và rủ thêm một người bạn.'
  ),
};

export const UI = {
  save: b("Save today's check-in", '儲存今天的紀錄', 'Lưu điểm danh hôm nay'),
  update: b("Update today's check-in", '更新今天的紀錄', 'Cập nhật điểm danh hôm nay'),
  saved: b('Saved today ✓', '今天已儲存 ✓', 'Đã lưu hôm nay ✓'),
  savedNote: b('Saved on this device. You can change it any time today.', '已存在這台裝置，今天隨時都能修改。', 'Đã lưu trên thiết bị này. Bạn có thể thay đổi bất cứ lúc nào trong hôm nay.'),
  incomplete: b('Answer all three to save. Nothing here is graded.', '三項都回答後就能儲存，這裡不打分數。', 'Trả lời cả ba câu để lưu. Không có gì ở đây bị chấm điểm.'),
  tipTitle: b('Tip for tomorrow', '給明天的建議', 'Gợi ý cho ngày mai'),
  footer1: b('Voluntary · No score · No leaderboard', '自由參加 · 不打分數 · 沒有排行榜', 'Tự nguyện · Không chấm điểm · Không có bảng xếp hạng'),
  footer2: b('Never shown to other students.', '絕對不會顯示給其他同學。', 'Không bao giờ hiển thị cho học sinh khác.'),
  historyTitle: b('Your recent check-ins', '你最近的紀錄', 'Các lần điểm danh gần đây'),
  historyNote: b('Kept on this device only. Nothing is sent anywhere.', '只保存在這台裝置，不會傳送到任何地方。', 'Chỉ lưu trên thiết bị này. Không gửi đi đâu cả.'),
  historyEmpty: b('Your saved check-ins will show up here.', '儲存後的紀錄會顯示在這裡。', 'Các lần điểm danh đã lưu sẽ hiện ở đây.'),
  clear: b('Clear history', '清除紀錄', 'Xóa lịch sử'),
  clearConfirm: b('Delete all your saved check-ins from this device?', '要從這台裝置刪除所有已儲存的紀錄嗎？', 'Xóa tất cả các lần điểm danh đã lưu khỏi thiết bị này?'),
  hoursShort: b('h', '小時', 'giờ'),
  talkShort: b('talk', '交談', 'trò chuyện'),
  readShort: b('read', '閱讀', 'đọc'),
  sleepAnswer: b('{hours} hours of sleep', '{hours} 小時睡眠', '{hours} giờ ngủ'),
  yesAnswer: b('Yes', '有', 'Có'),
  noAnswer: b('Not yet', '還沒有', 'Chưa'),
};

// "2026-12-09" in the device's own time zone, so a check-in never lands on the wrong day.
export function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// "Mon 8 Dec" in English, "12月8日 週一" style in Traditional Chinese.
export function formatDate(key, language) {
  const locale = language === 'zh-TW' ? 'zh-TW' : language === 'vi' ? 'vi-VN' : 'en-GB';
  return parseDateKey(key).toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function isMet(id, value) {
  return MET[id]?.includes(value) ?? false;
}

// The first habit still open today decides the tip. Nothing answered -> a general nudge.
export function pickTip(answers) {
  if (!answers.sleep && !answers.talk && !answers.read) return TIPS.general;
  if (!isMet('sleep', answers.sleep)) return TIPS.sleep;
  if (!isMet('talk', answers.talk)) return TIPS.talk;
  if (!isMet('read', answers.read)) return TIPS.read;
  return TIPS.allMet;
}
