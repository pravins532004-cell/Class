import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Alertform = () => {
    const[username,setusername]=useState()
    const[pass,setpass]=useState()

    let nav=useNavigate() 

    function handleSubmit(e){
        e.preventDefault()
        console.log(username,pass);
        let user={
            username:username,
            pass:pass,
        }
        alert("form submitted")
        let x=window.confirm("Welcome")
        let y=prompt("Confrim password")
        console.log(x,y);
        
        nav("/display",{state:user})
    

    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input onChange={(e)=>setusername(e.target.value)}></input>
        <input onChange={(e)=>setpass(e.target.value)}></input>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Alertform

