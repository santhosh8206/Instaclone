import React, {  } from "react";
import Custom from "../services/Custom";
import { useNavigate } from "react-router-dom";

function ChatList({ onSelectChat }) {
  const [users] = Custom("http://localhost:3000/users");
  const loggedUser = users?.find((u) => u.id == 1);
  const navigate=useNavigate();
  const chatUsers = users?.filter(u => loggedUser.following.includes(u.id));

  return (
    <div className="p-3">
        <div className="d-flex" onClick={()=>navigate('/')}>
        <h4><i class="bi text-primary bi-arrow-left-circle-fill"></i>Messages</h4></div>
      

      <input
        type="text"
        placeholder="Search"
        className="form-control my-3"
      />

      <div className="mt-3">
        {chatUsers?.map((u) => (
          <div
            key={u.id}
            className="d-flex align-items-center p-2 chat-item"
            style={{ cursor: "pointer" }}
            onClick={() => onSelectChat(u)}
          >
            <img
              src={u.profile_image}
              alt=""
              style={{ width: "45px", height: "45px", borderRadius: "50%" }}
            />
            <div className="ms-2">
              <strong>{u.username}</strong>
              <p className="mb-0 text-muted" style={{ fontSize: "14px" }}>
                Tap to chat
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChatList;
