


import React, { Fragment } from 'react';
import Custom from "../services/Custom";

function Suggestions() {
  const [users, usersLoading, usersError] = Custom("http://localhost:3000/users");
  const [Sugesstion, SugesstionLoading, SugesstionError] = Custom("http://localhost:3000/suggestions");
 
  if (usersLoading || SugesstionLoading) return <div>Loading...</div>;
  if (usersError || SugesstionError)
    return <div className="text-danger">Error loading data</div>;

  // 🔹 Always the logged-in user is user with id = 1
  const loggedUser = users.find(u => u.id == 1);

  if (!loggedUser) return <div>No logged user found</div>;



const handleFollow = async (followUserId) => {
  if (!loggedUser) return;

  // Prevent self follow or duplicates
  if (followUserId == loggedUser.id || loggedUser.following.includes(followUserId)) {
    return alert("Already following!");
  }

  const updatedFollowing = [...loggedUser.following, followUserId];

  await fetch(`http://localhost:3000/users/${loggedUser.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ following: updatedFollowing }),
  });

   // ADD NOTIFICATION ⬇
  await fetch(`http://localhost:3000/notifications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: followUserId,
      fromUserId: loggedUser.id,
      type: "follow",
      message: `${loggedUser.username} started following you`,
      isRead: false,
      createdAt: new Date().toISOString()
    })
  });
  // Update UI immediately
  loggedUser.following = updatedFollowing;
  alert("Now following!");


  // Optional: rerender UI by forcing state update
  window.location.reload();
};


  return (
    <div className='position-fixed'>
      <div className="d-flex align-items-center mb-3 w-75 mx-5 mt-3">
        <img
          src={loggedUser.profile_image}
          alt={loggedUser.username}
          className="rounded-circle me-3"
          style={{ width: "30px", height: "30px", objectFit: "cover" }}
        />
        <span>{loggedUser.username}</span>
        <p className='ms-auto text-primary mt-3'>Switch</p>
      </div>

      <div className='w-75 mx-5'>
        <div className='d-flex'>
          <p><b>Suggested for you</b></p>
          <b className='ms-auto'>See All</b>
        </div>

        {Sugesstion.slice(0, 7).map((sug) => (
          <div className="d-flex align-items-center mb-3" key={sug.id}>
            <img
              src={sug.profile_image}
              alt={sug.username}
              className="rounded-circle me-3"
              style={{ width: "30px", height: "30px", objectFit: "cover" }}
            />
            <span>
              {sug.username}<br />
              <small className='fw-lighter'>Suggested for you</small>
            </span>

            <button
              className="ms-auto btn text-primary p-0"
              style={{ background: "transparent", border: "none" }}
              onClick={() => handleFollow(sug.user_id)}
            >
              follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestions;
