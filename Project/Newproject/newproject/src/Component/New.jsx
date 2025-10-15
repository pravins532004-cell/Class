import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../Component/New.css';
import logo from '../Component/images/logo-01.svg';
import Carousel from 'react-bootstrap/Carousel';
import img from '../Component/images/banner.jpg';
import s3 from '../Component/images/slide3.webp';
import img1 from '../Component/images/img1.webp';
import img2 from '../Component/images/img2.webp';
import img3 from '../Component/images/img3.webp';
import img4 from '../Component/images/img4.webp';
import img5 from '../Component/images/img5.webp';
import img6 from '../Component/images/img6.webp';
import b1 from '../Component/images/b1.jpg';
import b2 from '../Component/images/b2.jpg';
import b3 from '../Component/images/b3.jpg';
import b4 from '../Component/images/b4.jpg';
import b5 from '../Component/images/b5.jpg';
import b6 from '../Component/images/b6.jpg';
import { FaArrowRight } from "react-icons/fa";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { AiTwotoneFire } from "react-icons/ai";
import { BiSolidOffer } from "react-icons/bi";
import { TbClock24 } from "react-icons/tb";
import { MdContactPhone } from "react-icons/md";


const New = () => {
  return (
    <div>
      <Row>
        <Col lg={2} className='c1'>
          <img src={logo} alt='im'></img>
        </Col>
        <Col lg={10} className='c2'>
          <Row>
            <Col lg={2}>
              <h3>Home</h3>
            </Col>
            <Col lg={2}>
              <h3>About</h3>
            </Col>
            <Col lg={2}>
              <h3>Shop</h3>
            </Col>
            <Col lg={2}>
              <h3>Vendors</h3>
            </Col>
            <Col lg={2}>
              <h3>Pages</h3>
            </Col>
            <Col lg={2}>
              <h3>Block</h3>
            </Col>

          </Row>

        </Col>


      </Row>
      <Row>
        <Col lg={12}> <Carousel>
          <Carousel.Item interval={500}>
            <img className='Slide1' src={img} alt='y' />
            <Carousel.Caption>
              <br></br>
              <button className='start'>Shop Now <FaArrowRight /></button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className='Slide2' src={s3} alt='y' />
            <Carousel.Caption>
              <br></br>
              <button className='start'>Shop Now <FaArrowRight /></button>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
        </Col>

      </Row>
      <Row>

        <Col lg={2} className='p1'>
          <div className='item-box1'>
            <img src={img1} alt='p1' />
            <p>Organic Vegetable</p>
          </div>
        </Col>

        <Col lg={2} className='p2'>
          <div className='item-box2'>
            <img src={img2} alt='p2' />
            <p>Organic Vegetable</p>
          </div>

        </Col>

        <Col lg={2} className='p3'>
          <div className='item-box3'>
            <img src={img3} alt='p3' />
            <p>Organic Vegetable</p>
          </div>
        </Col>

        <Col lg={2} className='p4'>
          <div className='item-box4'>
            <img src={img4} alt='p4' />
            <p>Organic Vegetable</p>
          </div>
        </Col>

        <Col lg={2} className='p5'>
          <div className='item-box5'>
            <img src={img5} alt='p5' />
            <p>Organic Vegetable</p>
          </div>
        </Col>


        <Col lg={2} className='p6'>
          <div className='item-box6'>
            <img src={img6} alt='p6' />
            <p>Organic Vegetable</p>
          </div>
        </Col>

      </Row>
      <br></br>


      <br></br>
      <Row>
        <Col lg={2} md={5} sm={2} className='b1'>
          <div className='item1'>
            <h6><RiMoneyDollarCircleLine className='icon' />Wide Assortment</h6>
            <p>Orders $50 or more</p>
          </div>
        </Col>

        <Col md={2} sm={5}   className='b2'>
          <div className='item2'>
            <h6><AiTwotoneFire className='icon' />Easy Return Policy</h6>
            <p>Orders $50 or more</p>
          </div>
        </Col>

        <Col md={2} sm={5} className='b3'>
          <div className='item3'>
            <h6><BiSolidOffer className='icon' />Best Prices & Offers</h6>
            <p>Orders $50 or more</p>
          </div>
        </Col>

        <Col md={2} sm={5}className='b4'>
          <div className='item4'>
            <h6> <RiMoneyDollarCircleLine className='icon' /> Support 24/7</h6>
            <p>Orders $50 or more</p>
          </div>
        </Col>

        <Col md={2} sm={5}  className='b5'>
          <div className='item5'>
            <h6><TbClock24 className='icon' />Best Prices & Offers</h6>
            <p>Orders $50 or more</p>
          </div>
        </Col>

      </Row>
      <br>
      </br>
      <br></br>
    
      <Row className='r3'>
        <h1>Top trending Products</h1>
        <br></br>
        <br></br>
        <Col md={4} xs={6} className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              < img src={b1} alt="b1" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Pestine Mellin Filid</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span> <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>


        <Col md={4}  xs={6} className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              <img src={b2} alt="b2" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Di Grano Tenero</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span>    <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>
        <Col md={4} xs={6}  className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              <img src={b3} alt="b3" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Mellin Grano Tenero</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span> <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>

      </Row>
      <Row>

        <Col md={4} xs={6} className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              <img src={b4} alt="b4" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Grano Tenero</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span> <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>


        <Col md={4}  xs={6}className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              <img src={b5} alt="b5" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Jack Froot</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span> <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>
        <Col md={4} xs={6} className='item'>
          <Row>
            <Col lg={6} className='item-img'>
              <img src={b6} alt="b6" />
            </Col>
            <Col lg={6} className='item-t'>
              <h5>Fresh mango</h5>
              <h6>500g Pack</h6>
              <span className='red'>$36.00</span> <span className='black'>$36.00</span>
            </Col>
          </Row>
        </Col>                                                                                          
        
      </Row>
               
      <Row>
        <Col lg={2} md={5} sm={2} >
          <div className='box1'>
            <h5>About Company</h5>
            <br></br>
            <p>Have Question? Call Us 24/7</p>
            <span className='no'> <MdContactPhone />+258 3692 2569</span>
            <br></br>
            <br></br>
            <h8>Monday - Friday:8:00am - 6:00pm</h8>

            <h8>Saturday: 8:00am - 6:00pm</h8>

            <h8>Sunday: Service Close.</h8>

          </div>
        </Col>

        <Col lg={2}>
          <div className='box2'>
            <h5>Our Stores</h5>
            <br></br>
            <p><h7>Delivery Information</h7>
              <br></br>
              <h7>Privacy Policy</h7>
              <br></br>
              <h7>Terms & Conditions</h7>
              <br></br>
              <h7>Support Center</h7>
              <br></br>
              <h7>Careers.</h7></p>
          </div>

        </Col>

        <Col lg={2} md={5} sm={2} >
          <div className='box3'>
            <h5>Shop Categories</h5>
            <br></br>
            <p><h7>Contact Us</h7>
              <br></br>
              <h7>Information</h7>
              <br></br>
              <h7>About Us</h7>
              <br></br>
              <h7>Careers</h7>
              <br></br>
              <h7>Nest Stories.</h7></p>
          </div>
        </Col>

        <Col lg={2} >
          <div className='box4'>
            <h5>Useful Links</h5>
            <br></br>
            <p><h7>Cancellation & Returns</h7>
              <br></br>
              <h7>Report Infringement</h7>
              <br></br>
              <h7>Payments</h7>
              <br></br>
              <h7>Shipping</h7>
              <br></br>
              <h7>FAQ.</h7></p>
          </div>
        </Col>
 <Col lg={2} md={5} sm={2} >
          <div className='box5'>
            <h5>Our Newsletter</h5>
            <br></br>
            <p><h7>Subscribe to the mailing list to receive updates one
              the new arrivals and other discounts.</h7></p>
            <h7>Your email address</h7>
            <button className='no'>Subscribe</button>
            <h7>I would like to recive news and special offer</h7>

       

          </div>
        </Col>


      </Row>









    </div >
  );
}

export default New;
