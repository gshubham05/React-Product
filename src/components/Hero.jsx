import React from "react";
import heroBg from "../assets/hero-bg.png";
import herobg from "../assets/hero1.png";
import heroBG from "../assets/hero2.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section
      className="relative min-h-[500px] md:min-h-[600px] flex items-center bg-cover bg-top bg-no-repeat "
      style={{ backgroundImage: `url(${heroBG})` }}
    >
      <div className="pl-210 py-16 ">
        <div className="max-w-xl text-white">
          <span className="text-emerald-300 font-semibold uppercase tracking-widest text-sm">
            Welcome to GreenAuth Store
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-5 leading-tight">
            Discover Your
            <span className="text-emerald-400"> Style.</span>
          </h1>

          <p className="text-emerald-100 mt-6 text-base md:text-lg leading-8">
            Explore our latest collection and find products that match your
            lifestyle. Quality, style and convenience all in one place.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={() => navigate("/products")}
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-full font-semibold transition"
            >
              Shop Now
            </button>

            <button className="border border-emerald-300 hover:bg-emerald-800 text-white px-8 py-3 rounded-full font-semibold transition">
              Explore More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
