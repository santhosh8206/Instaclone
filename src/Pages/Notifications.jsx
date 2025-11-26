import React, { useEffect } from "react";
import Custom from "../services/Custom";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Suggestions from "../Pages/Suggestions";

function Notifications() {
  const [notifications] = Custom("http://localhost:3000/notifications");
  const [users] = Custom("http://localhost:3000/users");
  const loggedUserId = 1;

  const userNotifications = notifications
    ?.filter(n => n.userId === loggedUserId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const markAsRead = async (id) => {
    await fetch(`http://localhost:3000/notifications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: true })
    });
  };

  useEffect(() => {
    userNotifications?.forEach(n => {
      if (!n.isRead) markAsRead(n.id);
    });
  }, [notifications]);

  return (
   
<div className='d-flex vh-100'>
      <div className='w-20 border-end '><Sidebar/></div>
      <div className='w-50 p-5'  >
      <h3>Notifications</h3>

      {userNotifications?.length > 0 ? (
        userNotifications.map((n) => {
          const user = users?.find(u => u.id == n.fromUserId);
          return (
            <div
              key={n.id}
              className="d-flex align-items-center my-3"
              style={{ opacity: n.isRead ? 0.6 : 1 }}
            >
              <img
                src={user?.profile_image}
                className="rounded-circle"
                style={{ width: "45px", height: "45px" }}
                alt=""
              />
              <p className="ms-3 m-0">
                <b>{user?.username}</b> {n.message}
              </p>
            </div>
          );
        })
      ) : (
        <p>No notifications yet</p>
      )}
    </div>
      <div className='w-30 border-start'><Suggestions/></div>
    </div>
  );
}

export default Notifications;