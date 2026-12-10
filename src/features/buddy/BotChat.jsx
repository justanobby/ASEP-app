import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { UI } from '../community/demoUI';
import { botReply, getBot } from './mockBuddies';

const MAX_LINES = 12;

// A clearly-labelled demo chat. Every reply is scripted, and the header says so.
export default function BotChat({ botId, onClose }) {
  const { localize } = useLanguage();
  const bot = getBot(botId);
  // Starts from the greeting. The parent gives this component a `key`, so a
  // different bot gets a fresh chat without any reset effect.
  const [messages, setMessages] = useState(() =>
    bot ? [{ id: 'greeting', from: 'bot', text: bot.lines.greeting }] : []
  );
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  if (!bot) return null;

  const myLines = messages.filter((m) => m.from === 'you').length;
  const capped = myLines >= MAX_LINES;

  function send(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || capped) return;
    const reply = botReply(text);
    setMessages((prev) => [
      ...prev,
      { id: `you-${Date.now()}`, from: 'you', text },
      { id: `bot-${Date.now()}`, from: 'bot', text: reply.text },
    ]);
    setDraft('');
  }

  return (
    <section className="bd-chat" aria-label={localize(UI.chatWith).replace('{name}', bot.nickname)}>
      <header className="bd-chat__head">
        <span className="bd-chat__avatar" style={{ background: `hsl(${bot.hue} 70% 90%)` }}>
          {bot.emoji}
        </span>
        <span className="bd-chat__titles">
          <strong>{bot.nickname}</strong>
          <span className="bd-bot-tag">🤖 {localize(UI.botTag)}</span>
        </span>
        <button type="button" className="bd-chat__x" onClick={onClose} aria-label={localize(UI.closeChat)}>
          ✕
        </button>
      </header>

      <p className="bd-chat__notice">{localize(UI.chatIntro)}</p>

      <div className="bd-chat__list" ref={listRef} aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className={message.from === 'you' ? 'bd-msg bd-msg--you' : 'bd-msg'}>
            {message.from === 'you' && <span className="bd-msg__who">{localize(UI.youLabel)}</span>}
            {message.from === 'bot' && (
              <span className="bd-msg__who">🤖 {bot.nickname} · {localize(UI.botTag)}</span>
            )}
            <p>{localize(message.text)}</p>
          </div>
        ))}
      </div>

      {capped && <p className="bd-chat__limit">{localize(UI.chatLimit)}</p>}

      <form className="bd-chat__form" onSubmit={send}>
        <input
          value={draft}
          maxLength={200}
          disabled={capped}
          placeholder={localize(UI.chatPlaceholder)}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="btn" type="submit" disabled={capped || !draft.trim()}>
          {localize(UI.send)}
        </button>
      </form>
    </section>
  );
}
