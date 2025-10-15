import React from 'react';
import '../Component/New.css';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Flogo from '../Component/images/Flogo.png';

const New = () => {
  return (
    <div>
         <Row>
          <Col lg={6} md={12}  className='c1'>

          <div className='box1'>
              <Row>
                <Col lg={5} xs={12} md={5} className='img'> 
                <img src={Flogo} alt='Flogo' />
                </Col>
                <Col lg={7}  xs={12} md={7} className='text'><p>Enjoy every day,Every day gives something to you.</p> </Col>

              </Row>
          </div>

          </Col>

          <Col lg={6}  md={12} className='c2'>

          <div className='box2'>
              <Row>
                <Col lg={5} xs={12} md={5} className='img1'> 
                <img src={Flogo} alt='Flogo'/>
                </Col>
                <Col lg={7} xs={12} md={7} className='text1'> <p>Enjoy every day,Every day gives something to you.</p> </Col>

              </Row>
          </div>

          

       

          </Col>
        
         </Row>
       
    </div>
  );
}

export default New;
