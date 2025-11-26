import React, { useEffect, useState } from 'react';
import Custom from '../services/Custom';
import Sidebar from '../components/Sidebar';
import Suggestions from '../Pages/Suggestions';
import { useNavigate } from 'react-router-dom';

function Following() {
  const [users, loadingUsers, usersError] = Custom("http://localhost:3000/users");
  const [suggestions, loadingSug, sugError] = Custom("http://localhost:3000/suggestions");
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  const loggedUser = users?.find(u => u.id == 1); // Static logged user

  useEffect(() => {
    if (!users || !suggestions || !loggedUser?.following) return;

    const followingList = loggedUser.following.map(id => {
      let user = users.find(u => u.id == id);
      console.log(user);
      

      // If not available in users, search in suggestions
      if (!user) {
        const sug = suggestions.find(s => s.id == id);
        if (sug) {
          user = {
            id: sug.user_id,
            username: sug.username,
            profile_image: sug.profile_image,
            background_image: sug.suggested_profile_image || "https://picsum.photos/seed/bg/400/300",
          };
        }
      }

      return user;
    }).filter(Boolean);

    setData(followingList);
  }, [users, suggestions]);

  const handleUnfollow = async (unfollowId) => {
    if (!loggedUser) return;

    const updatedFollowing = loggedUser.following.filter(id => id != unfollowId);
    console.log(updatedFollowing);
    

    await fetch(`http://localhost:3000/users/${loggedUser.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ following: updatedFollowing }),
    });

    loggedUser.following = updatedFollowing;

    // update UI
    setData(prev => prev.filter(u => u.id !== unfollowId));
  };

  if (loadingUsers || loadingSug) return <div>Loading...</div>;
  if (usersError || sugError) return <div>Error loading data</div>;
  if (!loggedUser) return <div>No logged user</div>;
  
  return (
    <div className="d-flex vh-100">
      <div className="w-20 border-end">
        <Sidebar />
      </div>

      <div className="w-50">
        <div className="container text-center">
          <div className="row p-4">
            {data.length > 0 ? (
              data.map(user => (
                <div
                  key={user.id}
                  className="card p-3 m-3 col-6 text-center position-relative"
                  style={{
                    cursor: "pointer",
                    width: "18rem",
                    transition: "0.3s ease-in-out"
                  }}
                >
                  <div>
                    <div
                      className="w-100"
                      style={{
                        backgroundImage: `url(${user.background_image})`,
                        height: "100px",
                        backgroundSize: "cover",
                      }}
                    />

                    <img
                      src={user.profile_image}
                      alt={user.username}
                      className="rounded-circle position-absolute"
                      style={{
                        width: "80px",
                        height: "80px",
                        top: "30%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        border: "3px solid #fff",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
                      }}
                    />

                    <br /><br />
                    <span>{user.username}</span>

                    <div className="mt-3">
                        <button
                        className="btn btn-outline-danger"
                        onClick={() => handleUnfollow(user.id)}
                      >
                        UnFollow
                      </button>

                      <button
                        onClick={() => navigate('/message')}
                        className="btn btn-primary mx-2"
                      >
                        Message
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No following users yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="w-30 border-start">
        <Suggestions />
      </div>
    </div>
  );
}

export default Following;
