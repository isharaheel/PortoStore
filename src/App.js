import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SecondNav from "./Components/2nav";
import ThirdNav from "./Components/3nav";
import FourthNav from "./Components/4nav";
import InfoNav from "./Components/infoNav";
import HeroCarousel from "./Components/slider";
import DoubleCarouselCard from "./Components/cards1";
import CardSecTwo from "./Components/cardsSec2";
// import ThirdSection from "./Components/cardsSec3";
// import ForthSec from "./Components/cardSec4";
// import FiveSection from "./Components/cardSec5";
// import SixSection from "./Components/cardSec6";
// import BigSale from "./Components/bigSale";
import Purchases from "./Components/contact&payments";
// import HorizontalOne from "./Components/horizontalLine1";
import Brands from "./Components/brands";
// import HorizontalTwo from "./Components/horizontalLine2";
import Footer from "./Components/footer1";
// import HorizontalThree from "./Components/horizontalLine3";
import LastFooter from "./Components/lastfooter";
import CartPage from "./Components/cartpage"; 
import Section from "./Components/section";

import {
  featured,
  bestSellers,
  newArrivals,
  secNewArrivals,
} from "./data/mockData";

import "./App.css";
import { CartProvider } from "./context/cartContex";
import Checkout from "./Components/checkout";
function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SecondNav />
                <ThirdNav />
                <FourthNav />
                <InfoNav />
                <HeroCarousel />
               <DoubleCarouselCard />
                <CardSecTwo />

                <Section products={featured} />
                <Section products={bestSellers} />
                <Section products={newArrivals} />
                <Section products={secNewArrivals} />


                 
                {/* <BigSale /> */}
                <Purchases />
                {/* <HorizontalOne /> */}
                <Brands />
                {/* <HorizontalTwo /> */}
                <Footer />
                {/* <HorizontalThree /> */}
                <LastFooter />
              </>
            }
          />

          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
