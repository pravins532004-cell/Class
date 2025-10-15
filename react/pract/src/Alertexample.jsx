import { useState } from "react"


const Alertexample = () => {
    const[name,setname]=useState()
    const[password,setpassword]=useState()

   function handleSubmit(e){ 
    e.preventDefault()
    if((name==="praveen" && password==="2005")){
      alert(`Welcome ${name}`)
    }
    else{
    alert("Invalid user")
   }
}
  return (
    <div> 
      <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e)=>setname(e.target.value)}></input>
        <input type="password" value={password} onChange={(e)=>setpassword(e.target.value)}></input>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Alertexample
