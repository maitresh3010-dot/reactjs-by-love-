import React, { useEffect, useState } from 'react'
import './App.css'


const App = () => {
  const [count,setCount]= useState(0);
  const [total, setTotal]= useState(1);

  //  yee apka side effect he 

  // first -> side-effect function
  // swecond-> lean-up function
  // third ->c comaa seprated depndecy list
  // useEffect (()=>{
  //   return ()=>{

  //   }

  // },[third]) 

  // variation of useeffecr
  // 1 runs on the evedry render 
  // useEffect(()=>{
  //   alert("1ts ype of the useEffect")
  // })
  //variation 2 :
  // that runs only once 
  // useEffect(()=>{
  //   alert('i will run omly once')
  // },[])


  // variation 3"
//   useEffect(()=>{
// alert(' i will run when count changes')
//   },[count])
  

// mutiple variation 4
// useEffect(()=>{
//   alert(` i will run every time when count and total get updated`)
// },[count,total])


// varsition 5: cleanup function:
useEffect(()=>{

  alert(` i will run every time when count and total get updated`)
  return()=>{
    alert('cleanup function is called')
  }
},[count])

  function handleclick(){
    setCount(count+1);
    setTotal(total+1);
  }
  return (
    <div>
    
      <button onClick={handleclick}>Click me</button>
      <br />
      Count:{count}
      <br />

      <button onClick={handleclick}>update count</button>
      <br/>
      Total :{total}
    </div>
  )
    
}
// its hook we can devlope the effect
export default App
