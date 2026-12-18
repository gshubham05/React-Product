import React from "react";
import { NavLink, Link } from "react-router-dom";
import Products from "../pages/Products";
import { useLocation } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <div
      className={`w-full flex flex-row gap-7 justify-start py-5 pr-15 pl-10 text-2xl
  ${
    isHome
      ? "absolute top-0 left-0 z-50 bg-transparent text-white"
      : "relative bg-gray-800 text-white shadow-md"
  }`}
    >
      <h2 className="text-3xl font-bold text-white mb-4 mr-150 ">
        Green<span className="text-emerald-400">Auth</span>
      </h2>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>

      <NavLink to="/AboutUs">About Us</NavLink>

      <NavLink className="pl-10 ">
        <ShoppingCart size={27} />
      </NavLink>
      <NavLink className="border-2 rounded-full py-2 px-3 ml-70" to="/account">
        <User size={25} />
      </NavLink>
    </div>
  );
}

export default Navbar;
