import React from 'react'
import Navbar from './components/Navbar'
import { useLocation } from 'react-router-dom'

const App = () => {

  const isOwnerPath = useLocation().pathname.includes("owner");
  // whenever isOwnerPath is true we have to hide the navigation bar, if it is false then we can display the 
  
  

  return (
    <div>
      <Navbar/>

    </div>
  )
}

export default App
