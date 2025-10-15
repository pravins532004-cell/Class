import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import DataTable from 'react-data-table-component'

function Useget() {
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
    }
  ]

  return (
    <div>
      <DataTable 
      columns={colums}
    data={list}
/>
    </div>
  )
}

export default Useget
