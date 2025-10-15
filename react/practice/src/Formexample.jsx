import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
         
const Formexample = () => {      
    const[name,setname]=useState()
    const[mail,setmail]=useState()
    const[gender,setgender]=useState()

    let nav=useNavigate()     

    function handleSubmit(e){
        e.preventDefault()
        console.log(name,mail,gender)
        let user={
            username:name,
            email:mail,
            gen:gender
        }
        nav("/display",{state:user})
    }
  return (
    <div>              
      <form onSubmit={handleSubmit}>
        <input type='text' onChange={(e)=>setname(e.target.value)}></input>
        <input type='text' oncgange={(e)=>setmail(e.target.value)}></input>
        <select onChange={(e)=>setgender(e.target.value)}>
           <option>Male</option>
           <option>female</option>
           <option>others</option>
        </select>
        <button>Submit</button>  
      </form> 
    </div>
  )
}

export default Formexample
