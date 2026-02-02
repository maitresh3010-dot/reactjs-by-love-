import React, { useState } from 'react'
import Cards from './component/cards'
import Button from './component/button';

const App = () => {
  const[count,setcount] = useState(0);
    function handleClick(){
      setcount(count+1)
    }
      
  return (
    <div>
      <Button handleClick={handleClick} text="click me">
        <h1>{count}</h1>
        </Button>
      {/* <Cards  name="maitresh">
      
        <p>this is bes course for the web devlopment</p>
        <h1> i will the my best and the get sucess</h1>
          </Cards>
          <Cards children="main ek bacha huu">
            {/* HELOO JI KISE HO APPP */}
          {/* </Cards> */} 
    </div>
  )
}

export default App
