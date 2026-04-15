import React from "react";
import { TiSocialFacebook } from "react-icons/ti";
import { IoLogoTwitter } from "react-icons/io5";
import { SlSocialInstagram } from "react-icons/sl";


export default function Footer() {
    return(
        <>
<div class="mainFooterDiv">
  <div class="footer1">
    <p className="contactinfo">CONTACT INFO</p>
    <p className="address">ADDRESS:</p>
    <p className="street">1234 Street Name, City, England</p>
    <p className="address">PHONE:</p>
    <p className="street">(123) 456-7890</p>
    <p className="address">EMAIL:</p>
    <p className="street">mail@example.com</p>
    <p className="address">Working Days/Hours:</p>
    <p className="street">Mon - Sun / 9:00AM - 8:00PM</p>
    <div className="icons">
        <div className="innerIcons one">
           <TiSocialFacebook />

        </div>
        <div className="innerIcons two">
            <IoLogoTwitter />

        </div>
        <div className="innerIcons three">
            <SlSocialInstagram />

        </div>


    </div>
  </div>
  <div class="footerRight">
    <div class="footer2">
             <div className="f2inside">
            <p>SUBSCRIBE NEWSLETTER</p>
        </div> 
        <div className="f2inside1">
            <div className="newsletter">
                <p className="newslettertxt">Get all the latest information on Events, Sales and Offers. Sign up for newsletter today.</p>
            </div>
            <div className="newsletter">
               <div class="input-wrapper">
  <input type="text" placeholder="Email Address" />
  <button>SUBSCRIBE</button>
</div>
            </div>

        </div> 
{/* <hr /> */}
    </div>
    <div class="footer3">
        {/* <div className="services">
            <p>CUSTOMER SERVICE</p>
            <p>ABOUT US</p>
        </div>
        <div className="servicetxtdiv">
        <div className="serviceTxt">
           <div className="serviceInner">
            <p>About Us</p>
            <p>Contact Us</p>
            <p>My Account</p>
           </div>
           <div className="serviceInner">
            <p>Orders History</p>
            <p>Advanced Search</p>
            <p>Login</p>
           </div>

        </div>
        
         <div className="serviceTxt">
           <div className="serviceInner">
            <p>Super Fast Html Template</p>
            <p>1st Fully working Ajax Theme</p>
            <p>33 Unique Shop Layouts</p>
           </div>
           <div className="serviceInner">
            <p>Powerful Admin Panel</p>
            <p>Mobile & Retina Optimized</p>
           </div>

        </div>


      {/* <div className="serviceTxt">
            <p>Orders History</p>
            <p>Advanced Search</p>
            <p>Login</p>
        </div> */}

        {/* <div className="serviceTxt">
            <p>Orders History</p>
            <p>Advanced Search</p>
            <p>Login</p>
        </div>   */}
{/* </div> */} 


<div className="footer3Sec1">
    <label className="custmerTxtt">CUSTOMER SERVICE</label>
    <div className="footerInfoDiv">
    <div className="footerDivInfo">
        <p>About Us</p>
        <p>Contact Us</p>
        <p>My Account</p>
    </div>
    <div className="footerDivInfo">
        <p>Orders History</p>
        <p>Advanced Check</p>
        <p>Login</p>
    </div>
</div>
</div>
<div className="footer3Sec1">
    <label className="custmerTxtt">ABOUT US</label>
    <div className="footerInfoDiv">
    <div className="footerDivInfo">
        <p>Super Fast Html Template</p>
        <p>1st Fully Working Ajax </p>
        <p>33 Unique Shop Layouts</p>
    </div>
    <div className="footerDivInfo">
        <p>Powerful Admin Pannel</p>
        <p>Mobile and retina Optimized</p>
    </div>
</div>
</div>



    </div>
  </div>

</div>
<hr style={{width:'88%',margin:'20px auto'}}/>
</>

    )
}