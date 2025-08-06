import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Video from './Video/video'
import { VIDEOS } from './video'
import './App.css'

function App() {
  return (
    <>
      <div className='video-container'>
        {/* {< Video title='Видео 2' channelName='Bismuth' img={reactLogo} />} */}
        {VIDEOS.map((video) => (
          <Video    
          key={video.id}
          title={video.title} 
          channelName={video.channelName} 
          img={video.img}
           />
        ))}
      </div>
    </>
  )
}

export default App
