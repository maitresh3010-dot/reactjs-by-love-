import React from 'react'
import './App.css'

const App = () => {
  // function handleClick(){
  //   alert('i am clicked')

  // }
  // function handleMouseOver(){
  //  alert('mouse is over me')
  // }

  // function handleChange(){
  //   console.log('message changed')
  // }
  // function handleSubmit(e){
  //   e.preventDefault()
  //   alert('form submitted')

  // }
  return (
    
    <div>

      <button onClick={alert('buttun dabl koni tri')}>click mi</button>
      {/* <form  onSubmit={handleSubmit}>
        <input type="text" onChange={handleChange} />
        <button type='submit'>submit</button>
      </form> */}
      {/* <p onMouseOver={handleMouseOver}>hi</p>
      <button onClick={handleClick}>click me </button> */}
    </div>
  )
}

export default App
