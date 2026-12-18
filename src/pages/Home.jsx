import React from "react";
import Hero from "../components/Hero";
import SaleBanner from "../components/SaleBanner";
import Products from "../pages/Products";
import Trending from "../components/Trending";
import AboutUs from "../AboutUs";

function Home() {
  return (
    <>
      <Hero />
      <Trending />
      <SaleBanner />
      <AboutUs />
    </>
  );
}

export default Home;
