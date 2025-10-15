import React from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import img from '../src/Component/img1.png';
import './App.css'

const facebookLoginPage = () => {
  return (

    <div>

      
      <Row className='item'>
     
        
           <Col lg={6}  className='c1'><br></br>
          <h1>UnGraduation</h1>   
          <img src={img} alt='y'/>
            
          </Col>
          <Col lg={6} className='c2'>
          
          <h1>Login</h1>
          <p>Login and Start Learning Now</p>
          <input type="text" placeholder='Username'></input>
          <br></br>
          <br></br>
          <input type="text" placeholder='Password'></input><br></br>
          <p>Forgot Password</p>
          <button>Login</button>
          <p>Already have an Account</p>
       
          
          
          </Col>
           </Row>
          
   
     

      
     
     
</div>
      

        
  )
}    
    
export default facebookLoginPage;
