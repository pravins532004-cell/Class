import React, { useState } from 'react'

function StateExample() {
    // useState is a hook. it is used to manage the state values
    // syntax: const[state, setState] = useState(initialValue)
    // setState is used to update the value of state
    const [x, setX] = useState(100)
    const [data, setData] = useState()
    const [res, setRes] = useState()
    
    
    function fact(){
        let f=1
        for(let i=1;i<=data;i++){
            f=f*i
        }
        setRes(f)
    }
    
  return (
    <div>
        <button onClick={() => setX(129)}>click</button>
         {x}
        <h1>getting inputs from user</h1>
        <input type='text' onChange={(event) => setData(event.target.value)}></input>
        <button onClick={fact}>get factorial</button>
       number is {data}

     <p> factorial is {res}</p>
     
     
    </div>
  )
}

export default StateExample
