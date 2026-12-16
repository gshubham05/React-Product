import React from "react";
import { NavLink, Link } from "react-router-dom";
import Products from "../pages/Products";

function Navbar() {
  return (
    <div className="w-full bg-emerald-950 flex flex-row gap-10 justify-start py-5 pr-30 text-xl pl-10 text-white">
      <h2 className="text-3xl font-bold text-white mb-4 mr-150 ">
        Green<span className="text-emerald-400">Auth</span>
      </h2>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">All Products</NavLink>
      <NavLink>Cart</NavLink>
      <NavLink to="/AboutUs">About Us</NavLink>
      <NavLink to="/account">My Account</NavLink>
    </div>
  );
}

export default Navbar;
