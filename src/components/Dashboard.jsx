import React, { useContext } from 'react'
import Profile from './Profile'
import { UserContext } from '../context/UserContext'

function Dashboard() {

    const {age,setAge} = useContext(UserContext)

  return (
   <>
   <h1>Dashboard</h1>
   <h2>Age : {age}</h2>
   <Profile />
   <button onClick={()=> setAge(28)}>Change age</button>
   </>
  )
}

export default Dashboard