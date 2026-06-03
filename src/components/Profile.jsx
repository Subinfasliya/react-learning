import React, { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'

function Profile() {

    const {user,setUser} = useContext(UserContext)

  return (
    <>
    <h1>Profile {user}</h1>
    <button onClick={()=> setUser("Smith")}>Click</button>
    </>
  )
}

export default Profile