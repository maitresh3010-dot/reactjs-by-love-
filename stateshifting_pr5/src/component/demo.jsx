import React from 'react'

const demo = (props) => {
  return (
    <div>
      <input type="text" onChange={(e) =>props.setName(e.target.value) } />
      <p>name state variable  ki vaue inside Card:{props.name}</p>
    </div>
  )
}

export default demo
