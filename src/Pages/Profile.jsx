import React from 'react'
import Sidebar from '../components/Sidebar'

import Suggestions from '../Pages/Suggestions'
import User from '../components/User'
import UserPost from '../components/UserPost'

function Profile() {
    
  return (
    <div className='d-flex vh-100'>
      <div className='w-20 border-end '><Sidebar/></div>
      <div className='w-50'  >
       <div className='d-flex justify-content-center'><User/></div>
       <div className='mx-5 mt-5'> 
        <h5>Post</h5>
        <hr />
        <UserPost/></div>
        </div>
      <div className='w-30 border-start'><Suggestions/></div>
    </div>
  )
}

export default Profile
