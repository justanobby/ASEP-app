// Everything Buddy shows. Ids must match the allowed lists inside save_buddy_profile() in the SQL.
const b = (en, zh, vi = en) => ({ en, 'zh-TW': zh, vi });

export const MAX_INTERESTS = 5;
export const MAX_GOALS = 3;
export const MAX_TIMES = 3;
export const MAX_MESSAGE_LENGTH = 500;

export const INTERESTS = [
  { id: 'crafts', emoji: '✂️', label: b('Arts & crafts', '手作藝術', 'Thủ công & nghệ thuật') },
  { id: 'media', emoji: '🎬', label: b('Film & photo', '影像創作', 'Phim & ảnh') },
  { id: 'music', emoji: '🎵', label: b('Music', '音樂', 'Âm nhạc') },
  { id: 'language', emoji: '🗣️', label: b('Languages', '語言', 'Ngôn ngữ') },
  { id: 'nature', emoji: '🌿', label: b('Nature', '大自然', 'Thiên nhiên') },
  { id: 'tech', emoji: '💻', label: b('Tech & coding', '科技程式', 'Công nghệ & lập trình') },
  { id: 'games', emoji: '🎲', label: b('Games', '遊戲', 'Trò chơi') },
  { id: 'sports', emoji: '⚽', label: b('Sports', '運動', 'Thể thao') },
  { id: 'food', emoji: '🍜', label: b('Food', '美食', 'Ẩm thực') },
  { id: 'culture', emoji: '🏛️', label: b('Culture', '文化', 'Văn hóa') },
];

export const GOALS = [
  { id: 'friends', emoji: '🤝', label: b('Make friends', '交朋友', 'Kết bạn') },
  { id: 'skill', emoji: '📚', label: b('Learn a skill', '學一項技能', 'Học một kỹ năng') },
  { id: 'less_screen', emoji: '📵', label: b('Use my phone less', '少滑手機', 'Dùng điện thoại ít hơn') },
  { id: 'active', emoji: '🏃', label: b('Move more', '多動一動', 'Vận động nhiều hơn') },
  { id: 'creative', emoji: '🎨', label: b('Be creative', '發揮創意', 'Sáng tạo hơn') },
  { id: 'team', emoji: '👥', label: b('Join a team', '加入團隊', 'Tham gia một nhóm') },
];

export const LEVELS = [
  { id: 'beginner', emoji: '🌱', label: b('Just starting', '剛開始', 'Mới bắt đầu') },
  { id: 'some', emoji: '🌿', label: b('Some experience', '有一點經驗', 'Có một chút kinh nghiệm') },
  { id: 'experienced', emoji: '🌳', label: b('Experienced', '很有經驗', 'Có kinh nghiệm') },
];

export const TIMES = [
  { id: 'lunch', emoji: '🍱', label: b('Lunch break', '午休', 'Giờ nghỉ trưa') },
  { id: 'after_school', emoji: '🏫', label: b('After school', '放學後', 'Sau giờ học') },
  { id: 'weekends', emoji: '🌤️', label: b('Weekends', '週末', 'Cuối tuần') },
];

export const STYLES = [
  { id: 'one_on_one', emoji: '👤', label: b('One-on-one', '一對一', 'Một kèm một') },
  { id: 'small_group', emoji: '👥', label: b('Small group', '小組', 'Nhóm nhỏ') },
];

