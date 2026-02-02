import React, { useState } from 'react'
import Demo from './component/demo'
function App  () {
  const [name, setName] = useState('');
  return (
    <div>
       heloo 
       <Demo name={name} setName = {setName}/>
       <p>i am the inside the parent component  and value of name is {name}</p>
    </div>
  )
}

export default App
