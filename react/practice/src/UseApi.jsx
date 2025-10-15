import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

function UseApi() {
    const [todos, settodos] = useState([])

    function gettodos() {

        console.log("Triggered ")
        axios.get("https://jsonplaceholder.typicode.com/todos") 
            .then(res => {
                console.log("data", res.data)
                settodos(res.data)
            })
    }

    useEffect(gettodos, [])

    return (
        <div>
            <h1>{todos.map(i => (
                <li>{i.id}---{i.title}</li>
            ))}</h1>
        </div>
    );
}

export default UseApi;
