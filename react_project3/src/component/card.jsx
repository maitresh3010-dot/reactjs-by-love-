import React, { useState } from 'react'
import  './card.css'


const Card = () => {
    const [count,setCount] = useState (0);
  return (
    <div className='counter-container'>
        <p id='para'> you have clicked  {count} times</p>
        <button id='btn' onClick={() => {setCount(count+1)}}>click on me </button>
      
    </div>
  )
}

export default Card
