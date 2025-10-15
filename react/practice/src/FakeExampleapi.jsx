import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function FakeExampleapi() {
    const[rest,setrest]=useState([])
    
    function getrest(){
        axios.get("https://dummyjson.com/products")
        .then(Response=>{
            console.log(Response.data);
            setrest(Response.data.products)
        })
    }
    useEffect(getrest,[])
  return (
    <div>
     {rest.map(i=>( 
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={i.images}/>
      <Card.Body>
        <Card.Title>{i.id}</Card.Title>
        <h3>{i.title}</h3>
        <Card.Text>
         <h3>{i.price}</h3>
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
     ))}    
    </div>
  )
}

export default FakeExampleapi

