import {  FaHeart } from "react-icons/fa";
import Custom from "../services/Custom";
import { useNavigate } from "react-router-dom";

function NotificationBell() {
  const [notifications] = Custom("http://localhost:3000/notifications");
  const unreadCount = notifications?.filter(
    n => n.userId == 1 && !n.isRead
  ).length;

  const navigate = useNavigate();

  return (
    <div style={{ position: "relative", cursor: "pointer" }}
         onClick={() => navigate("/notifications")}>
      <FaHeart size={18} />

      {unreadCount > 0 && (
        <span style={{
          position: "absolute",
          top: "-5px",
          right: "-5px",
          background: "red",
          color: "white",
          fontSize: "12px",
          padding: "2px 6px",
          borderRadius: "50%"
        }}>
          {unreadCount}
        </span>
      )}
    </div>
  );
}

export default NotificationBell;
