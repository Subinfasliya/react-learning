import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'

function Navbar() {
    const {user} = useContext(UserContext)
    console.log("Navbar");
    
  return (
    <>
    <h2>Navbar</h2>
     <h2>Welcome {user}</h2>
    </>
  )
}

export default Navbar