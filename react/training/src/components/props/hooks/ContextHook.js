import React, { createContext, useState } from 'react'
import ContextChild from './ContextChild'

export const userContext = createContext()
function ContextHook() {
const [num,setNum] = useState(5)
  return (
    <userContext.Provider value={num}>
    <div> 
        <h1>parent component</h1>
        <input type='text' onChange={(e) => setNum(e.target.value)} />
        <button onClick={()=>setNum("light")}>change</button>
      <ContextChild  />
    </div>
    </userContext.Provider>
  )
}

export default ContextHook
