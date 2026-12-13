// Everything Buddy shows. Ids must match the allowed lists inside save_buddy_profile() in the SQL.
const b = (en, zh) => ({ en, 'zh-TW': zh });

export const MAX_INTERESTS = 5;
export const MAX_GOALS = 3;
export const MAX_TIMES = 3;
export const MAX_MESSAGE_LENGTH = 500;

export const INTERESTS = [
  { id: 'crafts', emoji: '✂️', label: b('Arts & crafts', '手作藝術') },
  { id: 'media', emoji: '🎬', label: b('Film & photo', '影像創作') },
  { id: 'music', emoji: '🎵', label: b('Music', '音樂') },
  { id: 'language', emoji: '🗣️', label: b('Languages', '語言') },
  { id: 'nature', emoji: '🌿', label: b('Nature', '大自然') },
  { id: 'tech', emoji: '💻', label: b('Tech & coding', '科技程式') },
  { id: 'games', emoji: '🎲', label: b('Games', '遊戲') },
  { id: 'sports', emoji: '⚽', label: b('Sports', '運動') },
  { id: 'food', emoji: '🍜', label: b('Food', '美食') },
  { id: 'culture', emoji: '🏛️', label: b('Culture', '文化') },
];

export const GOALS = [
  { id: 'friends', emoji: '🤝', label: b('Make friends', '交朋友') },
  { id: 'skill', emoji: '📚', label: b('Learn a skill', '學一項技能') },
  { id: 'less_screen', emoji: '📵', label: b('Use my phone less', '少滑手機') },
  { id: 'active', emoji: '🏃', label: b('Move more', '多動一動') },
  { id: 'creative', emoji: '🎨', label: b('Be creative', '發揮創意') },
  { id: 'team', emoji: '👥', label: b('Join a team', '加入團隊') },
];

export const LEVELS = [
  { id: 'beginner', emoji: '🌱', label: b('Just starting', '剛開始') },
  { id: 'some', emoji: '🌿', label: b('Some experience', '有一點經驗') },
  { id: 'experienced', emoji: '🌳', label: b('Experienced', '很有經驗') },
];

export const TIMES = [
  { id: 'lunch', emoji: '🍱', label: b('Lunch break', '午休') },
  { id: 'after_school', emoji: '🏫', label: b('After school', '放學後') },
  { id: 'weekends', emoji: '🌤️', label: b('Weekends', '週末') },
];

export const STYLES = [
  { id: 'one_on_one', emoji: '👤', label: b('One-on-one', '一對一') },
  { id: 'small_group', emoji: '👥', label: b('Small group', '小組') },
];

export const UI = {
  intro: b(
    'Find people at your school who like the same things. You only share the topics you tap, never anything you type.',
    '找找學校裡和你有相同興趣的人。你只會分享你點選的主題，不會分享任何自己輸入的內容。'
  ),
  setupTitle: b('What are you into?', '你喜歡什麼？'),
  pickInterests: b('Pick 1 to 5 interests', '選 1 到 5 個興趣'),
  pickGoals: b('What do you want from it? (up to 3, optional)', '你想從中得到什麼？（最多 3 個，可不選）'),
  pickLevel: b('Your level (optional)', '你的程度（可不選）'),
  pickTimes: b('When are you free? (up to 3, optional)', '你什麼時候有空？（最多 3 個，可不選）'),
  pickStyle: b('How do you like to hang out? (optional)', '你喜歡怎麼相處？（可不選）'),
  saveFind: b('Save and find matches', '儲存並尋找同好'),
  saving: b('Saving…', '儲存中…'),
  cancel: b('Cancel', '取消'),
  edit: b('Edit my picks', '修改我的選擇'),
  yourPicks: b('Your picks', '你的選擇'),
  matches: b('Your matches', '你的配對'),
  filtersTitle: b('Narrow your matches', '縮小配對範圍'),
  needTime: b('Only people free at the same time', '只看同一時段有空的人'),
  needLevel: b('Only people at my level', '只看和我程度相同的人'),
  filterNeedsPick: b(
    'Pick your free times or level above (Edit my picks) to use these filters.',
    '先在「修改我的選擇」設定有空時段或程度，才能使用這些篩選。'
  ),
  noMatches: b(
    'No matches yet. More people from your school may join soon. Adding another interest, or turning off a filter, can help.',
    '還沒有配對。學校裡可能很快有更多人加入，多選一個興趣或關閉篩選也會有幫助。'
  ),
  bothLike: b('You both like', '你們都喜歡'),
  bothWant: b('You both want to', '你們都想'),
  bothFree: b("You're both free", '你們都有空'),
  bothLevel: b("You're both", '你們都是'),
  bothStyle: b('You both prefer', '你們都偏好'),
  privacy: b(
    'Only students from your school can see you. They see your nickname and only the topics you have in common, never your full list. You can leave any time.',
    '只有同校同學看得到你。他們只會看到你的暱稱和你們共同的主題，不會看到你的完整選擇。你可以隨時退出。'
  ),
  leave: b('Leave matching', '退出配對'),
  leaveConfirm: b(
    'Remove your picks? Nobody will see you in matches until you set them again.',
    '要刪除你的選擇嗎？重新設定之前，其他人不會在配對中看到你。'
  ),
  error: b('Something went wrong. Please try again.', '發生錯誤，請再試一次。'),
  loadError: b('Could not load Buddy. Please try again later.', '無法載入夥伴配對，請稍後再試。'),
  separator: b(', ', '、'),
};