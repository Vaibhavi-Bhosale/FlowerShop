import React from 'react'
import Video from '../components/home/Video' 
import HomeBottomText from '../components/home/HomeBottomText'
import HomeHeroText from '../components/home/HomeHeroText'
function Home() {
  return (
    <div>

      <div className='h-screen w-screen bg-sky-800 fixed'>
       <Video/>
      </div>
    
      <div className='h-screen w-screen  relative flex flex-col'>
          <HomeHeroText/>
          <HomeBottomText/> 
      </div>
    </div>
  )
}

export default Home
