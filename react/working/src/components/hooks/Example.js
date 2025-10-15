import React, { useState } from 'react'


const Example = () => {
  const[x, setx]=useState(50)
  const[value,setvalue]=useState()
  const[rest,setrest]=useState()
  const[isshow,setisshow]=useState("hello")
  

  function factorial(){
    let f=1
    for(let i=1;i<=rest;i++){
      f=f*1
  }
  setrest(f)
}
  return (
    <div>
      <p>hello{x}</p>
      <button onClick={()=>setx(20)}>add</button>
      <p>This is React{value}</p>
      <input type='text' onChange={(Event)=>setvalue(Event.target.value)}></input>
      <p>factorial is{rest}</p>
         
          <button onClick={()=>setisshow("good bye")}>show</button>
          {isshow}
     
    </div>
  )
}

export default Example

