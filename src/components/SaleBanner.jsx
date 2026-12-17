import React from "react";
import saleBg from "../assets/SaleBanner.png";
import { useNavigate } from "react-router-dom";

function SaleBanner() {
  const navigate = useNavigate();

  return (
    <div className="w-full px-6 py-10 bg-gray-800">
      <div className="relative w-full">
        <img
          src={saleBg}
          alt="GreenAuth special fashion sale"
          className="w-full rounded-xl object-cover"
        />

        <button
          onClick={() => navigate("/products")}
          className="absolute bottom-7 left-30 bg-yellow-500 w-90 h-20 rounded-xl text-xl hover:bg-yellow-700"
        >
          Grab the Deal
        </button>
      </div>
    </div>
  );
}

export default SaleBanner;
