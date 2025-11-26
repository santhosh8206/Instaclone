import React from 'react'
import Custom from '../services/Custom'
import { useNavigate } from 'react-router-dom';

function Stories() {
  const [story, storyError] = Custom("http://localhost:3000/stories");
  const navigate=useNavigate();
  if (storyError) {
    return <div className="text-danger">Error loading data: {storyError.message}</div>;
  }

  if (!story || story.length === 0) {
    return <div>Failed to fetch</div>;
  }

  return (
    <div className="d-flex overflow-auto p-3 py-2 hide-scrollbar sticky-top">
      {story.map((s) => (
        <div key={s.id} className="text-center me-3" onClick={()=>{navigate(`/story/${s.id}/${s.length-1}`)}}>
         <img
            src={s.profile_image}
            alt={s.username}
            className="rounded-circle p-1"
            style={{
              width: '60px',
              height: '60px',
              objectFit: 'cover',
              background: 'linear-gradient(45deg, #ff00ff, #ff6600, #ffcc00)',
            }}
          />
          <div className="small mt-1 text-truncate" style={{width:"50px"}}>{s.username}</div>
        </div>
      ))}
    </div>
  );
}

export default Stories;
