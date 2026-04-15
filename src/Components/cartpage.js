import React, { useState, useContext } from "react";
import SecondNav from "./2nav";
import ThirdNav from "./3nav";
import FourthNav from "./4nav";
import { FaArrowRight, FaTimes } from "react-icons/fa";
import { CartContext } from "../context/cartContex";
import { TiSocialFacebook } from "react-icons/ti";
import { IoLogoTwitter } from "react-icons/io5";
import { SlSocialInstagram } from "react-icons/sl";
import LastFooter from "./lastfooter";
import Footer from "./footer1";
import { useNavigate } from "react-router-dom";


export default function CartPage() {
  const [selected, setSelected] = useState("local");
  const [coupon, setCoupon] = useState("");
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );

  return (
    <div>
      <SecondNav />
      <ThirdNav />
      <FourthNav />

      <div className="cartPageMainDiv">
        <div className="cartPageInner">
          {cartItems.length === 0 ? (
            <p style={{ textAlign: "center" }}>Your cart is empty.</p>
          ) : (
            <table className="cart-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>PRICE</th>
                  <th>QUANTITY</th>
                  <th>SUBTOTAL</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={index}>
                    <td className="cart-product">
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item)}
                      >
                        <FaTimes />
                      </button>
                      <img src={item.img} alt={item.title} className="cart-img" />
                      <span>{item.title}</span>
                    </td>
                    <td>${Number(item.price)}</td>
                    <td>
                      <div className="quantityControl">
                        <button
                          onClick={() =>
                            updateQuantity(item, Math.max(1, item.quantity - 1))
                          }
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </td>
                    <td>${(Number(item.price) * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="cart-actions">
            <div className="coupon">
              <input
                type="text"
                placeholder="Coupon Code"
               
              />
              <button className="cuponBtn">APPLY COUPON</button>
              
            </div>
                        <button className="update-cart">UPDATE CART</button>

          </div>
        </div>

        <div className="cartPageInner2">
          <h5 className="cartTxt">CART TOTALS</h5>
          <div className="subtotal">
            <p style={{ fontWeight: "600" }}>SubTotal</p>
            <p style={{ color: "gray" }}>${subtotal.toFixed(2)}</p>
          </div>
          <div className="line1"></div>

          <p style={{ fontWeight: "600" }}>Shipping</p>

          <div style={{ fontFamily: "sans-serif", fontSize: "14px", color: "gray" }}>
            <label style={{ display: "block", marginBottom: "10px" }}>
              <input
                type="radio"
                name="shipping"
                checked={selected === "local"}
                onChange={() => setSelected("local")}
                style={{ marginRight: "8px" }}
              />
              Local pickup
            </label>

            <label style={{ display: "block" }}>
              <input
                type="radio"
                name="shipping"
                checked={selected === "flat"}
                onChange={() => setSelected("flat")}
                style={{ marginRight: "8px" }}
              />
              Flat rate
            </label>
          </div>

          <p className="shipingtxt">
            Shipping to{" "}
            <span style={{ fontWeight: "600", color: "gray" }}>NY.</span>
          </p>

          <div className="orderInfo">
            <select
              style={{
                width: "100%",
                padding: "6px",
                fontSize: "14px",
                border: "1px solid #ccc",
                color: "gray",
              }}
            >
              <option value="us">United States (US)</option>
              <option value="turkey">Turkey</option>
              <option value="china">China</option>
              <option value="germany">Germany</option>
            </select>

            <select
              style={{
                width: "100%",
                padding: "6px",
                fontSize: "14px",
                border: "1px solid #ccc",
                color: "gray",
              }}
            >
              <option value="ny">New York</option>
              <option value="ca">California</option>
              <option value="tx">Texas</option>
            </select>

            <input
              type="text"
              placeholder="Town / City"
              style={{
                width: "100%",
                padding: "6px",
                fontSize: "14px",
                border: "1px solid #ccc",
                color: "gray",
              }}
            />

            <input
              type="text"
              placeholder="ZIP"
              style={{
                width: "100%",
                padding: "6px",
                fontSize: "14px",
                border: "1px solid #ccc",
                color: "gray",
              }}
            />

            <button className="updateBtn">UPDATE TOTALS</button>
          </div>

          <div className="line1"></div>

          <div className="subtotal" style={{ paddingBottom: "20px" }}>
            <p>Total</p>
            <p style={{ color: "black", fontSize: "20px", fontWeight: "700" }}>
              ${subtotal.toFixed(2)}
            </p>
          </div>

          <button onClick={() => {
                // setShowCart(false);
                navigate("/checkout");
              }} className="proceedcheck">
            PROCEED TO CHECKOUT <FaArrowRight />
          </button>
        </div>
      </div>



      {/* <div className="cartpageFooter"> */}
        <Footer style={{color:'white'}}/>
        <LastFooter />
      {/* </div> */}
    </div>
  );
}
