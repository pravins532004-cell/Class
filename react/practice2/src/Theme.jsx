
import { useState } from 'react';

const Theme = () => {
      const [theme, setTheme] = useState(localStorage.getItem("theme"))
    
  
      function changeTheme(){
          let th = (theme==="light")?"dark":"light"
      setTheme(th) 
      localStorage.setItem("theme",th)  
      
      }
  return (
        <div className={theme}>
      
      <button onClick={changeTheme}>change theme</button>
      {theme} --- {localStorage.getItem("theme") || ""}
    </div>
    
  );
}

export default Theme;

