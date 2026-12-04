import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { initialChats } from "./data/initialChats";

const STORAGE_KEY = "chatly-conversations-v1";

export default function App() {
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return initialChats;
      const parsed = JSON.parse(saved);
      const isValid = Array.isArray(parsed) && parsed.every(chat =>
        chat && typeof chat.id === "string" && typeof chat.name === "string" && Array.isArray(chat.messages)
      );
      return isValid ? parsed : initialChats;
    } catch { return initialChats; }
  });
  const [activeId, setActiveId] = useState("priya");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(chats)); }
    catch (error) { console.warn("Could not save chats to localStorage:", error); }
  }, [chats]);

  const markConversationRead = (chat) => ({
    ...chat,
    unread: 0,
    // Incoming messages are marked as read by the current user. The read flag on
    // outgoing messages is reserved for the other person's read receipt.
    messages: chat.messages.map(message =>
      message.from === "them" ? { ...message, read: true } : message
    )
  });

  // The initially selected conversation is considered opened, so clear its unread badge.
  useEffect(() => {
    if (!activeId) return;
    setChats(prev => prev.map(chat => chat.id === activeId ? markConversationRead(chat) : chat));
  }, [activeId]);

  const activeChat = useMemo(() => chats.find(c => c.id === activeId) || null, [chats, activeId]);

  const selectChat = (id) => {
    setActiveId(id);
    setChats(prev => prev.map(chat => chat.id === id ? markConversationRead(chat) : chat));
  };

  const sendMessage = (chatId, text) => {
    const newMessage = { id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`, text, time: new Date().toISOString(), from: "me", read: false };
    setChats(prev => {
      const updated = prev.map(chat => chat.id === chatId
        ? { ...chat, unread: 0, messages: [...chat.messages, newMessage] }
        : chat
      );
      const updatedIndex = updated.findIndex(chat => chat.id === chatId);
      if (updatedIndex <= 0) return updated;
      return [updated[updatedIndex], ...updated.slice(0, updatedIndex), ...updated.slice(updatedIndex + 1)];
    });
  };

  const newConversation = () => {
    const name = window.prompt("Enter contact name:");
    if (!name?.trim()) return;
    const clean = name.trim();
    const id = `contact-${Date.now()}`;
    const chat = { id, name: clean, avatar: `https://i.pravatar.cc/120?u=${encodeURIComponent(clean)}`, online: false, unread: 0, messages: [] };
    setChats(prev => [chat, ...prev]);
    setActiveId(id);
    setSearch("");
    setMobileOpen(false);
  };

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar chats={chats} activeId={activeId} onSelect={selectChat} search={search} setSearch={setSearch} onNewChat={newConversation} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="main-panel">
        <ChatWindow
          chat={activeChat}
          onSend={sendMessage}
          onBack={() => setMobileOpen(true)}
          onClearSelection={() => setActiveId(null)}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(value => !value)}
        />
      </div>
    </div>
  );
}