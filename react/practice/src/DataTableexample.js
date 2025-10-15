import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'

function DataTableexample() {
     const [todos, setTodos] = useState([])
        function getTodos(){

        axios.get("https://jsonplaceholder.typicode.com/todos")
        .then(res => {
            console.log(res.data);
            setTodos(res.data)
            
        })
        }
        useEffect(getTodos,[])


        const colum = [
            {
                name:"ID",
                selector: row => row.id
            },
            {
                name:"Title",
                selector: row => row.title
            }
        ]


  return (
    <div>
        <DataTable
        columns={colum}
        data={todos}
        pagination
        paginationPerPage={20}
        paginationRowsPerPageOptions={[10,20,30]}
        selectableRows
        selectableRowsHighlight
        highlightOnHover
        
        />
      
    </div>
  )
}

export default DataTableexample
