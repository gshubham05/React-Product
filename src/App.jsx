import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import SingleProduct from "./pages/SingleProduct";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import AboutUs from "./AboutUs";
import MyAccount from "./MyAccount";
import Cart from "./pages/Cart";
import Order from "./pages/Order";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/account" element={<MyAccount />} />
          <Route path="/login" element={<Login />} />
          {/* Dynamic Routing */}
          <Route path="/products/:id" element={<SingleProduct />} />

          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
