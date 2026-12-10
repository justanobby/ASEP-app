// Demo buddies. These are BOTS, not students: they fill the Buddy match list
// in demo mode, and every one of them says so in the chat.
// `matches` is what the real match_buddies() function would return for them.
const b = (en, zh) => ({ en, 'zh-TW': zh });

export const MOCK_BUDDIES = [
  {
    id: 'bot-pip',
    nickname: 'papercrane_pip',
    emoji: '🦊',
    hue: 28,
    schoolId: 'riverside',
    matches: { interests: ['crafts'], goals: ['friends', 'creative'], level: 'beginner', times: ['lunch'], style: 'one_on_one' },
    lines: {
      greeting: b(
        "Hi! I'm a demo bot that pretends to be a student in the origami club. I can only give canned replies, so nothing I say is real advice.",
        '嗨！我是示範機器人，假裝是摺紙社的同學。我只會回覆固定的句子，所以我說的都不是真的建議。'
      ),
      shared: b(
        'We both like arts & crafts. Want to fold something together after lunch? (Again: I am a bot, so this meetup cannot happen.)',
        '我們都喜歡美術與手作。午餐後想一起摺點東西嗎？（再說一次：我是機器人，所以這個約不會發生。）'
      ),
      day: b(
        'My "day" is a script. But yours is real: did you make anything today, even a messy first try?',
        '我的「一天」是寫好的腳本，但你的是真的：今天有做點什麼嗎？就算第一次做得很糟也算。'
      ),
      help: b(
        "I can't give real advice. For that, ask a teacher or a club leader. I'm here so you can see what the match screen looks like.",
        '我無法給真正的建議，這種事請問老師或社團負責人。我在這裡只是讓你看看配對畫面長什麼樣子。'
      ),
      bye: b(
        'Bye! Remember I am only demo data. In the real app this would be a student from your school.',
        '掰掰！記得我只是示範資料。正式版本裡，這會是同校的同學。'
      ),
    },
  },
  {
    id: 'bot-sam',
    nickname: 'servo_sam',
    emoji: '🤖',
    hue: 200,
    schoolId: 'cedar',
    matches: { interests: ['tech'], goals: ['skill'], level: 'some', times: ['after_school'], style: 'small_group' },
    lines: {
      greeting: b(
        "Hi, I'm a bot standing in for a robotics student. I cannot really understand you, and I will keep saying so.",
        '嗨，我是代替機器人社同學的機器人。我無法真正理解你，而且我會一直提醒你這件事。'
      ),
      shared: b(
        'You both picked Tech & coding. If you want to actually build something, the Coding Club or Robotics Lab pages are the real places.',
        '你們都選了科技程式。真的想動手做的話，程式社或機器人實驗室的頁面才是真的地方。'
      ),
      day: b(
        'No feelings here, just text. But you can tell me what you built today if it helps to write it down.',
        '我沒有感覺，只有文字。不過如果你想寫下來，可以告訴我今天做了什麼。'
      ),
      help: b(
        'A bot like me cannot help with a problem. Try a teacher, a club leader, or the school counsellor.',
        '像我這樣的機器人幫不上真正的問題。可以找老師、社團負責人或學校輔導老師。'
      ),
      bye: b(
        'Logging off. This chat was all demo data, so do not rely on it.',
        '登出中。這段對話全是示範資料，請不要依賴它。'
      ),
    },
  },
  {
    id: 'bot-tess',
    nickname: 'topspin_tess',
    emoji: '🏓',
    hue: 140,
    schoolId: 'maple',
    matches: { interests: ['sports'], goals: ['active', 'team'], level: 'some', times: ['after_school', 'weekends'], style: 'small_group' },
    lines: {
      greeting: b(
        "Hey! Table-tennis bot here. I only know a handful of sentences, so I can't actually play or plan anything with you.",
        '嗨！我是桌球社的機器人。我只會幾句話，所以其實無法跟你打球或約時間。'
      ),
      shared: b(
        'You both picked Sports. The Table Tennis Club has a beginner practice in a couple of days, open to everyone.',
        '你們都選了運動。桌球社幾天後有新手練習，歡迎所有人。'
      ),
      day: b(
        'My answer is always the same. Yours does not have to be: did you move around today, even for ten minutes?',
        '我的答案永遠一樣。你的不用一樣：今天有動一動嗎？就算只有十分鐘。'
      ),
      help: b(
        "I can't answer real questions. A coach or teacher can. I'm just showing you the match screen.",
        '我無法回答真正的問題，教練或老師可以。我只是在示範配對畫面。'
      ),
      bye: b(
        'See you! All of this was demo text, not a real conversation.',
        '再見！這些都只是示範文字，不是真的對話。'
      ),
    },
  },
  {
    id: 'bot-lu',
    nickname: 'lo_fi_lu',
    emoji: '🎧',
    hue: 268,
    schoolId: 'harbour',
    matches: { interests: ['music', 'games'], goals: ['creative'], level: 'experienced', times: ['weekends'], style: 'one_on_one' },
    lines: {
      greeting: b(
        "Hi! I'm a music bot made of demo data. I reply with fixed lines and cannot hear anything you send.",
        '嗨！我是由示範資料組成的音樂機器人。我只會回覆固定句子，也聽不到你送出的任何內容。'
      ),
      shared: b(
        'You both picked Music. The Music Collab club is open to all schools if you want to share a track.',
        '你們都選了音樂。想分享作品的話，音樂共創社開放給所有學校。'
      ),
      day: b(
        'I have no day, only a script. But music is a nice thing to put energy into when a day feels flat.',
        '我沒有「一天」，只有腳本。不過當一天覺得平淡時，音樂是很值得投入的事。'
      ),
      help: b(
        'For real help, talk to a person: a teacher, a parent, or a school counsellor.',
        '需要真正的幫助，請找真人：老師、家長或學校輔導老師。'
      ),
      bye: b(
        'Later! Bot, remember: demo data only.',
        '回頭見！記得我是機器人，只有示範資料。'
      ),
    },
  },
  {
    id: 'bot-rey',
    nickname: 'quiet_rook',
    emoji: '♟️',
    hue: 45,
    schoolId: 'lakeview',
    matches: { interests: ['games'], goals: ['friends'], level: 'beginner', style: 'one_on_one' },
    lines: {
      greeting: b(
        "Hello, chess bot here. I can't think about a move with you, only repeat what I was written to say.",
        '你好，我是西洋棋機器人。我無法跟你一起想棋步，只會重複被寫好的內容。'
      ),
      shared: b(
        'You both like games. The Chess Club has a ladder night coming up, which is a real event you could join.',
        '你們都喜歡遊戲。西洋棋社快要有階梯賽之夜，那是你可以參加的真實活動。'
      ),
      day: b(
        'Small talk is hard for a script. Want to try one small offline thing today instead?',
        '閒聊對腳本來說很難。要不要今天改成做一件小小的離線小事？'
      ),
      help: b(
        "I'm a bot, so I can't help with anything personal. Please talk to a real person.",
        '我是機器人，無法處理任何私人的事。請找真人談談。'
      ),
      bye: b(
        'Goodbye. Everything here was made up for the demo.',
        '再見。這裡的一切都是為示範而虛構的。'
      ),
    },
  },
];

