import React, { useState } from 'react'

const Counterr = () => {

    const [count, setCount]=useState(100)

    const [size,setSize]=useState(10)

    
  return (
    <div>

        <button onClick={()=>setCount(count+1)}>+</button>
      <p>This is counter {count}</p>

              <button onClick={()=>setCount(count-5)}>-</button>
              

              <p style={{fontSize:`${size}px`}}>Hello praveen</p>
               <button onClick={()=>setSize(size+5)}>+</button>                  

    </div>
  )
}

export default Counterr
