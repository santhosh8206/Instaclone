import React, { useState } from "react";
import Custom from "../services/Custom";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import Suggestions from "../Pages/Suggestions";

function SearchBar() {
  const [users] = Custom("http://localhost:3000/users");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredUsers =
    query.length > 0
      ? users?.filter(user =>
          user.username.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  const handleSelectUser = (id) => {
    setQuery("");
    navigate(`/profile/${id}`);
  };

  return (
    <div className='d-flex vh-100'>
      <div className='w-20 border-end '><Sidebar/></div>
      <div className='w-50 justify-content-center d-flex'  >
      
    <div className="position-relative mt-3" style={{ width: "400px" }}>
      {/* Search input */}
      <div className="d-flex  align-items-center border p-2 rounded">
        <FiSearch size={20} className="me-2 text-secondary" />
        <input
          type="text"
          placeholder="Search"
          className="border-0 form-control"
          style={{ width: "100%", outline: "none" }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Live results */}
      {filteredUsers.length > 0 && (
        <div
          className="position-absolute bg-white shadow p-2 rounded mt-1"
          style={{ width: "100%", zIndex: 100 }}
        >
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="d-flex align-items-center p-2 border-bottom"
              style={{ cursor: "pointer" }}
              onClick={() => handleSelectUser(user.id)}
            >
              <img
                src={user.profile_image}
                alt={user.username}
                className="rounded-circle"
                style={{ width: "35px", height: "35px", objectFit: "cover" }}
              />
              <span className="ms-2">{user.username}</span>
            </div>
          ))}
        </div>
      )}
    </div>
        </div>
      <div className='w-30 border-start'><Suggestions/></div>
    </div>
  );
}

export default SearchBar;
 