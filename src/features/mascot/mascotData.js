// All mascot content lives here: looks, scripted replies, safety lists.
// Strings are { en, 'zh-TW' } objects. "{name}" is replaced with the mascot's name when shown.
const b = (en, zh, vi = en) => ({ en, 'zh-TW': zh, vi });

export const MASCOTS = [
  { id: 'fox', emoji: '🦊', hue: 28 },
  { id: 'panda', emoji: '🐼', hue: 200 },
  { id: 'frog', emoji: '🐸', hue: 130 },
  { id: 'owl', emoji: '🦉', hue: 270 },
];

export const DEFAULT_NAME = 'Beyo';
export const NAME_MAX = 16;

export const MOODS = [
  { level: 1, emoji: '😢' },
  { level: 2, emoji: '😕' },
  { level: 3, emoji: '😐' },
  { level: 4, emoji: '🙂' },
  { level: 5, emoji: '😄' },
];

// TODO (teacher): add VERIFIED local helplines here. Never guess numbers.
// Example shape: { name: b('School counsellor', '學校輔導老師'), contact: 'room 204' }
export const HELPLINES = [];

// Very small starter lists. The team and a teacher should extend both (and add Chinese words).
const BLOCKED = ['fuck', 'shit', 'bitch', 'asshole'];
const CRISIS = [
  'kill myself', 'suicide', 'end my life', 'want to die', 'hurt myself', 'self harm', 'self-harm',
  '不想活', '自殺', '想死', '傷害自己', '自殘',
];

export function isBlocked(text) {
  const s = text.toLowerCase();
  return BLOCKED.some((w) => s.includes(w));
}

export const UI = {
  title: b('Your companion', '你的小夥伴'),
  setupTitle: b('Meet your companion', '認識你的小夥伴'),
  pickLook: b('Pick a look', '選一個外型'),
  nameLabel: b('Give it a name', '幫牠取個名字'),
  nameHint: b('Use a nickname, not your real name.', '請用暱稱，不要用真實姓名。'),
  nameBlocked: b("Let's pick a different name.", '換一個名字吧。'),
  save: b('Save', '儲存'),
  saved: b('Saved ✓', '已儲存 ✓'),
  placeholder: b('Say something…', '說點什麼…'),
  send: b('Send', '送出'),
  open: b('Open chat', '開啟聊天'),
  close: b('Close', '關閉'),
  moodLabel: b('How are you feeling?', '你現在心情如何？'),
  disclaimer: b(
    '{name} is a friendly helper, not a therapist. Mood check-ins stay on this device.',
    '{name} 是友善的小幫手，不是心理師。心情紀錄只會留在這台裝置上。'
  ),
  noHelplines: b(
    'Ask a teacher or your school counsellor who you can call or visit.',
    '請詢問老師或學校輔導老師，可以聯絡或找誰幫忙。'
  ),
};

export const CHIPS = [
  { id: 'bored', label: b("I'm bored", '我好無聊') },
  { id: 'hobby', label: b('Find a hobby', '找個興趣') },
  { id: 'people', label: b('Find people', '找同好') },
  { id: 'mood', label: b('Check in', '心情小檢查') },
];

const FINDER = { to: '/hobbies/finder', label: b('Open the hobby finder', '打開興趣探索器') };
const CLUBS = { to: '/community', label: b('Browse clubs', '看看社團') };

