import React, { useState } from 'react'

const Counter = () => {
    let [count,setcount]=useState(5)

    let [size,setsize]=useState(10)
    
    
  return (
    <div>

        <button onClick={()=>setcount(count+1)}>+</button>
     
      <p>hello{count}</p>
      <button onClick={()=>setcount(count-2)}>-</button>

      <p style={{fontSize:`${size}px`}}>This is react{size}</p>
        <button onClick={()=>setsize(size+5)}>+</button>
        <button onClick={()=>setsize(size-5)}>-</button>

      
    </div>
  )
}

export default Counter
