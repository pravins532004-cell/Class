// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// const Formexample = () => {
//     const[text,settext]=useState()
//     const[email,setemail]=useState()
//     const[password,setpassword]=useState()
//     const[confrim,setconfrim]=useState()

//     let nav =useNavigate()
//   function handleSubmit(e){
//     e.preventDefault()
//     if(!(password===confrim)){
//       alert("password should be same")
//     }
//     else{
//     console.log(text,email,password,confrim);
//     let user ={
//       text:text,
//       email:email,
//       password:password,
//       confrim:confrim
//     }
// alert("Welcome")

// nav("/display",{state:user})

//   }


//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//           <input onChange={(e)=>settext(e.target.value)}></input>
//         <input onChange={(e)=>setemail(e.target.value)}></input>
//         <input onChange={(e)=>setpassword(e.target.value)}></input>
//         <input onChange={(e)=>setconfrim(e.target.value)}></input>
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default Formexample
