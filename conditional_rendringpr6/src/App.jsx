import React, { useState } from 'react'
import Logout from './component/logout';
import Login from './component/login';
import logout from './component/logout';

function App  ()  {
  const [isLoggeIn, setLoggedIn] = useState(true);


  return(
    <div> <h1>welcome to my wb page </h1>
    <div>
      {< Login /> &&  <Logout />}
    </div>
    </div>
  )




}
 
//  return {
// <div>
//   {isLoggeIn ? <Login /> :<Logout></Logout>}
//   </div>
//  }
 
 
 
 
 
 
 
 
 
 
 
 
 
//   if (isLoggeIn){
//     return <logout></logout>
//   }
//   else{
//     return <login></login>
//   }
// }

// export default App
