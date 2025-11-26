import React from "react";
import Custom from "../services/Custom"; // custom hook

function Posts() {
  
  const [users, usersError] = Custom("http://localhost:3000/users");

  if ( usersError) {
    return (
      <div className="text-danger">
        Error loading data: { usersError?.message}
      </div>
    );
  }

  if ( !users) {
    return <div>Loading data...</div>;
  }

  return (
    <div className="container mt-3 d-flex flex-column align-items-center">
      {users.map((user) => (
        <div className="card mb-3 p-3 shadow-sm w-50" key={user.id}>
          <div className="d-flex align-items-cente mb-3">
            <img
              src={user.profile_image}
              alt={`${user.username}'s profile`}
              className="rounded-circle me-3"
              style={{ width: "30px", height: "30px", objectFit: "cover" }}
            />
            <span>{user.username}</span>
            <i className="bi bi-three-dots-vertical ms-auto"></i>
          </div>
            <img className="" src={user.cover_image} alt="" />
        <div className="d-flex justify-content-between align-items-center mt-2">
        <div>
          <i className="bi bi-heart me-3"></i>
          <i className="bi bi-chat me-3"></i>
          <i className="bi bi-send"></i>
        </div>

        <div>
          <i className="bi bi-bookmark"></i>
        </div>
      </div>
         <div>
           <b>{user.likes} Likes</b>
         </div>
         <p>{user.bio}</p>

        </div>
      ))}
    </div>
  );
}

export default Posts;
