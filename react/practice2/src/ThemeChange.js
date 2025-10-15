import React, { useState } from 'react'
import "./App.css"

function ThemeChange() {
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
  )
}

export default ThemeChange
