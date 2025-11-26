import React, { useState } from "react";
import ChatInput from "../components/ChatInput";

function Chat({ chatUser }) {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    setMessages(prev => [...prev, { sender: 1, text }]);
  };

  return (
    <div className="d-flex flex-column h-100">
      {/* Chat Header */}
      <div className="border-bottom p-3 d-flex align-items-center gap-2">
        <img
          src={chatUser.profile_image}
          alt=""
          style={{ width: "45px", height: "45px", borderRadius: "50%" }}
        />
        <strong>{chatUser.username}</strong>
      </div>

      {/* Chat Messages */}
      <div className="flex-grow-1 p-3 overflow-auto" style={{ background: "#f7f7f7" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-2 my-2 rounded ${
              msg.sender === 1 ? "bg-primary text-white ms-auto" : "bg-white"
            }`}
            style={{ maxWidth: "60%" }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <ChatInput onSend={sendMessage} />
    </div>
  );
}

export default Chat;
