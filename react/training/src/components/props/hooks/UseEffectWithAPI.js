import axios from 'axios'
import React, { useEffect, useState } from 'react'

function UseEffectWithAPI() {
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
  return (
    
    <div>
      {todos.map(i => (
        <li>{i.id}---{i.title}</li>
      ))}
    </div>           
  )
}

export default UseEffectWithAPI

//npm install axios
// axios is used to convert json to js and js to json
