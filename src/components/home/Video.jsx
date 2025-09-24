import React from 'react'
 

function Video() {
  return (
    <div className='h-full w-full'>
      <video
      className='h-full w-full object-cover'
       autoPlay
        loop
         
        muted
        playsInline 
        src="https://cdn.pixabay.com/video/2022/04/21/114624-701748894_large.mp4" ></video>
         
    </div>
  )
}

export default Video
