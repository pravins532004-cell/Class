
import { useState } from 'react';

const Counter = () => {
    const[value,setvalue]=useState()
    const[count,setcount]=useState(localStorage.getItem("Countervalue"))

    function handleStorage(){
        localStorage.setItem("My value",value);
        localStorage.setItem("Countervalue",count)
    }


  return (
    <div>
      <p>saved value:{localStorage.getItem("My value")}</p>
      <input type='text' value={value} onChange={(e)=>setvalue(e.target.value)}></input>
      <button onClick={handleStorage}>save</button>

      <h1>Counter:{localStorage.getItem("Countervalue")}</h1>
      <button onClick={()=>setcount(count-1)}>-</button>
      <button onClick={()=>setcount(Number(count)+1)}>+</button>
      <button onClick={handleStorage}>save</button>
      {count}
    </div>
  );
}

export default Counter;             
