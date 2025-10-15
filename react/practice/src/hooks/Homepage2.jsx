import React from 'react'
import { Link } from 'react-router-dom'

const Homepage2 = () => {
  return (
    <div>
     <h1>welcome page 2</h1>
      <Link to="/home3">
      <button>Homepage3</button>
      </Link>
    </div>
  )
}

export default Homepage2
