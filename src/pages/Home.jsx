import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Home({setName,setEmail,setEdit}) {

  const [data,setData] = useState([])

  useEffect(()=>{
    axios.get("https://do-do-backend.onrender.com/view")
    .then((res)=>{setData(res.data)})
    .catch((err)=>{console.log(err);
    })
  },[])

  const del = (id)=>{
    axios.delete(`https://do-do-backend.onrender.com/delete?id=${id}`)
    .then(()=>{setData(data.filter(user=>user.id !== id))})
    .catch((err)=>{console.log(err);
    })
  }

  const userUpdate =(user)=>{
      setEdit(user.id)
      setName(user.name)
      setEmail(user.email)
  }
  
  return (
    <div>
      <center>
        <table border="">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user)=>(
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><button onClick={()=>{userUpdate(user)}}>update</button></td>
                <td><button onClick={()=>{del(user.id)}}>delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  )
}

export default Home