// Each reply is a list of messages. Optional: link, moodPicker, showHelplines.
export const REPLIES = {
  greeting: [
    {
      from: 'mascot',
      text: b(
        "Hi! I'm {name}. I can suggest something to do, help you find people, or check in on how you feel. What sounds good?",
        '嗨！我是 {name}。我可以推薦你做點什麼、幫你找同好，或問問你今天心情如何。想從哪裡開始呢？'
      ),
    },
  ],
  bored: [
    {
      from: 'mascot',
      text: b(
        'Bored is a great time to try something new, away from the screen. How about a hobby you have never tried?',
        '無聊正是嘗試新事物的好時機，也可以暫時離開螢幕。要不要試試一個你沒玩過的興趣？'
      ),
      link: FINDER,
    },
  ],
  hobby: [
    {
      from: 'mascot',
      text: b(
        "Let's find one together. Spin the finder and see what lands. No pressure to stick with it!",
        '一起來找吧。轉轉看探索器，看會抽到什麼。不用一定要堅持！'
      ),
      link: FINDER,
    },
  ],
  people: [
    {
      from: 'mascot',
      text: b(
        'Clubs are an easy way to meet people who like the same things. Pick one and say hi.',
        '社團是認識同好最輕鬆的方式。選一個，打聲招呼吧。'
      ),
      link: CLUBS,
    },
  ],
  mood: [
    {
      from: 'mascot',
      text: b(
        'Quick check-in, just for you. Only this device sees it. How are you feeling right now?',
        '來個小檢查，只給你自己。只有這台裝置看得到。你現在心情如何？'
      ),
      moodPicker: true,
    },
  ],
  help: [
    {
      from: 'mascot',
      text: b(
        'I can suggest hobbies, point you to clubs, and check in on your mood. My replies are pre-written, so I work offline and nothing you type leaves your device.',
        '我可以推薦興趣、帶你找社團，也能做心情小檢查。我的回覆都是事先寫好的，所以離線也能用，你輸入的內容不會離開這台裝置。'
      ),
    },
  ],
  thanks: [{ from: 'mascot', text: b('Anytime! 😊', '不客氣！😊') }],
  blocked: [
    {
      from: 'mascot',
      text: b(
        "Let's keep it kind. I'm happy to chat about hobbies or how your day is going.",
        '我們好好說話吧。我很樂意聊聊興趣，或你今天過得如何。'
      ),
    },
  ],
  fallback: [
    {
      from: 'mascot',
      text: b(
        "I only understand a few things so far. Try one of the buttons below!",
        '我目前只聽得懂一些事情。試試下面的按鈕吧！'
      ),
    },
  ],
  crisis: [
    {
      from: 'mascot',
      text: b(
        "I'm really glad you told me. That sounds heavy, and you deserve support from a real person. Please talk to a trusted adult, like a parent, a teacher or a school counsellor, as soon as you can. If you are in danger right now, contact your local emergency services.",
        '很高興你願意說出來。這聽起來很沉重，你值得有真人來陪伴你。請盡快跟信任的大人談談，例如家長、老師或學校輔導老師。如果你現在有危險，請聯絡當地的緊急服務。'
      ),
      showHelplines: true,
    },
  ],
};

export const MOOD_REPLIES = {
  low: [
    {
      from: 'mascot',
      text: b(
        "Thanks for being honest. Hard days happen. If it keeps feeling heavy, talking to a trusted adult or a school counsellor can really help.",
        '謝謝你誠實告訴我。難過的日子難免會有。如果這種感覺持續很沉重，跟信任的大人或學校輔導老師談談會很有幫助。'
      ),
      showHelplines: true,
    },
  ],
  mid: [
    {
      from: 'mascot',
      text: b(
        'Okay is okay. A small offline thing can shift the day. Want an idea?',
        '普通也沒關係。做一件小小的離線小事，可能會讓今天不一樣。要不要一個點子？'
      ),
      link: FINDER,
    },
  ],
  high: [
    {
      from: 'mascot',
      text: b(
        'Love that! Want to use the good mood for something with other people?',
        '太棒了！想把好心情拿來和大家一起做點什麼嗎？'
      ),
      link: CLUBS,
    },
  ],
};

export function moodReplyFor(level) {
  if (level <= 2) return MOOD_REPLIES.low;
  if (level === 3) return MOOD_REPLIES.mid;
  return MOOD_REPLIES.high;
}

// Decide which scripted reply fits what the user typed. Crisis is always checked first.
export function detectIntent(raw) {
  const s = raw.toLowerCase();
  if (CRISIS.some((w) => s.includes(w))) return 'crisis';
  if (isBlocked(s)) return 'blocked';
  if (/bored|boring|nothing to do|無聊|沒事做/.test(s)) return 'bored';
  if (/hobby|hobbies|try something|興趣|嗜好/.test(s)) return 'hobby';
  if (/friend|people|club|lonely|同好|朋友|社團/.test(s)) return 'people';
  if (/mood|feel|check.?in|sad|anxious|stress|心情|難過|焦慮|壓力/.test(s)) return 'mood';
  if (/help|what can you|幫助|你能做什麼/.test(s)) return 'help';
  if (/thank|謝/.test(s)) return 'thanks';
  if (/^(hi|hello|hey)\b|^(嗨|你好|哈囉)/.test(s)) return 'greeting';
  return 'fallback';
}