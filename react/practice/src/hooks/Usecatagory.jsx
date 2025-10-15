import axios from 'axios'
import React from 'react'
import { useState } from 'react'

function Usecatagory() {
    const[data,setdata]=useState({
        categoryId: 0,
          createdBy: 1     
    })

    function handleChange(e){
      setdata({...data,[e.target.name]:e.target.value})
    }

    function handleSubmit(e){
      e.preventDefault()
      axios.post("http://208.109.34.247:8012/Category/InsertCategory",data)
      .then(Response=>console.log(Response.data)

      )
      setdata({
        removedRemarks:""
      })
      alert("data saved")
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' name='category' value={data.category} onChange={handleChange}></input>
        <button>Submit</button>
        </form>      
    </div>
  )
}

export default Usecatagory
