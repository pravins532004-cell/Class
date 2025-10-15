import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function HomePage() {

  let nav = useNavigate()

  function handleNavigate(){
    
    nav("/navigate")

  }

  return (
    <div>
      <h1> ths is home page</h1>

      <Link to="/routing">
      
      <button>Routing</button></Link>

      <br></br>

      <Link to="/counter">
      <li>counter</li>
      </Link>

      <button onClick={handleNavigate}>click to navigate</button>
    </div>
  )
}

export default HomePage
