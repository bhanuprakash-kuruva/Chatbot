import React from 'react'
import './signup.css';
import Pic from './Pic'
import bot from './Home/dalle-bot3.webp'
import Page from './Page'
function Signup() {
  return (
    <div className='wholeBody' style={{ backgroundImage: `url(${bot})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className='fullWrap'>
            {/* <Pic/> */}
            <Page/>
      </div>
    </div>
  )
}

export default Signup
