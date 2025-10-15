import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'

function Category() {
    const [data, setData] = useState({
        categoryID:0,
        category:"",
        createdBy:1
    })

    function hanleChange(e){
            setData({...data, [e.target.name]:e.target.value})
    } 
    
    function handleSubmit(e){
        e.preventDefault()
        axios.post("http://208.109.34.247:8012/Category/InsertCategory",data)
        .then(res => console.log(res.data)
        )
        setData({
            category:"",
            description:""
        })
        getcategorie()
        alert("data saved")
    }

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
    },
     {
      name:"Actions",
      selector: row => <button onClick={() => handleEdit(row)}>Edit</button>
    }
  ]

  function handleDelete(id){
    console.log(id);
    
    let reason = prompt("enter the reason")
    axios.post("http://208.109.34.247:8012/Category/RemoveCategory",{
      categoryId:id,
      removedRemarks:reason,
      createdBy:1
    })
    .then(res => console.log(res.data)
    )
    alert("deleted")
    getcategorie()

    
  }

  function handleEdit(catInfo){
    console.log(catInfo);
    setData({...catInfo})
    // setData({
    //   categoryId:catInfo.categoryId
    // })
    

  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' name='category' value={data.category} onChange={hanleChange}></input>
         <input type='text' name='description' value={data.description} onChange={hanleChange}></input>
         <button>submit</button>
      </form>

          <DataTable
      columns={colums}
    data={list}
/>
    </div>
  )
}

export default Category
