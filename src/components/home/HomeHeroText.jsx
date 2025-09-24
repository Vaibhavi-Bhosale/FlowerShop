import React from 'react'
import Video from './Video'
function HomeHeroText() {
  return (
    <div  className='font-[font1] pt-5 text-center'>
        <div className='text-[8vw] uppercase leading-[8vw]' >Lorem ipsum dolor</div>
        <div className='text-[8vw] uppercase leading-[8vw] flex justify-center'>Lorem <div className='h-[9vw] w-[16vw] rounded-full -mt-4 overflow-hidden'><Video/></div> ipsum </div>
        <div className='text-[8vw] uppercase leading-[8vw]'>Lorem ipsum dol  </div>
    </div>
  )
}

export default HomeHeroText
