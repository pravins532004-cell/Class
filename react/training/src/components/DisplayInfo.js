import React from 'react'
import { useLocation } from 'react-router-dom'

function DisplayInfo() {
    let location = useLocation()
    console.log(location);
    let info = location.state
    
  return (
    <div>
      {/* <h1>{info.userName}</h1>
      <h2>{info.email}</h2>
      <h3>{info.gen}</h3>
      <h3>{info.course}</h3>
      <h3>{info.placement?"need":"do nt need"}</h3> */}
      <h1>{localStorage.getItem("username")}</h1>
      <h1>{sessionStorage.getItem("user")}</h1>
      <h1>{localStorage.getItem("mail")}</h1>
    </div>
  )
}

export default DisplayInfo
