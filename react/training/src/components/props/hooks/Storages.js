import React from 'react'

function Storages() {
    function handleStorage(){
        localStorage.setItem("username","Praveen")
        sessionStorage.setItem("user","Praveen")
        localStorage.setItem("mail","praveen@gmail.com")

    }
  return (
    <div> 
      <button onClick={handleStorage}>click</button>
      {/* <button onClick={() => localStorage.removeItem("username")}>delete</button> */}
       <button onClick={() => localStorage.clear()}>delete</button> 
    </div>
  )
}

export default Storages
