import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Formexample = () => {
    const[name,setname]=useState()
    const[email,setemail]=useState()
    const[age,setage]=useState()
    const[gender,setgender]=useState()
    const[country,setcountry]=useState()

    let nav = useNavigate()                                                     



    function handlesubmit(e){
      e.preventDefault()
        console.log(name,email,age,gender,country);
        let user={
            username:name,
            mail:email,
            Age:age,
            gen:gender,
            coun:country
        }
        nav("/display",{state:user})        
    }

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input type='text' onChange={(e)=>setname(e.target.value)}></input>
        <input type='text' onChange={(e)=>setemail(e.target.value)}></input>
        <input type='text' onChange={(e)=>setage(e.target.value)}></input>      
        <select onChange={(e)=>setage(e.target.value)}>
             <option>2004</option>
            <option>2003</option>
            <option>2002</option>
            <option>2001</option>
            <option>2000</option>
        </select>
         <select onChange={(e) => setgender(e.target.value)}>
            <option>male</option>
            <option>female</option>
            <option>others</option>
        </select>
         <input type='text' onChange={(e)=>setcountry(e.target.value)}></input>
         <button>submit</button>
        
      </form>
    </div>
  )
}

export default Formexample
