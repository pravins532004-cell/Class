import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function DataTableExample() {
    const [todos, setTodos] = useState([])
        function getTodos(){
        //     fetch('https://jsonplaceholder.typicode.com/todos/1')
        //   .then(response => response.json())
        //   .then(json => console.log(json))
        axios.get("https://jsonplaceholder.typicode.com/todos")
        .then(res => {
            console.log(res.data);
            setTodos(res.data)
            
        })
        }
        useEffect(getTodos,[])


        const cols = [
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
      columns={cols}
      data={todos}
      pagination
      paginationPerPage={5}
      paginationRowsPerPageOptions={[7,14,21]}
      selectableRows
      selectableRowsHighlight
      highlightOnHover
      />
    </div>
  )
}

export default DataTableExample
//npm i react-data-table-component
