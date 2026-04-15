import { useState } from "react";
import React from "react";
import SecondNav from "./2nav";
import ThirdNav from "./3nav";
import FourthNav from "./4nav";
import LastFooter from "./lastfooter";
import Footer from "./footer1";
export default function Checkout() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "",
    region: "",
    street1: "",
    street2: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: false }); 
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "firstName",
      "lastName",
      "region",
      "street1",
      "city",
      "state",
      "zip",
      "phone",
      "email",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] = true;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = () => {
    if (validateForm()) {
      alert("Order placed successfully!");
    }
  };

  const isFormComplete = () => {
    const requiredFields = [
      "firstName",
      "lastName",
      "region",
      "street1",
      "city",
      "state",
      "zip",
      "phone",
      "email",
    ];
    return requiredFields.every((field) => formData[field].trim() !== "");
  };

  return (
    <div>
      <SecondNav />
      <ThirdNav />
      <FourthNav />

      <div className="checkoutDiv">
        <div className="heading">
          <p>
            Returning Customer ?<span style={{ fontWeight: "700" }}> Login</span>
          </p>
          <p>
            Have You Coupon ?<span style={{ fontWeight: "700" }}> ENTER YOUR CODE</span>
          </p>
        </div>

        <div className="checkMainFlexx">
          <div className="billing">
            <h3 style={{ fontWeight: "700", fontFamily: "sans-serif" }}>Billing Details</h3>

            <div className="firstLastName">
              <div className="input-group">
                <label>First Name <span style={{ color: "red" }}>*</span></label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{ borderColor: errors.firstName ? "red" : "#ccc" }}
                />
              </div>

              <div className="input-group">
                <label>Last Name <span style={{ color: "red" }}>*</span></label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{ borderColor: errors.lastName ? "red" : "#ccc" }}
                />
              </div>
            </div>

            <div className="input-group">
              <label>Country Name (optional)</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Region <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                style={{ borderColor: errors.region ? "red" : "#ccc" }}
              />
            </div>

            <div className="input-group">
              <label>Street Address <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="street1"
                placeholder="House num and street name"
                value={formData.street1}
                onChange={handleChange}
                style={{ borderColor: errors.street1 ? "red" : "#ccc", marginBottom: "10px" }}
              />
              <input
                type="text"
                name="street2"
                placeholder="Apartment, suite, unit, etc (optional)"
                value={formData.street2}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>City <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                style={{ borderColor: errors.city ? "red" : "#ccc" }}
              />
            </div>

            <div className="input-group">
              <label>State <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                style={{ borderColor: errors.state ? "red" : "#ccc" }}
              />
            </div>

            <div className="input-group">
              <label>Postcode / ZIP <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                style={{ borderColor: errors.zip ? "red" : "#ccc" }}
              />
            </div>

            <div className="input-group">
              <label>Phone <span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                style={{ borderColor: errors.phone ? "red" : "#ccc" }}
              />
            </div>

            <div className="input-group">
              <label>Email Address <span style={{ color: "red" }}>*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{ borderColor: errors.email ? "red" : "#ccc" }}
              />
            </div>
          </div>

          <div className="yourorder">
            <h4 style={{ fontWeight: "700", fontSize: "16px", marginBottom: "30px" }}>YOUR ORDER</h4>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <span>Circled Ultimate 3D Speaker × 4</span>
              <span>$1,040.00</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <span>Fashion Computer Bag × 2</span>
              <span>$418.00</span>
            </div>
            <hr />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", marginBottom: "20px" }}>
              <span>Subtotal</span>
              <span>$1,458.00</span>
            </div>
<hr/>
                  <div style={{marginLeft:'20px'}}>

           <p style={{ fontWeight: "600" }}>Shipping</p>
 <div style={{ fontFamily: "sans-serif", fontSize: "14px", color: "gray" }}>
             <label style={{ display: "block", marginBottom: "10px" }}>
               <input
                 type="radio"
                 style={{ marginRight: "8px" }}
               />
               Local pickup
             </label>
             <label style={{ display: "block" }}>
               <input
                 type="radio"
                 style={{ marginRight: "8px" }}
               />
              Flat rate
             </label>
           </div>
 </div>
 <hr/>
                    <div  className="checkTotal">
     <label style={{marginLeft:'20px',color:'black',fontWeight:'700',fontSize:'20px'}}>Total</label>
     <label style={{fontSize:'20px'}}>$1,458.00</label>
 </div> 
 <hr/>
 <div style={{display:'flex',flexDirection:'column',gap:'20px',marginLeft:'20px',color:'black',fontWeight:'600'}}>
     <p>Payment Methods</p>
     <p style={{color:'gray',fontWeight:'none'}}>Sorry, it seems that there are no available payment methods for your state. Please contact us if you require assistance or wish to make alternate arrangements.</p>
 </div>
 <hr/>


            <button
              className="placeOrder"
              onClick={handlePlaceOrder}
              disabled={!isFormComplete()}
              style={{
                cursor: isFormComplete() ? "pointer" : "not-allowed",
                backgroundColor: isFormComplete() ? "#000" : "#ccc",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                fontWeight: "700",
              }}
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
<Footer/>
      <LastFooter/>
    </div>
  );
}
