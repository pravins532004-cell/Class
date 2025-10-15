import React from 'react'
import { useState } from 'react'

function Useexample() {
  const [isshow, setisshow] = useState("hello")
  const [bgcolor, setbgcolor] = useState()
  const [but, setbut] = useState()
  const [count, setcount] = useState(0)
  const [text, settext] = useState()



  return (
    <div >
      <button onClick={() => setisshow("good bye")}>show</button>
      {isshow}


      <p>{bgcolor}</p>
      <button style={{ backgroundColor: bgcolor }} onClick={() => setbgcolor("red")}>red</button>

      <p>{but}</p>
      <button style={{ backgroundColor: but }} onClick={() => setbut("blue")}>blue</button>

      <p>{count}</p>
      <button onClick={() => setcount(count + 1)}>+</button>
      <p>{text}</p>
      <input type='text' onChange={(event) => settext(event.target.value)}></input>

   




    </div >

  )
}

export default Useexample
