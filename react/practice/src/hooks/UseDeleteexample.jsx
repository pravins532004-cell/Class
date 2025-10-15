import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react';
import DataTable from 'react-data-table-component';

function UseDeleteexample() {
  const[list,setlist]=useState()
   function getcategorie(){    
        axios.get("http://208.109.34.247:8012/Category/GetAllCategories")
        .then(Response=>{
            console.log(Response.data);
            setlist(Response.data.categoryList)       
        })
    }
    useEffect(getcategorie,[])

  const colums=[   
    {
        name:"Categoryid",
        selector:row=>row.categoryId
    },
    {
        name:"Category",
        selector:row=>row.category
    },
    {
        name:"Description",
        selector:row=>row.description
    },
    {
        name:"Createdby",
        selector:row=>row.createdBy
    },
    {
      name:"Actions",
      selector: row => <button onClick={() => handleDelete(row.categoryId)}>delete</button>
    }
    
  ]

  function handleDelete(id){
    console.log(id);
    
    let reason = prompt("Enter the Reason")
    axios.post("http://208.109.34.247:8012/Category/RemoveCategory",{
      categoryId:id,
      removedRemarks:reason,
      createdBy:1
    })
    .then(res => console.log(res.data)
    )
    alert("Deleted")
    getcategorie()

    
  }
  return (
    <div>
                <DataTable
      columns={colums}
    data={list}
/>
    </div>
  )
}

export default UseDeleteexample
