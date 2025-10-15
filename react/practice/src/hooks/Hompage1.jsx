
import React from 'react'
import { Link } from 'react-router-dom'

const Hompage1 = () => {
  return (
    <div>
      <h1>Homepage1</h1>
      <Link to="/home2">
      <button>Homepage2</button>
      </Link>
      
     
    </div>
  )
}

export default Hompage1
