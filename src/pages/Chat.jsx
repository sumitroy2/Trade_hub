import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Chat() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem("token");
  const myId = token ? JSON.parse(atob(token.split(".")[1])).id : null;

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (selectedChat) fetchMessages(selectedChat._id);
  }, [selectedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchChats = async () => {
    try {
      const res = await axios.get("https://tradehub-production.up.railway.app/api/chats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setChats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMessages = async (chatId) => {
    try {
      const res = await axios.get(`https://tradehub-production.up.railway.app/api/chats/${chatId}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async () => {
    if (!newMsg.trim() || !selectedChat) return;
    const other = selectedChat.participants.find((p) => p._id !== myId);
    try {
      await axios.post(
        "https://tradehub-production.up.railway.app/api/chats/send",
        { receiverId: other._id, itemId: selectedChat.item?._id, text: newMsg },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewMsg("");
      fetchMessages(selectedChat._id);
    } catch (err) {
      console.error(err);
    }
  };

  const getOtherUser = (chat) =>
    chat.participants.find((p) => p._id !== myId) || chat.participants[0];

  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="page">
      <Navbar />
      <div className="chat-layout">
        {/* Left panel: conversations */}
        <div className="chat-sidebar">
          <h3 className="chat-sidebar-title">Messages</h3>
          {chats.length === 0 && (
            <p className="chat-empty">No conversations yet.</p>
          )}
          {chats.map((chat) => {
            const other = getOtherUser(chat);
            const lastMsg = chat.messages?.at(-1);
            return (
              <div
                key={chat._id}
                className={`chat-list-item ${selectedChat?._id === chat._id ? "active" : ""}`}
                onClick={() => setSelectedChat(chat)}
              >
                <div className="chat-avatar">{other?.name?.[0]?.toUpperCase()}</div>
                <div className="chat-item-info">
                  <div className="chat-item-name">{other?.name}</div>
                  <div className="chat-item-preview">
                    {lastMsg ? lastMsg.text : "No messages yet"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right panel: messages */}
        <div className="chat-main">
          {!selectedChat ? (
            <div className="chat-placeholder">
              <p>Select a conversation to start chatting 💬</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="chat-header">
                <div className="chat-avatar large">
                  {getOtherUser(selectedChat)?.name?.[0]?.toUpperCase()}
                </div>
                <div className="chat-header-name">
                  {getOtherUser(selectedChat)?.name}
                </div>
              </div>

              {/* Messages */}
              <div className="chat-messages">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`chat-bubble ${msg.sender?._id === myId || msg.sender === myId ? "mine" : "theirs"}`}
                  >
                    <div className="bubble-text">{msg.text}</div>
                    <div className="bubble-time">{formatTime(msg.createdAt)}</div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="chat-input-row">
                <span>📎</span>
                <input
                  className="chat-input"
                  placeholder={`Message ${getOtherUser(selectedChat)?.name}...`}
                  value={newMsg}
                  onChange={(e) => setNewMsg(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button className="chat-send-btn" onClick={sendMessage}>Send</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chat;