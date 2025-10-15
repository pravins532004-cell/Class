import React, { useState } from 'react'
import { Button } from 'react-bootstrap'

const UseStat = () => {
    const [count,setCount]=useState(0)

    const [theme,setTheme]=useState(true)

    const [isShow,setIsShow]=useState(true)
  return (
  
    <div style={{backgroundColor:theme?'gray':'red'}}>
        <button onClick={()=>setTheme(!theme)}>Change bg</button>

        <Button onClick={()=>setCount(count+1)}>+</Button>
        <p >{count}</p>
          <Button onClick={()=>setCount(count-1)}>-</Button>
      
{
    isShow && <p >hello praveen</p> 
}
<Button onClick={()=>setIsShow(!isShow)}>{isShow?'hide':'show'}</Button>
       
    </div>
  )
}

export default UseStat
