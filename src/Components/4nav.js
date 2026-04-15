import React from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

export default function FourthNav() {
    return(
      //    <Navbar data-bs-theme="dark" className="navbaar">
      //   <Container>
      //     <Navbar.Brand href="#home" className="lies">HOME</Navbar.Brand>
      //     <Nav className="me-auto">
      //       <Nav.Link href="#home" className="lies">CATEGORIES</Nav.Link>
      //       <Nav.Link href="#features" className="lies">PRODUCTS</Nav.Link>
      //       <Nav.Link href="#pricing" className="lies">PAGES</Nav.Link>
      //       <Nav.Link href="#pricing" className="lies">BLOG</Nav.Link>
      //       <Nav.Link href="#pricing" className="lies">ELEMENTS</Nav.Link>
      //       <Nav.Link href="#pricing" className="lies">CONTACT US</Nav.Link>

      //     </Nav>
      //     <Nav className="me-auto end">
      //       <Nav.Link href="#home" className="lies end">SPECIAL OFFER!</Nav.Link>
      //       <Nav.Link href="#features" className="lies end">BUY PORTO!</Nav.Link>
            

      //     </Nav>
      //   </Container>
      // </Navbar>



      <Navbar data-bs-theme="dark" className="navbaar">
  <Container>
    {/* Left block */}
    <div className="navLeft">
      <Navbar.Brand href="#home" className="lies">HOME</Navbar.Brand>
      <Nav className="me-auto navLinks">
        <Nav.Link href="#home" className="lies">CATEGORIES</Nav.Link>
        <Nav.Link href="#features" className="lies">PRODUCTS</Nav.Link>
        <Nav.Link href="#pricing" className="lies">PAGES</Nav.Link>
        <Nav.Link href="#pricing" className="lies">BLOG</Nav.Link>
        <Nav.Link href="#pricing" className="lies">ELEMENTS</Nav.Link>
        <Nav.Link href="#pricing" className="lies">CONTACT US</Nav.Link>
      </Nav>
    </div>

    {/* Right block */}
    <div className="navRight">
      <Nav className="me-auto end">
        <Nav.Link href="#home" className="lies end">SPECIAL OFFER!</Nav.Link>
        <Nav.Link href="#features" className="lies end">BUY PORTO!</Nav.Link>
      </Nav>
    </div>
  </Container>
</Navbar>

    )
}