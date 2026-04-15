import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";


import Button from 'react-bootstrap/Button';
// import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Dropdown from "react-bootstrap/Dropdown";
export default function SecondNav() {
  const [show, setShow] = useState(false);

  const showDropdown = () => setShow(true);
  const hideDropdown = () => setShow(false);

  return (
    <>



{/*  */}
<div className="navbarOne"> 
 
<div className="navOne">
  <p className="navOneHeading">FREE Returns. Standard Shipping Orders $99+</p>
</div>
<div className="navOne navv">
  <label>My Account</label>
  <label>About Us</label>
  <label>Blog</label>
  <label>My WhishList</label>
  <label>Cart</label>
  <label>Login</label>
<label>
  <select style={{background:'transparent',border:'none'}}>
    <option>USD</option>
    <option>ESD</option>
    <option>INR</option>
  </select>
</label>

<label>
<Dropdown>
      <Dropdown.Toggle variant="transparent" style={{marginTop:'-7px',border:'none',fontSize:'13px'}}>
        <img src="./images/images.webp" alt="" width="20" className="me-2" />
        USA
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item>
          <img src="./images/fran.webp" alt="" width="20" className="me-2" />
          FRA
        </Dropdown.Item>
        <Dropdown.Item>
          <img src="./images/flag.jpg" alt="" width="20" className="me-2" />
          UK
        </Dropdown.Item>
        
      </Dropdown.Menu>
    </Dropdown>
</label>



    <div className="social-icons">
  <div className="icon-circle">
    <FaFacebookF style={{height:'12px',color:'gray'}}/>
  </div>
  <div className="icon-circle twitter">
    <FaTwitter style={{height:'12px',color:'gray'}}/>
  </div>
  <div className="icon-circle insta">
    <FaInstagram style={{height:'12px',color:'gray'}}/>
  </div>
</div>

</div>




</div>

  </>

  );
}