export const UI = {
  intro: b(
    'Find people at your school who like the same things. You only share the topics you tap, never anything you type.',
    '找找學校裡和你有相同興趣的人。你只會分享你點選的主題，不會分享任何自己輸入的內容。',
    'Tìm những bạn ở trường có cùng sở thích. Bạn chỉ chia sẻ những chủ đề bạn chọn, không bao giờ chia sẻ những gì bạn tự nhập.'
  ),
  setupTitle: b('What are you into?', '你喜歡什麼？', 'Bạn thích gì?'),
  pickInterests: b('Pick 1 to 5 interests', '選 1 到 5 個興趣', 'Chọn 1 đến 5 sở thích'),
  pickGoals: b('What do you want from it? (up to 3, optional)', '你想從中得到什麼？（最多 3 個，可不選）', 'Bạn muốn đạt được điều gì? (tối đa 3, không bắt buộc)'),
  pickLevel: b('Your level (optional)', '你的程度（可不選）', 'Trình độ của bạn (không bắt buộc)'),
  pickTimes: b('When are you free? (up to 3, optional)', '你什麼時候有空？（最多 3 個，可不選）', 'Bạn rảnh khi nào? (tối đa 3, không bắt buộc)'),
  pickStyle: b('How do you like to hang out? (optional)', '你喜歡怎麼相處？（可不選）', 'Bạn thích giao lưu kiểu nào? (không bắt buộc)'),
  saveFind: b('Save and find matches', '儲存並尋找同好', 'Lưu và tìm bạn phù hợp'),
  saving: b('Saving…', '儲存中…', 'Đang lưu…'),
  cancel: b('Cancel', '取消', 'Hủy'),
  edit: b('Edit my picks', '修改我的選擇', 'Chỉnh sửa lựa chọn'),
  yourPicks: b('Your picks', '你的選擇', 'Lựa chọn của bạn'),
  matches: b('Your matches', '你的配對', 'Những bạn phù hợp'),
  filtersTitle: b('Narrow your matches', '縮小配對範圍', 'Thu hẹp kết quả'),
  needTime: b('Only people free at the same time', '只看同一時段有空的人', 'Chỉ hiện người rảnh cùng thời gian'),
  needLevel: b('Only people at my level', '只看和我程度相同的人', 'Chỉ hiện người cùng trình độ'),
  filterNeedsPick: b(
    'Pick your free times or level above (Edit my picks) to use these filters.',
    '先在「修改我的選擇」設定有空時段或程度，才能使用這些篩選。',
    'Hãy chọn thời gian rảnh hoặc trình độ ở trên (Chỉnh sửa lựa chọn) để dùng bộ lọc này.'
  ),
  noMatches: b(
    'No matches yet. More people from your school may join soon. Adding another interest, or turning off a filter, can help.',
    '還沒有配對。學校裡可能很快有更多人加入，多選一個興趣或關閉篩選也會有幫助。',
    'Chưa có bạn phù hợp. Có thể sẽ có thêm bạn ở trường tham gia sớm. Thử thêm một sở thích hoặc tắt bộ lọc có thể giúp bạn.'
  ),
  bothLike: b('You both like', '你們都喜歡', 'Cả hai cùng thích'),
  bothWant: b('You both want to', '你們都想', 'Cả hai cùng muốn'),
  bothFree: b("You're both free", '你們都有空', 'Cả hai đều rảnh'),
  bothLevel: b("You're both", '你們都是', 'Cả hai đều ở mức'),
  bothStyle: b('You both prefer', '你們都偏好', 'Cả hai đều thích'),
  privacy: b(
    'Only students from your school can see you. They see your nickname and only the topics you have in common, never your full list. You can leave any time.',
    '只有同校同學看得到你。他們只會看到你的暱稱和你們共同的主題，不會看到你的完整選擇。你可以隨時退出。',
    'Chỉ học sinh cùng trường mới thấy bạn. Họ chỉ thấy biệt danh và những chủ đề chung, không bao giờ thấy toàn bộ lựa chọn của bạn. Bạn có thể rời bất cứ lúc nào.'
  ),
  leave: b('Leave matching', '退出配對', 'Rời khỏi ghép bạn'),
  leaveConfirm: b(
    'Remove your picks? Nobody will see you in matches until you set them again.',
    '要刪除你的選擇嗎？重新設定之前，其他人不會在配對中看到你。',
    'Xóa lựa chọn của bạn? Sẽ không ai thấy bạn trong danh sách ghép cho đến khi bạn thiết lập lại.'
  ),
  error: b('Something went wrong. Please try again.', '發生錯誤，請再試一次。', 'Đã có lỗi xảy ra. Vui lòng thử lại.'),
  loadError: b('Could not load Buddy. Please try again later.', '無法載入夥伴配對，請稍後再試。', 'Không thể tải Buddy. Vui lòng thử lại sau.'),
  separator: b(', ', '、', ', '),

  // Chat
  message: b('Message', '傳訊息', 'Nhắn tin'),
  chatWith: b('Chat with {name}', '和 {name} 聊天', 'Trò chuyện với {name}'),
  backToMatches: b('← Back to matches', '← 回到配對', '← Quay lại danh sách ghép bạn'),
  messagePlaceholder: b('Write a friendly message…', '寫一則友善的訊息…', 'Viết một tin nhắn thân thiện…'),
  send: b('Send', '傳送', 'Gửi'),
  sending: b('Sending…', '傳送中…', 'Đang gửi…'),
  chatEmpty: b('No messages yet. Say hi!', '還沒有訊息，打個招呼吧！', 'Chưa có tin nhắn nào. Hãy chào nhé!'),
  chatError: b('Could not load this chat. Please try again.', '無法載入聊天，請再試一次。', 'Không thể tải cuộc trò chuyện này. Vui lòng thử lại.'),
  chatSendError: b('Message not sent. Please try again.', '訊息沒有送出，請再試一次。', 'Tin nhắn chưa được gửi. Vui lòng thử lại.'),
  chatNotReady: b(
    'Chat is not set up yet. Ask a teacher or admin to run the Buddy chat setup.',
    '聊天功能尚未設定，請請老師或管理員完成 Buddy 聊天設定。',
    'Tính năng trò chuyện chưa được thiết lập. Hãy nhờ giáo viên hoặc quản trị viên chạy thiết lập Buddy chat.'
  ),
  chatSafety: b(
    'Keep it kind. Never share your real name, phone number, address, or passwords.',
    '保持友善。不要分享真實姓名、電話號碼、住址或密碼。',
    'Hãy giữ thái độ thân thiện. Đừng bao giờ chia sẻ tên thật, số điện thoại, địa chỉ hoặc mật khẩu.'
  ),
  you: b('You', '你', 'Bạn'),
};
