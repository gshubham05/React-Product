import React, { useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import Products from "../pages/Products";
import { useLocation } from "react-router-dom";
import { ShoppingCart, User, Search } from "lucide-react";
import { dataCenter } from "../Context/DataContext";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  let { totalCartCount } = useContext(dataCenter);
  return (
    <div
      className={` px-4 py-3 
flex items-center justify-between 
 text-white z-50
${isHome ? "absolute top-2 left-0 right-0" : " bg-gray-800 relative shadow-md pt-5 pb-5"}`}
    >
      <div className="flex">
        <h2 className="text-3xl font-bold text-white  ">
          Green<span className="text-emerald-400">Auth</span>
        </h2>
      </div>

      <div className="flex gap-7 text-2xl ">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>

        <NavLink to="/AboutUs">About Us</NavLink>
      </div>
      <div className="flex gap-5 items-center">
        <NavLink
          className={`${" inline-block w-10 h-10 rounded-full text-lg p-2"}`}
          to="/cart"
        >
          <Search size={30} />
        </NavLink>
        <NavLink className="relative" to="/cart">
          <ShoppingCart size={27} />
          {totalCartCount() == 0 ? (
            ""
          ) : (
            <span className=" bg-green-600 items-center text-white text-center inline-block absolute top-0 left-5 text-lg rounded-full w-7 h-7">
              {totalCartCount()}
            </span>
          )}
        </NavLink>
        <NavLink
          className={`${" inline-block w-10 h-10 rounded-full text-lg p-2"}`}
          to="/account"
        >
          <User size={30} />
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar;
