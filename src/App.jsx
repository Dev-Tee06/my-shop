import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./Components/LoadingScreen";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Product from "./Components/Product";
import TopProducts from "./Components/TopProducts";
import WomenWears from "./Components/WomenWears";
import MensWear from "./Components/MensWear";
import Accessories from "./Components/Accessories";
import ClientReviews from "./Components/ClientReviews";
import Contacts from "./Components/Contacts";
import Footer from "./Components/Footer";
import { CartProvider } from "./Components/CartContext";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleOrderPopup = () => {
    alert("Order popup triggered!");
  };

  return (
    <CartProvider>
      <Router>
        <AnimatePresence mode="wait">
          {isLoading && <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        {/* Navbar should always show */}
        <Navbar handleOrderPopup={handleOrderPopup} />

        {/* Define routes */}
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Product />
                <TopProducts />
                <ClientReviews />
                <Contacts />
                <Footer />
              </>
            }
          />

          {/* Women’s Wear Page */}
          <Route path="/women-wears" element={<WomenWears />} />
          <Route path="/mens-wear" element={<MensWear />} />
          <Route path="/accessories" element={<Accessories />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
