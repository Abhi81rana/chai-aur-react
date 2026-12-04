import { useEffect, useRef, useState } from "react";
import { Phone, Video, MoreVertical, Smile, Paperclip, Send, ArrowLeft, CheckCheck, Check, Moon, Sun, X } from "lucide-react";
import Avatar from "./Avatar";

const timeLabel = (iso) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
const dateLabel = (iso) => {
  const d = new Date(iso), now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const yesterday = new Date(); yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
};

export default function ChatWindow({ chat, onSend, onBack, onClearSelection, darkMode, onToggleTheme }) {
  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chat?.messages]);
  useEffect(() => { setMessage(""); }, [chat?.id]);

  if (!chat) return (
    <main className="empty-chat">
      <div className="empty-illustration"><MessageSquareIcon /></div>
      <h2>Your messages, all in one place</h2>
      <p>Select a conversation to start chatting with your contacts.</p>
      <button className="browse-chats-btn" onClick={onBack}>Browse conversations</button>
    </main>
  );

  const submit = (e) => {
    e.preventDefault();
    const value = message.trim();
    if (!value) return;
    onSend(chat.id, value);
    setMessage("");
    setShowEmoji(false);
  };

  return (
    <main className="chat-window">
      <header className="chat-header">
        <button className="back-btn" onClick={onBack} aria-label="Back to chats"><ArrowLeft size={21} /></button>
        <Avatar src={chat.avatar} name={chat.name} online={chat.online} size="lg" />
        <div className="chat-person"><strong>{chat.name}</strong><span className={chat.online ? "status-online" : "status-offline"}>{chat.online ? "Online" : "Offline"}</span></div>
        <div className="header-actions">
          <button className="icon-btn optional-action" type="button" title="Voice calls are not included in this frontend demo" disabled><Phone size={21} /></button>
          <button className="icon-btn optional-action" type="button" title="Video calls are not included in this frontend demo" disabled><Video size={22} /></button>
          <button className="icon-btn theme-btn" type="button" onClick={onToggleTheme} title={darkMode ? "Switch to light mode" : "Switch to dark mode"} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
            {darkMode ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <button className="icon-btn close-chat-btn" type="button" onClick={onClearSelection} title="Close conversation" aria-label="Close conversation"><X size={21} /></button>
          <button className="icon-btn optional-action more-btn" type="button" title="More options are not included in this frontend demo" disabled><MoreVertical size={22} /></button>
        </div>
      </header>

      <section className="messages-area">
        <div className="message-list">
          {chat.messages.map((msg, index) => {
            const previous = chat.messages[index - 1];
            const showDate = !previous || !sameDay(previous.time, msg.time);
            return <div key={msg.id}>
              {showDate && <div className="date-divider"><span>{dateLabel(msg.time)}</span></div>}
              <div className={`message-row ${msg.from === "me" ? "outgoing" : "incoming"}`}>
                {msg.from !== "me" && <Avatar src={chat.avatar} name={chat.name} size="sm" />}
                <div className="bubble">
                  <p>{msg.text}</p>
                  <span className="message-meta">{timeLabel(msg.time)} {msg.from === "me" && (msg.read ? <CheckCheck size={14} className="read-check" /> : <Check size={14} />)}</span>
                </div>
              </div>
            </div>;
          })}
          <div ref={bottomRef} />
        </div>
      </section>

      <form className="composer" onSubmit={submit}>
        {showEmoji && <div className="emoji-popover">{["😀", "😂", "🥰", "😍", "😊", "👍", "❤️", "🎉", "🙏", "🔥", "👋", "🤔"].map(emoji => <button type="button" key={emoji} onClick={() => { setMessage(v => v + emoji); inputRef.current?.focus(); }}>{emoji}</button>)}</div>}
        <button type="button" className="composer-icon" title="Emoji" onClick={() => setShowEmoji(v => !v)}><Smile size={22} /></button>
        <input ref={inputRef} value={message} onChange={e => setMessage(e.target.value)} placeholder="Type a message..." aria-label="Type a message" />
        <button type="button" className="composer-icon attachment-btn" title="File attachments are not included in this frontend demo" disabled><Paperclip size={22} /></button>
        <button type="submit" className="send-btn" disabled={!message.trim()} aria-label="Send message"><Send size={21} fill="currentColor" /></button>
      </form>
    </main>
  );
}

function MessageSquareIcon() {
  return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 12h44v32H31L17 55V44h-7z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path d="M20 25h24M20 33h17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>;
}