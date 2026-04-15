// import React, { useContext } from "react";
// import { CartContext } from "../context/cartContex"; // adjust path

// const CartSidebar = ({ isOpen, onClose }) => {
//   const { cartItems } = useContext(CartContext);

//   return (
//     // <div className="cartSideBar"    >
//     //   {/* Header */}
//     //   <div style={{ display: "flex", justifyContent: "space-between", padding: "15px" }}>
//     //     <h4>Shopping Cart</h4>
//     //     <button
//     //       onClick={onClose}
//     //       style={{ background: "transparent", border: "none", fontSize: "18px", cursor: "pointer" }}
//     //     >
//     //       ✖
//     //     </button>
//     //   </div>

//     //   {/* Cart Items */}
//     //   <div style={{ flex: 1, overflowY: "auto", padding: "0 15px" }}>
//     //     {cartItems.length === 0 ? (
//     //       <p>Your cart is empty</p>
//     //     ) : (
//     //       cartItems.map((item, i) => (
//     //         <div
//     //           key={i}
//     //           style={{
//     //             display: "flex",
//     //             alignItems: "center",
//     //             justifyContent: "space-between",
//     //             marginBottom: "10px",
//     //             borderBottom: "1px solid #eee",
//     //             paddingBottom: "8px",
//     //           }}
//     //         >
//     //           <div>
//     //             <p style={{ margin: 0, fontWeight: "bold" }}>{item.title}</p>
//     //             <small>
//     //               {item.quantity} × {item.newPrice}
//     //             </small>
//     //           </div>
//     //           <img
//     //             src={item.img}
//     //             alt={item.title}
//     //             style={{ width: "50px", height: "50px", objectFit: "cover" }}
//     //           />
//     //         </div>
//     //       ))
//     //     )}
//     //   </div>

//     //   {/* Footer Buttons */}
//     //   <div style={{ padding: "15px", borderTop: "1px solid #eee" }}>
//     //     <button
//     //       style={{
//     //         width: "100%",
//     //         padding: "10px",
//     //         marginBottom: "10px",
//     //         background: "#f0f0f0",
//     //         border: "1px solid #ccc",
//     //         cursor: "pointer",
//     //       }}
//     //     >
//     //       VIEW CART
//     //     </button>
//     //     <button
//     //       style={{
//     //         width: "100%",
//     //         padding: "10px",
//     //         background: "black",
//     //         color: "white",
//     //         border: "none",
//     //         cursor: "pointer",
//     //       }}
//     //     >
//     //       CHECKOUT
//     //     </button>
//     //   </div>
//     // </div>





//     <div className={`cartSideBar ${isOpen ? "open" : ""}`}>
//   {/* Header */}
//   <div className="cartHeader">
//     <h4>Shopping Cart</h4>
//     <button onClick={onClose} className="closeBtn">✖</button>
//   </div>

//   {/* Cart Items */}
//   <div className="cartItems">
//     {cartItems.length === 0 ? (
//       <p>Your cart is empty</p>
//     ) : (
//       cartItems.map((item, i) => (
//         <div key={i} className="cartItem">
//           <div>
//             <p className="itemTitle">{item.title}</p>
//             <small>{item.quantity} × {item.newPrice}</small>
//           </div>
//           <img src={item.img} alt={item.title} className="itemImg" />
//         </div>
//       ))
//     )}
//   </div>

//   {/* Footer Buttons */}
//   <div className="cartFooter">
//     <button className="viewCartBtn">VIEW CART</button>
//     <button className="checkoutBtn">CHECKOUT</button>
//   </div>
// </div>

//   );
// };

// // export default CartSidebar;
