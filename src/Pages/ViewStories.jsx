import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Custom from "../services/Custom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function ViewStories() {
  const { id, tot } = useParams();
  const navigate = useNavigate();

  // Fetch a single story
  const [story, storyError] = Custom(`http://localhost:3000/stories/${id}`);

  // Handle loading or error states
  if (storyError) {
    return (
      <div className="text-danger text-center mt-4">
        Error loading story: {storyError.message}
      </div>
    );
  }

  if (!story) {
    return <div className="text-center mt-4">Loading story...</div>;
  }

  // Convert id to number for comparison
  const currentId = Number(id);
  const totalStories = Number(tot);

  // Validate bounds
  if (currentId > totalStories || currentId <= 0) {
    navigate("/");
  }

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center"
      style={{ zIndex: 1050 }}
    >
    
        <Link to={`/story/${currentId - 1}/${story.length-1}`} className="text-white me-3">
          <i className="bi bi-arrow-left fs-3"></i>
        </Link>
      

      {/* Story Modal */}
      <div
        className="bg-black text-white rounded-4 position-relative"
        style={{
          width: "400px",
          height: "700px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between w-100 p-3">
          <div className="d-flex align-items-center">
            <img
              src={story.profile_image}
              alt={story.username}
              className="rounded-circle me-2"
              style={{ width: "40px", height: "40px", objectFit: "cover" }}
            />
            <strong>{story.username}</strong>
          </div>
          <button
            className="btn btn-sm btn-outline-light"
            onClick={() => navigate("/")}
          >
            ✕
          </button>
        </div>

        {/* Story Image */}
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <img
            src={story.image_url}
            alt="story"
            className="img-fluid"
            style={{
              maxHeight: "600px",
              borderRadius: "10px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

    
        <Link to={`/story/${currentId + 1}/${story.length-1}`} className="text-white ms-3">
          <i className="bi bi-arrow-right fs-3"></i>
        </Link>
    
    </div>
  );
}

export default ViewStories;
