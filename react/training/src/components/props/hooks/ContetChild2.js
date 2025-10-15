import React, { useContext } from 'react'
import { userContext } from './ContextHook'

function ContetChild2() {
    const n = useContext(userContext)
  return (
    <div>
      <h1>Child component 2</h1>
      {n}
    </div>
  )
}

export default ContetChild2
