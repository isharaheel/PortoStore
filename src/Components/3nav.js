import React, { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Dropdown from "react-bootstrap/Dropdown";
import Form from "react-bootstrap/Form";
import { FaSearch } from "react-icons/fa";
import { IoCallOutline } from "react-icons/io5";
import { CiUser, CiHeart } from "react-icons/ci";
import { PiHandbagThin } from "react-icons/pi";
import { FiChevronLeft } from "react-icons/fi";
import { CartContext } from "../context/cartContex"; 
import { useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import '../Components/3nav.css'
export default function ThirdNav() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();
  const cartCount = cartItems.length;

  // 🔹 Helper function to safely get numeric price
  const getPriceNumber = (price) => {
    if (typeof price === "number") return price;
    if (typeof price === "string") return parseFloat(price.replace("$", "")) || 0;
    return 0;
  };

  return (
    <>
{/* <div className="navTwo">
  <div className="logoo">
    <img src="./images/logo (1).png" className="logoImage"/>
  </div>
  <div className="twoNav">
    <div className="formDiv">
      <input placeholder="Search" className="inputForm"/>
      <select style={{border:'none',height:'100%',color:'gray'}}>
        <option>ALL CATEGORIES</option>
        <option>-Fashion</option>
        <option>-Women</option>
        <option>-Men</option>
        <option>-Jewellery</option>
        <option>-Clothes</option>
        <option>-Crokery</option>
        <option>-Kids & Fashion</option>
        <option>-Electronics</option>
        
      </select>


  <IoSearch className="searchIcon"/>

      

    </div>

<div className="contact">
  <p style={{color:"gray"}}>CALL US NOW</p>
  <label style={{fontWeight:'700'}}>+123 5678 890</label>
</div>
<div className="iconss">
<IoPersonOutline />
<CiHeart />

<div style={{ position: "relative", cursor: "pointer" }}>
                <PiHandbagThin 
                  size={36} 
                  // className="" 
                  style={{marginTop:'-13px'}}
                  onClick={() => setShowCart(true)} 
                />
                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      // top: "1px",
                      right: "-8px",
                      background: "red",
                      color: "white",
                      fontSize: "11px",
                      borderRadius: "50%",
                      padding: "2px 6px",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </div>



</div>

  </div>

</div> */}

<div className="navTwo">
  {/* ✅ Logo */}
  <div className="logoo">
    <img src="./images/logo (1).png" className="logoImage"/>
  </div>

  {/* ✅ Middle content (search + contact) */}
  <div className="twoNav">
    <div className="formDiv hideOnMedium">
      <input placeholder="Search" className="inputForm"/>
      <select style={{border:'none',height:'100%',color:'gray'}}>
        <option>ALL CATEGORIES</option>
        <option>-Fashion</option>
        <option>-Women</option>
        <option>-Men</option>
        <option>-Jewellery</option>
        <option>-Clothes</option>
        <option>-Crokery</option>
        <option>-Kids & Fashion</option>
        <option>-Electronics</option>
      </select>
      <IoSearch className="searchIcon"/>
    </div>

    <div className="contact hideOnMedium">
      <p style={{color:"gray"}}>CALL US NOW</p>
      <label style={{fontWeight:'700'}}>+123 5678 890</label>
    </div>

    {/* ✅ Icons (always visible) */}
   <div className="iconss">
  <IoPersonOutline size={36} />
  <CiHeart size={36} />
  <div style={{ position: "relative", cursor: "pointer" }}>
    <PiHandbagThin 
      size={36} 
      // style={{marginTop:'-13px'}}
      onClick={() => setShowCart(true)} 
    />
    {cartCount > 0 && (
      <span
        style={{
          position: "absolute",
          right: "-8px",
          background: "red",
          color: "white",
          fontSize: "11px",
          borderRadius: "50%",
          padding: "2px 6px",
        }}
      >
        {cartCount}
      </span>
    )}
  </div>
</div>

  </div>
</div>


      {/* 🔹 Side Cart Drawer */}
      {showCart && (
        <div className="cart-drawer">
          <div className="cart-drawer-header">
            <h5>Shopping Cart</h5>
            <button className="close-btn" onClick={() => setShowCart(false)}>✖</button>
          </div>

          <div className="cart-items">
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cartItems.map((item, i) => {
                const priceNumber = getPriceNumber(item.newPrice);
                return (
                  <div key={i} className="cart-item">
                    <img src={item.img} alt={item.title} className="cart-img" />
                    <div className="cart-item-info">
                      <p className="cart-title">{item.title}</p>
                      <p className="cart-price">${(priceNumber * item.quantity).toFixed(2)}</p>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✖</button>
                  </div>
                );
              })
            )}
          </div>

          {/* Subtotal */}
          <div className="subtotal">
            <span>SUBTOTAL:</span>
            <strong>
              $
              {cartItems
                .reduce((acc, item) => {
                  const priceNumber = getPriceNumber(item.newPrice);
                  const qty = item.quantity || 1;
                  return acc + priceNumber * qty;
                }, 0)
                .toFixed(2)}
            </strong>
          </div>

          {/* Footer Buttons */}
          <div className="cart-drawer-footer">
            <button
              className="btn-light"
              onClick={() => {
                setShowCart(false);
                navigate("/cart");
              }}
            >
              VIEW CART
            </button>
            <button
              className="btn-dark"
              onClick={() => {
                setShowCart(false);
                navigate("/checkout");
              }}
            >
              CHECKOUT
            </button>
          </div>
        </div>
      )}
    </>
  );
}
