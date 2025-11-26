
import React, { useEffect, useState } from "react";
import Custom from "../services/Custom";
import Sidebar from "../components/Sidebar";
import Suggestions from "../Pages/Suggestions";
import { useNavigate } from "react-router-dom";

function Follwer() {
  const [users, loading, usersError] = Custom("http://localhost:3000/users");
  const [data, setData] = useState([]);
  const firstUser = users ? users[0] : null;
  const navigate=useNavigate();
  useEffect(() => {
    if (users && firstUser?.followers?.length) {
      const followers = firstUser.followers
        .map((id) => users.find((u) => u.id == id))
        .filter(Boolean);

      setData(followers);
    }
  }, [users]);
 console.log(data);
 
  if (loading) return <div>Loading...</div>;
  if (usersError) return <div>Error: {usersError.message}</div>;
  if (!firstUser) return <div>No user found</div>;

  return (
    <div className="d-flex vh-100">
      <div className="w-20 border-end ">
        <Sidebar />
      </div>
      <div className="w-50">
        <div>
          <div class="container text-center">
            <div class="row  p-4 ">
              {data.length > 0 ? (
                data.map((user) => (
                  <div
                    key={user.id}
                    className="card p-3 m-3 col-6  text-center position-relative"
                    style={{
                      transition: "0.3s ease-in-out",
                      cursor: "pointer",
                      width:"18rem"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 6px 18px rgba(0,0,0,0.3)";
                      e.currentTarget.style.transform = "translateY(-4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "translateY(0px)";
                    }}
                  >
                    <div>
                      <div className="w-100" style={{ backgroundImage: `url(${user.background_image})`,height:"100px" ,backgroundSize:"cover",}}></div>
                      <img
                        src={user.profile_image}
                        alt={`${user.username}'s profile`}
                        className="rounded-circle position-absolute bottom-50"
                        style={{
      width: "80px",
      height: "80px",
      objectFit: "cover",
      position: "absolute",
      top:"30%",
      left: "50%",
      // bottom: "-30px",
      transform: "translateX(-50%)",
      border: "3px solid #fff", // optional
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)", // optional
    }}
                      />
                      <br />
                      <br />
                      <span>{user.username}</span>
                      <div className='mt-3'>
                       <button  className='btn btn-outline-primary'>follow Back</button>
                      <button onClick={()=>navigate('/message')} className='btn btn-primary mx-2'>message</button>
                     </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No followers found</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-30 border-start">
        <Suggestions />
      </div>
    </div>
  );
}

export default Follwer;



  
