import axios from 'axios'
import React from 'react'
import { useState } from 'react'


function UsePost() {
    const[text,settext]=useState({
        categoryId:1,
        createdBy:1
    })
    function handleChange(e){
        settext({...text,[e.target.name]:e.target.value})
    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(text);
        
        axios.post("http://208.109.34.247:8012/Category/InsertCategory",text)
        .then(Response=>console.log(Response.data)
                 
        )
        settext({
            category:"",
            description:""
        })
        alert("data saved")
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text'name='category' value={text.category} onChange={handleChange}></input>
         <input type='text'name='description' value={text.description} onChange={handleChange}></input>
         
         <button>Submit</button>
      </form>
    </div>
  )
}

export default UsePost
