import React, { createContext, useState } from 'react'
import Child1 from './Child1'

export const userContext=createContext()

function UseContext() {
    const[num,setnum]=useState(10)

  return (
    <userContext.Provider value={num}>
    <div>
     <h1>Parent Component</h1>
     <input type='text' onChange={(e)=>setnum(e.target.value)}></input>
     <button onClick={()=>setnum("DARK")}>Change</button>

      <Child1/>
    </div>
    </userContext.Provider>
  )
}

export default UseContext

