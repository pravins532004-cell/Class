import React, { useContext } from 'react'
import ContetChild2 from './ContetChild2'
import { userContext } from './ContextHook'

function ContextChild() {
    const n = useContext(userContext)
  return (
    <div>
        <h1>Child 1</h1>
        {n}
      <ContetChild2 />
          </div>
  )
}

export default ContextChild
