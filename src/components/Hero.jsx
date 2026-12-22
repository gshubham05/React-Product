import React from "react";
import heroBg from "../assets/hero-bg.png";
import herobg from "../assets/hero1.png";
import heroBG from "../assets/hero2.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section
      className="relative  min-h-[800px]  flex items-center bg-cover bg-top bg-no-repeat  "
      style={{ backgroundImage: `url(${heroBG})` }}
    >
      <div className="flex gap-210 ">
        <div></div>
        <div className="pt-20 ">
          <div className="max-w-xl text-white">
            <span className="text-emerald-300 font-semibold uppercase tracking-widest text-m">
              Welcome to GreenAuth Store
            </span>

            <h1 className="text-6xl md:text-6xl font-bold mt-5 leading-tight">
              Discover Your
              <span className="text-emerald-400"> Style.</span>
            </h1>

            <p className="text-emerald-100 mt-6 text-base md:text-xl leading-8">
              Explore our latest collection and find products that match your
              lifestyle. Quality, style and convenience all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => navigate("/products")}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-xl font-semibold  text-lg"
              >
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
