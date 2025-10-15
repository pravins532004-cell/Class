import React from 'react';
import { useLocation } from 'react-router-dom';

const Displayinfo = () => {
    let location =useLocation()
    console.log(location);
    let info=location.state

    
  return (
    <div>
      <h1>{localStorage.getItem("My value")}</h1>
      <h1>{localStorage.getItem("Countervalue")}</h1>
    </div>
  );
}

export default Displayinfo;


