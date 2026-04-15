import React from "react";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { MdOutlinePayment } from "react-icons/md";
import { GiReturnArrow } from "react-icons/gi";


export default function Purchases() {
    return(
        <>
        <div className="purchaseDiv">
            <div className="purchaseCards">
                <div className="headphones">
            <TfiHeadphoneAlt className="iconheadphone"/>
                </div>
               <div class="customertxt">
  <p>CUSTOMER SUPPORT</p>
  <p class="assistancetxt">Need Assistance?</p>
</div>
<div className="purchaseTxt">
    <p>We really care about you and your website as much as you do. Purchasing Porto or any other theme from us you get 100% free support.</p>
</div>

            </div>

{/* 2card */}

<div className="purchaseCards">
                <div className="headphones">
            <MdOutlinePayment className="iconheadphone"/>
                </div>
               <div class="customertxt">
  <p>SECURED PAYMENT</p>
  <p class="assistancetxt">Safe & Fast</p>
</div>
<div className="purchaseTxt">
    <p>With Porto you can customize the layout, colors and styles within only a few minutes. Start creating an amazing website right now!</p>
</div>

            </div>


{/* 3card */}

<div className="purchaseCards">
                <div className="headphones">
            <GiReturnArrow className="iconheadphone"/>
                </div>
               <div class="customertxt">
  <p>RETURNS</p>
  <p class="assistancetxt">Easy & Free</p>
</div>
<div className="purchaseTxt">
    <p>Porto has very powerful admin features to help customer to build their own shop in minutes without any special skills in web development.</p>
</div>

            </div>


        </div>

<hr style={{width:'88%',margin:'auto'}}/>

</>

    )
}