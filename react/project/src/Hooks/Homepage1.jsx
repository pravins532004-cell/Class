import React from 'react';
import { Link, useNavigation } from 'react-router-dom';

const Homepage1 = () => {
  let nav=useNavigation()
  function handleNavigation(){
    nav("/navigation")
  }
  return (
    <div>
      <h1>create</h1>
     <Link><button onClick={handleNavigation}></button></Link>
   
     

    </div>
  );
}

export default Homepage1;
