import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Submission = () => {
    const[name,setname]=useState()
    const[email,setemail]=useState()
    const[pass,setpass]=useState()
    const[confirm,setconfrim]=useState()

    let nav=useNavigate()
     
    function handleSubmit(e){
        e.preventDefault()
        if (!(pass===confirm)){
          alert("password should same")
        }
        else{
        console.log(name,email,pass,confirm);
        let user={
            name:name,
            email:email,
            pass:pass,
            confrim:confirm,

        }
        alert("form submitted")
        // let x=window.confirm("do u want to save")
        // let y=prompt("enter the reason")
        // console.log(x,y);
        
        nav("/display",{state:user})
      }
        
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input onChange={(e)=>setname(e.target.value)}></input>
        <input onChange={(e)=>setemail(e.target.value)}></input>
        <input onChange={(e)=>setpass(e.target.value)}></input>
        <input onChange={(e)=>setconfrim(e.target.value)}></input>
        <button>Submit</button>

      </form>
    </div>
  );
}

export default Submission;


