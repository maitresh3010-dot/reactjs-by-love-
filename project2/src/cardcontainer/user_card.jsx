import React from 'react'
import images from '../assets/images.png'
import './user_card.css'

const user_card = (props) => {
  return (
    <div className='user-container'>
      <h1>hello let get introduce my self</h1>
     <p id='title'>{props.name}</p> 
     <img src={images} alt="Portrait of Maitresh Uke, a professional headshot displaying a friendly and approachable demeanor" id='user-img' />
     <p id='user-desc'>discription about me</p>

    </div>
  )
}

export default user_card
