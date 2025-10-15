import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
    const[user,setuser]=useState()
    const[pass,setpass]=useState()

  const handlelogin=(e)=>{
    e.preventDefault()
    if (user ==="admin" && pass==="1234"){
        alert("Login Succesfully")
    }else{
        alert("Invail User!")
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handlelogin} >
      <input type='text' placeholder='Username' value={user} onChange={(e)=>setuser(e.target.value)}></input>
      <input type='password' placeholder='password' value={pass} onChange={(e)=>setpass(e.target.value)}></input>
      <button type='Submit'>Login</button>     
      </form>
      <Link>{Login}</Link>
    </div>
  )
}

export default Login