export const getBot = (id) => MOCK_BUDDIES.find((bot) => bot.id === id);

// "hello", "hi", "hey" -> a scripted answer. Everything else gets a scripted
// fallback that repeats that this is a bot.
const BOT_REPLIES = {
  hello: b(
    "Hi! I'm a demo bot. I only have a few saved lines, so I can't really chat.",
    '嗨！我是示範機器人，只有幾句存好的話，所以其實無法真的聊天。'
  ),
  howAreYou: b(
    "I'm a script, so I'm always the same. How are you doing today, for real?",
    '我是腳本，所以永遠都一樣。你今天過得如何？真心地問。'
  ),
  whoAreYou: b(
    "I'm a bot standing in for a student in this demo. No real person is on the other side.",
    '我是這個示範中代替學生的機器人。另一端沒有真人。'
  ),
  help: b(
    "I can't give advice. For anything that matters, talk to a teacher, a parent or a school counsellor.",
    '我無法給建議。任何重要的事，請找老師、家長或學校輔導老師。'
  ),
  bye: b(
    'Bye! All of this was demo data, so do not rely on it.',
    '掰掰！這些全是示範資料，請不要依賴它。'
  ),
  fallback: b(
    "I can't really understand you. I'm a demo bot with a few fixed replies. Try hello or ask who I am.",
    '我無法真正理解你。我是只有幾句固定回覆的示範機器人。可以試試「嗨」，或問我是誰。'
  ),
};

const RULES = [
  { reply: 'whoAreYou', test: /who are you|what are you|real person|human|bot|machine|機器人|真人|你是誰|你是谁/i },
  { reply: 'help', test: /help|advice|sad|problem|scared|anxious|幫助|難過|問題|害怕/i },
  { reply: 'howAreYou', test: /how are you|how's it going|you ok|你好嗎|你好吗|過得如何/i },
  { reply: 'bye', test: /bye|see you|goodnight|再見|再见|掰掰|晚安/i },
  { reply: 'hello', test: /^(hi|hey|hello|yo|hiya|哈囉|哈罗|你好|嗨)\b/i },
];

export function botReply(text) {
  const key = RULES.find((rule) => rule.test.test(text.trim()))?.reply ?? 'fallback';
  return { key, text: BOT_REPLIES[key] };
}
