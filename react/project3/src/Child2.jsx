import React, { useContext } from 'react'
import { userContext } from './UseContext'

function Child2() {
    const n =useContext(userContext)
  return (
    <div>
      <h1>Child 2</h1>
      {n}
    </div>
  )
}

export default Child2
