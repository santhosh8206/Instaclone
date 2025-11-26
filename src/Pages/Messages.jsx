
import React, { useState } from "react";
import ChatList from "../components/ChatList";
import Chat from "../components/Chat";

function Messages() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="d-flex vh-100">
      {/* Chat List Section */}
      <div className="border-end" style={{ width: "30%", minWidth: "250px" }}>
        <ChatList onSelectChat={setSelectedChat} />
      </div>

      {/* Chat Screen */}
      <div className="flex-grow-1">
        {selectedChat ? (
          <Chat chatUser={selectedChat} />
        ) : (
          <div className="d-flex justify-content-center align-items-center h-100">
            <h5>Select a conversation</h5>
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;
