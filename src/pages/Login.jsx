import React, { useState } from 'react'
import axios from 'axios'
import Home from './Home'

function Login() {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [edit,setEdit] = useState(null)

  const send=(e)=>{
    e.preventDefault();

    const userData = {name,email}

    if (edit==null) {
      axios.post("https://do-do-backend.onrender.com/add",userData)
      .then(res=>{
        setName("")
        setEmail("")
      })
      .catch(err=>{console.log(err);
      }) 
    }
    else{
      axios.put("https://do-do-backend.onrender.com/update",{
        id:edit,
        name,
        email
      })
      .then(res=>{
        setEdit(null)
        setName("")
        setEmail("")
      })
      .catch(err=>console.log(err))
    }

  }

  return (
    <div>
      <center>
        <br /><br />
        <form>
          <div>
            <label htmlFor="name">Enter Name</label><br />
            <input id='name' type="text" value={name} onChange={(e)=>{setName(e.target.value)}} placeholder="Enter Yor Name"/><br /><br />
            <label htmlFor="">Enter Email</label><br />
            <input type="email" placeholder='Enter Your Email' value={email} onChange={(e)=>{setEmail(e.target.value)}} /><br /><br />
            <button type='submit' onClick={send}>submit</button>
          </div>
        </form>
        <br /><br /><br />
        <Home setName={setName} setEmail={setEmail} setEdit={setEdit}/>

      </center>
      <br /><br /><br />
    </div>
  )
}

export default Login
