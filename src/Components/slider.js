import React from "react";
import { Carousel, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function HeroCarousel() {
  return (
    






 <Carousel fade interval={4000} className="slider">
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="./images/slide-1.jpg"
          alt="First slide"
          style={{ height: "57vh"}}
        />

        <div className="carousel-caption d-flex flex-column align-items-start h-100 text-start">
          <h6 className="slidertext">Find the Boundaries. Push Through!</h6>
          <p className="sliderHeading">Jeans Sale</p>
          <p className="upText">up</p>
          <label className="offtext">80% OFF</label>
          <p className="upText to">to</p>
          <div className="startTxt">
                      <p className="startingTxt">STARTING AT</p>
<div className="div199">
  <label style={{fontSize:'12px',color:'white'}}>$</label>
  <label className="oneninetynineTxt">199</label>
  <label className="ninetynineTxt">99</label>

</div>
            <Button className="shopBtn">SHOP NOW!</Button>

          </div>





        </div>





      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="./images/slide-2.jpg"
          alt="Second slide"
          style={{height: "57vh"}}
        />



<div className="carousel-caption d-flex flex-column align-items-start h-100 text-start">
          <p className="slidertext txt">Women's Business Fashion</p>
          <p className="upText">up</p>
          <label className="offtext">60% OFF</label>
          <p className="upText to">to</p>
          <div className="startTxt">
                      <p className="startingTxt">STARTING AT</p>
<div className="div29">
  <label style={{fontSize:'12px',fontWeight:'bold'}}>$</label>
  <label className="twentyNine">29</label>
  <label clas>99</label>

</div>
            <Button className="shopBtn">SHOP NOW!</Button>

          </div>





        </div>




      </Carousel.Item>
    </Carousel>


    // <Carousel fade interval={4000} className="slider">
    //   {/* First Slide */}
    //   <Carousel.Item>
    //     <div className="container py-5">
    //       <div className="row align-items-center">
    //         {/* Left side - Text */}
    //         <div className="col-lg-6 col-md-12 text-start">
    //           <h6 className="slidertext">Find the Boundaries. Push Through!</h6>
    //           <p className="sliderHeading">Jeans Sale</p>
    //           <p className="upText">up</p>
    //           <label className="offtext">80% OFF</label>
    //           <p className="upText to">to</p>

    //           <div className="startTxt">
    //             <p className="startingTxt">STARTING AT</p>
    //             <div className="div199">
    //               <label style={{ fontSize: "12px", color: "white" }}>$</label>
    //               <label className="oneninetynineTxt">199</label>
    //               <label className="ninetynineTxt">99</label>
    //             </div>
    //             <Button className="shopBtn">SHOP NOW!</Button>
    //           </div>
    //         </div>

    //         {/* Right side - Image */}
    //         <div className="col-lg-6 col-md-12 text-center">
    //           <img
    //             className="img-fluid rounded"
    //             src="./images/slide-1.jpg"
    //             alt="First slide"
    //             style={{ maxHeight: "57vh", objectFit: "cover" }}
    //           />
    //         </div>
    //       </div>
    //     </div>
    //   </Carousel.Item>

    //   {/* Second Slide */}
    //   <Carousel.Item>
    //     <div className="container py-5">
    //       <div className="row align-items-center">
    //         {/* Left side - Text */}
    //         <div className="col-lg-6 col-md-12 text-start">
    //           <p className="slidertext txt">Women's Business Fashion</p>
    //           <p className="upText">up</p>
    //           <label className="offtext">60% OFF</label>
    //           <p className="upText to">to</p>

    //           <div className="startTxt">
    //             <p className="startingTxt">STARTING AT</p>
    //             <div className="div29">
    //               <label style={{ fontSize: "12px", fontWeight: "bold" }}>$</label>
    //               <label className="twentyNine">29</label>
    //               <label>.99</label>
    //             </div>
    //             <Button className="shopBtn">SHOP NOW!</Button>
    //           </div>
    //         </div>

    //         {/* Right side - Image */}
    //         <div className="col-lg-6 col-md-12 text-center">
    //           <img
    //             className="img-fluid rounded"
    //             src="./images/slide-2.jpg"
    //             alt="Second slide"
    //             style={{ maxHeight: "57vh", objectFit: "cover" }}
    //           />
    //         </div>
    //       </div>
    //     </div>
    //   </Carousel.Item>
    // </Carousel>
  );
}



 
