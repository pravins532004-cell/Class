import React, { useContext } from 'react'
import Child2 from './Child2'
import { userContext } from './UseContext'

function Child1() {
    const n= useContext(userContext)
  return (
    <div>
      <h1>Child 1</h1>
      {n}
      <Child2/>
    </div>
  )
}

export default Child1
