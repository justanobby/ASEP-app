// Bilingual strings used by the demo layer (demo sign-in, mock data labels).
// Same { en, 'zh-TW' } shape as the other feature data files.
const b = (en, zh) => ({ en, 'zh-TW': zh });

export const UI = {
  signInTitle: b('Demo sign-in', '示範登入'),
  signInIntro: b(
    'Community and Buddy are running on sample data, so you can look around without an account.',
    '社群與配對目前使用示範資料，不用帳號就能看看。'
  ),
  demoNotice: b(
    'Demo mode: every club, member, post and match here is made up. There is no password and nothing is saved online.',
    '示範模式：這裡的社團、成員、貼文和配對都是虛構的。不需要密碼，也不會存到線上。'
  ),
  nickname: b('Pick a nickname', '選一個暱稱'),
  nicknameHint: b('A nickname, not your real name (2–24 characters).', '請用暱稱，不要用真實姓名（2–24 個字）。'),
  school: b('Your school', '你的學校'),
  start: b('Enter the demo', '進入示範'),
  switchUser: b('Switch demo user', '切換示範使用者'),
  botTag: b('Bot', '機器人'),
  communityNote: b(
    'Demo data: these clubs, members and posts are made up. You can join clubs and post, and it stays on this device.',
    '示範資料：這些社團、成員和貼文都是虛構的。你可以加入社團和發文，內容只留在這台裝置。'
  ),

  officialTag: b('Official · {school}', '官方 · {school}'),
  openTag: b('All schools', '跨校'),

  botTitle: b('Bots in your matches', '配對中的機器人'),
  botIntro: b(
    'These matching students are demo bots, not real people. They reply with pre-written lines, so never share anything private with them.',
    '這些配對的同學是示範機器人，不是真人。牠們只會用事先寫好的句子回覆，請不要分享任何私人資訊。'
  ),
  botPrivacy: b(
    'In the real app, these would be students from your school and you would only share the topics you tapped.',
    '在正式版本中，這些會是同校的同學，而且你只會分享你點選的主題。'
  ),
  openChat: b('Say hi', '打個招呼'),
  chatWith: b('Chat with {name}', '和 {name} 聊天'),
  closeChat: b('Close chat', '關閉聊天'),
  youLabel: b('You', '你'),
  botTyping: b('typing…', '正在輸入…'),
  chatIntro: b(
    'This is a demo conversation with a bot. Replies are pre-written, so it cannot really understand you.',
    '這是與機器人的示範對話。回覆都是事先寫好的，牠其實無法真正理解你。'
  ),
  send: b('Send', '送出'),
  chatPlaceholder: b('Say something…', '說點什麼…'),
  chatLimit: b('Demo chat is limited to a few lines.', '示範聊天只開放幾句對話。'),
  restart: b('Start over', '重新開始'),
  settingsDemo: b('Demo data', '示範資料'),
  settingsDemoText: b(
    'Community and Buddy are showing made-up demo data. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to use the real database.',
    '社群與配對目前顯示虛構的示範資料。在 .env.local 設定 VITE_SUPABASE_URL 與 VITE_SUPABASE_ANON_KEY 後就會使用真實資料庫。'
  ),
};
