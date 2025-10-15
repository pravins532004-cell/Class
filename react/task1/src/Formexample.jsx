import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Formexample = () => {
    const[text,settext]=useState()
    const[email,setemail]=useState()
    const[course,setcourse]=useState()
    const[isneed,setisneed]=useState()
    


    let nav= useNavigate()
    function handleSubmit(e){
        e.preventDefault()
        console.log(text,email);               
        let user={
            username:text,
            mail:email,
        }
      nav('/display',{state:user})

        
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input onChange={(e)=>settext(e.target.value)}></input>
      <input onChange={(e)=>setemail(e.target.value)}></input>
      
        <input type="radio" name='course' checked={course==="MERN"} value="MERN" onChange={(e) => setcourse(e.target.value)}></input>
        <label>MERN</label>
        <br></br>
         <input type="radio" name='course' checked={course==="Python"} value="Python" onChange={(e) => setcourse(e.target.value)}></input>
        <label>Python</label>
          <input type='checkbox' checked={isneed} onChange={(e) => setisneed(e.target.checked)}></input>
        <label>Do you need placement?</label>
      <button>Submit</button>
      </form>
    </div>
  );
}

export default Formexample;
