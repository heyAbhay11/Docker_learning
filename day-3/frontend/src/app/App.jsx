import React from 'react'
import axios from "axios"
import { useEffect } from 'react'
import { useState } from 'react'
const App = () => {

  const [user, setUser] = useState([]);
  useEffect(() => {
    axios.get("/api/users")
      .then((res) => {
        setUser(res.data.users)
      })
  },[])

  return (
    <>
      <h1>Users</h1>
      <ul>
        {user.map((user)=>(
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  )
}

export default App
