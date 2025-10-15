import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import DataTable from 'react-data-table-component'

function Usegetexample() {
  const[page,setpage]=useState()

  function getExample(){
    axios.get("http://208.109.34.247:8012/Employee/GetAllEmployeeDetails")
    .then(Response=>{
      console.log(Response.data);
      setpage(Response.data.employeeList)
    })
  }
  useEffect(getExample,[])

  const colum=[

    {
      name:"employeeName",
      selector:row=>row.employeeName
    },
     {
      name:"mobile",
      selector:row=>row.mobile
    },
     {
      name:"userName",
      selector:row=>row.userName
    },
    {
      name:"password",
      selector:row=>row.password
    },
    {
      name:"confrimpassword",
      selector:row=>row.confrimpassword
    },

    {
      name:"deviceId",
      selector:row=>row.deviceId
    }
  ]
  return (
    <div>
      <DataTable
      columns={colum}
      data={page}
      />
    </div>
  )
}

export default Usegetexample
