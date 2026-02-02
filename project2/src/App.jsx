import User_card from "./cardcontainer/user_card"


function App() {
  

  return (
    <>
      <div className="container">
        <User_card  name='me' />
        <User_card name = 'meits' />
        <User_card  name ='prithvi'/>
        </div>
    </>
  )
}

export default App
