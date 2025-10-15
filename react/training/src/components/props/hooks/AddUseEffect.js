import React, { useEffect, useState } from 'react'

function AddUseEffect() {
    const [num, setNum] = useState()
    const [num2, setNum2] = useState()
    const [res, setRes] = useState()

    function handleAdd(){
        setRes(Number(num)+Number(num2))

    }
    useEffect(handleAdd,[num,num2])
  return (
    <div>
        <input type='text'  onChange={(e) => setNum(e.target.value)}></input>
        <input type='text'  onChange={(e) => setNum2(e.target.value)}></input>
        <button onClick={handleAdd}>add</button>
        {res}
    </div>
  )
}

export default AddUseEffect
                                                                                           