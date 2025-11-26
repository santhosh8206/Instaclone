import React from 'react'
import Custom from '../services/Custom';
import { useNavigate } from 'react-router-dom';

function User() {
    const[profile,ProfileError]=Custom('http://localhost:3000/users');
    const Navigate =useNavigate();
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
   
      <div className='w-50 d-flex justify-content-center mt-5'>
        <div className=''>
            <img src={firstUser.profile_image} alt=""
            className='rounded-circle'
             />
             <h5 className='mt-3 mx-3'>{firstUser.bio}</h5>
             <p>freelancer to draw</p>
        </div>
        <div className='mx-5 mt-3'>
            <h5>{firstUser.username}</h5>
            <div className='d-flex justify-content-around'>
                <h6 onClick={()=>{Navigate('/follower')}}>{firstUser.followers.length}</h6>
                <h6 onClick={()=> Navigate(`/following`)}>{firstUser.following.length}</h6>
            </div>
            <div className='d-flex'>
            <h6 onClick={()=>{Navigate('/follower')}} className='ms-auto'>followers</h6>
            <h6 onClick={()=> Navigate(`/following`)} className='ms-auto'>following</h6>
            </div>
        </div>
      </div>
  )
}

export default User
