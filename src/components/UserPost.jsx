import React from 'react'
import Custom from '../services/Custom';

function UserPost() {
       const[profile,ProfileError]=Custom('http://localhost:3000/users')
    if (ProfileError) {
        return(
            <div>Failed load {ProfileError.message}</div>
        )
    }
    if (!profile) {
        return(
            <div> Loading Error</div>
        )
    }
 const firstUser = profile[0];

  if (!firstUser) {
    return <div>No user found with ID = 1</div>;
  } 
  return (
    <div>
      <img src={firstUser.cover_image} alt="" style={{width:"200px", height:"200px"}} />
    </div>
  )
}

export default UserPost
