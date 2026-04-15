import React, { useState, useContext } from "react";
import { CartContext } from "../context/cartContex";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { FaFacebookF, FaTwitter, FaInstagram, FaGooglePlusG, FaEnvelope } from "react-icons/fa6";
import { TiSocialLinkedin } from "react-icons/ti";

const Section = ({ heading, products }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [sizePrice, setSizePrice] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useContext(CartContext);

  const openModal = (product) => {
    setSelectedProduct(product);
    setMainImage(product.img);
    setSelectedSize("");
    setSizePrice(null);
    setAddedToCart(false);
    setQuantity(1);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setMainImage("");
    setSelectedSize("");
    setSizePrice(null);
    setAddedToCart(false);
    setQuantity(1);
  };

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
    if (!selectedProduct) return;

    let price = selectedProduct.newPrice;
    if (size === "XL") price += 20;
    if (size === "L") price += 10;
    if (size === "M") price += 5;

    setSizePrice(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedProduct) return;

    const finalPrice = sizePrice || selectedProduct.newPrice;

    const productForCart = {
      ...selectedProduct,
      size: selectedSize,
      quantity,
      price: finalPrice
    };

    addToCart(productForCart);
    setAddedToCart(true);
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (

    <>
    <div className="section">

      <div className="cards-row">
        {products.map((item, index) => (
          <div key={index} className="card">
            <div className="image-wrapper">
              <img
                src={item.img}
                alt={item.title}
                className="product-img"
                onMouseOver={(e) => (e.currentTarget.src = item.hoverImg)}
                onMouseOut={(e) => (e.currentTarget.src = item.img)}
              />
              <button className="quick-view-btn" onClick={() => openModal(item)}>
                Quick View
              </button>
            </div>

            <div className="category-row">
              <p className="category">{item.category}</p>
              <CiHeart className="heart" />
            </div>

            <h3 className="title">{item.title}</h3>

            <div className="rating">
              {Array(item.rating).fill().map((_, i) => <FaStar key={i} color="gray" />)}
            </div>

            <p>
              <span style={{ textDecoration: "line-through", color: "gray" }}>
                ${item.oldPrice.toFixed(2)}
              </span>{" "}
              <span style={{ fontWeight: "bold" }}>
                ${item.newPrice.toFixed(2)}
              </span>
            </p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>✖</button>

            <div className="modal-grid">
              <div className="modal-left">
                <img src={mainImage} alt={selectedProduct.title} className="main-image" />
                <div className="thumbnails">
                  {[selectedProduct.img, selectedProduct.hoverImg, ...(selectedProduct.extraImages || [])].map((thumb, i) => (
                    <img
                      key={i}
                      src={thumb}
                      alt="thumb"
                      className={`thumbnail ${mainImage === thumb ? "active" : ""}`}
                      onClick={() => setMainImage(thumb)}
                    />
                  ))}
                </div>
              </div>

              <div className="modal-right">
                <h2 className="product-title">{selectedProduct.title}</h2>
                <div className="rating">
                  {Array(selectedProduct.rating).fill().map((_, i) => <FaStar key={i} color="gray" />)}
                  <span className="reviews">(6 Reviews)</span>
                </div>

                <p className="price">
                  <span className="new">${selectedProduct.newPrice.toFixed(2)}</span>{" "}
                  <span className="old">${selectedProduct.oldPrice.toFixed(2)}</span>
                </p>

                <p className="desc">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>

                <p><b>SKU:</b> 654613612</p>
                <p><b>Category:</b> {selectedProduct.category}</p>

                <div className="sizes">
                  <b>Size:</b>
                  {["XL", "L", "M", "S"].map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? "active" : ""}`}
                      onClick={() => handleSizeSelect(size)}
                    >
                      {size}
                    </button>
                  ))}

                  {sizePrice !== null && (
                    <p className="size-price" style={{ marginTop: "8px", fontWeight: "bold" }}>
                      Price: ${sizePrice.toFixed(2)}
                    </p>
                  )}
                </div>

                <hr />

                <div className="cart-row">
                  <div className="quantity">
                    <button onClick={decreaseQuantity}>-</button>
                    <input type="text" value={quantity} readOnly />
                    <button onClick={increaseQuantity}>+</button>
                  </div>

                  <button
                    className="add-to-cart"
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                  >
                    🛒 ADD TO CART
                  </button>

                  {addedToCart && (
                    <Link to="/cart" style={{ marginLeft: "15px", fontWeight: "600", color: "lightblue", textDecoration: "underline" }}>
                      View Cart
                    </Link>
                  )}
                </div>

                <hr />

                <div className="overlayiconMain">
                  <div className="overlayIcons four"><FaFacebookF /></div>
                  <div className="overlayIcons five"><FaTwitter /></div>
                  <div className="overlayIcons six"><FaInstagram /></div>
                  <div className="overlayIcons seven"><TiSocialLinkedin /></div>
                  <div className="overlayIcons eight"><FaGooglePlusG /></div>
                  <div className="overlayIcons nine"><FaEnvelope /></div>
                  <p style={{ paddingTop: "5px", paddingLeft: "5px" }}><CiHeart /> ADD TO WISHLIST</p>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    </>
  );
};

export default Section;
