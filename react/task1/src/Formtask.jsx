
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Formtask = () => {
    const[country,setcountry]=useState()
        const[gender,setgender]=useState()
 
       let nav=useNavigate()

       function handleSubmit(e){
        e.preventDefault()
        console.log(country,gender);
        let user={
            gender:gender,
            country:country,
        }
        alert("from Submitted")
        // let x=window.confirm("do you want to save")
        // let y=prompt("enter the reason")
        //     console.log(x,y);      
        
        nav("/display",{state:user})
       
    }


  return (
    <div>
        <form onSubmit={handleSubmit}>

   
      <input type="radio" name='country' checked={country==="India"} value="India" onChange={(e) => setcountry(e.target.value)}></input>
        <label>India</label>
        
         <input type="radio" name='country' checked={country==="China"} value="China" onChange={(e) => setcountry(e.target.value)}></input>
        <label>China</label>

         <input type="radio" name='country' checked={country==="France"} value="France" onChange={(e) => setcountry(e.target.value)}></input>
        <label>France</label>

        <select onChange={(e)=>setgender(e.target.value)}>
            <option>Male</option>
            <option>female</option>
            <option>Others</option>
        </select>
        <button>Submit</button>



        </form>
    </div>
  )
}

export default Formtask
