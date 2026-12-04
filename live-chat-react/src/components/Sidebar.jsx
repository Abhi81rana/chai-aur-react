import { MessageSquare, Users, Settings, PenSquare, Search, X } from "lucide-react";
import Avatar from "./Avatar";

function formatListTime(value) {
  const date = new Date(value);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

export default function Sidebar({ chats, activeId, onSelect, search, setSearch, onNewChat, mobileOpen, setMobileOpen }) {
  const filtered = chats.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="rail">
          <div className="brand-mark"><MessageSquare size={25} fill="white" /></div>
          <button className="rail-btn active" title="Chats"><MessageSquare size={22} /><span>Chats</span></button>
          <button className="rail-btn" title="Contacts are not included in this frontend demo" disabled><Users size={23} /><span>Contacts</span></button>
          <button className="rail-btn" title="Settings are not included in this frontend demo" disabled><Settings size={23} /><span>Settings</span></button>
          <div className="rail-footer"><strong>Chatly</strong><small>Chat v1.0.0</small></div>
        </div>
        <section className="chat-list-panel">
          <header className="list-heading">
            <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={21} /></button>
            <h1>Chats</h1>
            <button className="icon-btn compose-btn" onClick={onNewChat} title="New conversation"><PenSquare size={21} /></button>
          </header>
          <label className="search-box">
            <Search size={20} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts..." />
            {search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={16} /></button>}
          </label>
          <div className="contacts-list">
            {filtered.length ? filtered.map(chat => {
              const last = chat.messages[chat.messages.length - 1];
              return (
                <button key={chat.id} className={`contact-item ${activeId === chat.id ? "selected" : ""}`} onClick={() => { onSelect(chat.id); setMobileOpen(false); }}>
                  <Avatar src={chat.avatar} name={chat.name} online={chat.online} />
                  <span className="contact-copy">
                    <span className="contact-top"><strong>{chat.name}</strong><time>{last ? formatListTime(last.time) : ""}</time></span>
                    <span className="contact-bottom"><span>{last?.text || "Start a conversation"}</span>{chat.unread > 0 && <b className="unread-count">{chat.unread}</b>}</span>
                  </span>
                </button>
              );
            }) : <div className="no-results">No contacts found</div>}
          </div>
        </section>
      </aside>
    </>
  );
}