import React, { useState } from 'react'

const Stateexample = () => {
  const[num1,setnum1]=useState()
  const[num2,setnum2]=useState()
  const[sum,setsum]=useState()
  const[number,setnumber]=useState()
  const[result,setresult]=useState()
  const[birthyear,setbirthyear]=useState('')

 const age= new Date().getFullYear()-birthyear


  const check=()=>{
   const num=Number(number);
   if(isNaN(num)){
    setresult('please enter a valid number')
   }
   else{
    setresult(num%2 == 0 ? 'even':'odd')
   }
  }

  const Click=()=>{
     setsum(Number(num1)+Number(num2))
    };  
  
  return (
    <div>
      <div className='frm'>
        <p>{num1}</p>
      <input onChange={(Event)=>setnum1(Event.target.value)}></input>
      <p>{num2}</p>
      <input onChange={(Event)=>setnum2(Event.target.value)}></input>
      <p>Sum={sum}</p>
      <button onClick={Click}>Add</button>
      <p>{number}</p>
      </div>
      <input onChange={(Event)=>setnumber(Event.target.value)} placeholder='enter a number'/>
      <button onClick={check}>Check</button>
      <p>Result={result}</p>
      <p>Your age={birthyear?age:''}</p>
      <input type='number'value={birthyear} onChange={(Event)=>setbirthyear(Event.target.value)} placeholder='enter birth year'/>
    </div>
  )

}
export default Stateexample


