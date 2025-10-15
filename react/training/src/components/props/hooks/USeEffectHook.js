import React, { useEffect, useState } from 'react';

export default function USeEffectHook() {
// useeffect hook is used to manage life cycle or side effects of a component
// syn: useEffect(function,[])

const [num, setNum] = useState(0)
const [isClick, setIsClick] = useState(false)

useEffect(() => {
    console.log("executing...");
    
},[isClick,num])

  return (
    <div>
      <button onClick={() => setNum(num+1)}>inc</button>
      <button onClick={() => setIsClick(! isClick)}>change</button>
      {num}--{isClick.toString()}
    </div>
  );
}


// API - applicatio programming interface
// API means its like intemediater b/w frontend and backend
// eg: 'https://jsonplaceholder.typicode.com/todos/1
// base url :https://jsonplaceholder.typicode.com
// end points: /todos/1
// http methods: get => returns data
// post => to post or send some data
// put, patch => for editing
// delete => to delete a data
// to check apis we should use POSTMAN tool