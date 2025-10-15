
import { useState } from 'react';

const Inputexample = () => {
    const[bgcolor,setbgcolor]=useState()
    const[color,setcolor]=useState()
  return (
    <div>
      <h1>{bgcolor}</h1>  
      <button style={{backgroundColor:bgcolor}} onClick={()=>setbgcolor("red")}>Red</button>
      <h1>{color}</h1>
      <button style={{backgroundColor:color}}onClick={()=>setcolor("Blue")}>blue</button>
      
    </div>
  );
}

export default Inputexample;
