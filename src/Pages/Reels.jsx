import React, { } from "react";
import Custom from "../services/Custom";
import "../index.css";

function Reels() {
  const [reels, loading, error] = Custom("http://localhost:3000/reels");

  if (loading) return <div>Loading Reels...</div>;
  if (error) return <div>Error loading reels</div>;
  if (!reels || reels.length === 0) return <div>No reels available</div>;

  return (
    <div className="reels-page">
      {reels.map((reel) => (
        <div key={reel.id} className="reel">
        <video 
  src={reel.videoUrl} 
  controls 
  autoPlay 
  loop 
  muted 
  style={{ width: "100%", height: "100%", objectFit: "cover" }}
/>


          <div className="reel-info">
            <img
              src={reel.profileImage}
              alt={reel.username}
              className="reel-avatar"
            />
            <div>
              <strong>{reel.username}</strong>
              <p>{reel.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Reels;
