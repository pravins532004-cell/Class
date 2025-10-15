import axios from 'axios'
import { useState } from 'react'


function Usepostexample() {
    const[page,setpage]=useState({
        employeeId:0,
        createdBy:1,
    })
    function handlechange(e){
        setpage({...page,[e.target.name]:e.target.value})
    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(page);
        
        axios.post("http://208.109.34.247:8012/Employee/InsertEmployee",page)
        .then(Response=>console.log(Response.data)
        )
        setpage({
            employeeName:"",
            mobile:"",
            userName:"",
            password:"",
            confrimPassword:"",
            deviceId:"",
        })
        alert("Data saved")
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' placeholder='Employee Name' name='employeeName' value={page.employeeName} onChange={handlechange}></input>
        <input type='text'  placeholder='Mobile no'name='mobile' value={page.mobile} onChange={handlechange}></input>  
        <input type='text'  placeholder='Username'name='userName' value={page.userName} onChange={handlechange}></input>
        <input type='text'  placeholder='Password'name='password' value={page.password} onChange={handlechange}></input>
        <input type='text' placeholder='Confrim password' name='confrimPassword' value={page.confrimPassword} onChange={handlechange}></input>
        <input type='text' placeholder='Device id' name='deviceId' value={page.deviceId} onChange={handlechange}></input>
         <button>Submit</button>   
      </form>
    </div>
  )
}

export default Usepostexample
