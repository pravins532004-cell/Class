import React, { useEffect } from 'react';
import { useState } from 'react';

const Useeffect = () => {
    const[count,setcount]=useState(0)
    const[text,settext]=useState()
    const[toggle,settoggle]=useState(true)
    const[time,settime]=useState(10)                 
               
                                                                                                            
    function handleToggle(e){
     e.preventDefault()
     console.log(settoggle);    
    }
    

    useEffect(()=>{
    console.log('Component Mounted');
    console.log(`Count:${count}`);
    console.log('Input value:',text);
    alert('toggle state :',toggle);
    if( time > 5){
        console.log(`Counter is greater than 5:${time}`);
    }

    },[count],[text],[toggle],[time]);

    
 
  return (
    <div>
      <h1>Hello,React</h1>

      <h1>Counter:{count}</h1>

      <button onClick={()=>setcount(count+1)}>Icrement</button>

      <h1>{text}</h1>
      <input type='text' value={text} onChange={(e)=>settext(e.target.value)}></input>

      <button onClick={handleToggle}>Toggle(Current:{toggle?'true':'False'})</button>

      <h1>Count:{time}</h1>
      <button onClick={()=>settime(prev=>prev+1)}>Increment</button>

    </div>
  );
}

export default Useeffect;
