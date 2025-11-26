import React from 'react'
import Stories from '../components/Stories'
import Posts from '../components/Posts'

function Feed() {
  return (
    <div className='border-end border-start'>
      <div >
      <Stories/>
      </div>
      <div>
      <Posts/>
      </div>
    </div>
  )
}

export default Feed
