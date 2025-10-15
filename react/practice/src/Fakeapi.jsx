import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Fakeapi() {
  const [fake, setfake] = useState()

  function getfake() {
    axios.get("https://fakestoreapi.com/products")
      .then(Response => {
        console.log(Response.data);
        setfake(Response.data)

      })
  }
  useEffect(getfake, [])
  return (
    <div>
      <Row>

        {fake && fake.map(i => (
          <Col lg={3} >

            <Card style={{ width: '18rem', }} >
              <Card.Img variant="top" src={i.image} />
              <Card.Body>
                <Card.Title>{i.title}</Card.Title>
                <h4>{i.category}</h4>
                <Card.Text>
                  {i.description}
                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
              </Card.Body>
            </Card>

          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Fakeapi
