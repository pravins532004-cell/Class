import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function FormsExample() {
    const [userName, setUserName] = useState()
    const [mail, setMail] = useState()
    const [gender, setGender] = useState()
    const [course, setCourse] = useState()
    const [isNeed, setIsNeed] = useState(true)

    let nav = useNavigate()

    function handleSubmit(e){ 
        e.preventDefault()
        console.log(userName,mail,gender);
        let user ={
            userName:userName,
        email:mail,
        gen:gender,
        course:course,
        placement:isNeed
        }
        alert("form submitted")
    //  let x=   window.confirm("do u want to save?")
    //  let y = prompt("enter the reason")
    //  console.log(x,y);
     
        nav("/display",{state:user})
        

    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' onChange={(e) => setUserName(e.target.value)}></input>
        <input type='text' onChange={(e) => setMail(e.target.value)}></input>
        <select onChange={(e) => setGender(e.target.value)}>
            <option>male</option>
            <option>female</option>
            <option>others</option>
        </select>
        <br></br>
        <input type="radio" name='course' checked={course==="MERN"} value="MERN" onChange={(e) => setCourse(e.target.value)}></input>
        <label>MERN</label>
        <br></br>
         <input type="radio" name='course' checked={course==="Python"} value="Python" onChange={(e) => setCourse(e.target.value)}></input>
        <label>Python</label>
        <br></br>
        <input type='checkbox' checked={isNeed} onChange={(e) => setIsNeed(e.target.checked)}></input>
        <label>Do you need placement?</label>
        <button>submit</button>  
      </form>
      
    </div>
  )
}

export default FormsExample
