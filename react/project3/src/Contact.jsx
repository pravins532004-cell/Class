import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Contact() {
    const[msg,setmsg]=useState("")
     
   const handleSubmit=(e)=>{
    e.preventDefault()
    console.log("Message sent:"+ msg);
    
   }
   alert("Message sent")
  return (
    <div>
      <h1>Contact me</h1>
      <form onSubmit={handleSubmit} >
        <input type='text' placeholder='Type your Message' value={msg}onChange={(e)=>setmsg(e.target.value)}></input>
        <button type='Submit'>Send</button>
      </form>
      <Link>{Contact}</Link>
    </div>
  )
}

export default Contact
