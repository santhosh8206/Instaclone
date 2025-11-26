import React from 'react'
import { useNavigate } from 'react-router-dom'
import NotificationBell from '../components/NotificationBell';

function Sidebar() {

  const navigate=useNavigate();
  return (
    <div className='m-3 position-fixed'>
    <div className='d-flex flex-column gap-3'>
      <img className='logo-text' src="src\assets\OIP.jpeg" alt="" />
      <div onClick={()=>{navigate('/')}}><i className="bi bi-house"></i>Home</div>
      <div onClick={()=>navigate('/searchBar')}><i className="bi bi-search"></i>Search</div>
      <div><i className="bi bi-compass"></i>Explorer</div>
      <div onClick={()=>navigate('/reels')}><i className="bi bi-collection-play"></i>Reels</div>
      <div onClick={()=>navigate('/message')}><i className="bi bi-chat-dots"></i>Messages</div>
      <div onClick={()=>navigate('/notifications')} className='d-flex'><NotificationBell/><span className='mx-2'>Notification</span></div>
      <div><i className="bi bi-plus-circle"></i>Create</div>
      <div onClick={()=>{navigate('/profile')}}><i className="bi bi-person-circle"></i>Profile</div>
    </div>
    <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>
    </div>
  )
}

export default Sidebar
