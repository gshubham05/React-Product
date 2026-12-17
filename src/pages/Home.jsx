import React from "react";
import Hero from "../components/Hero";
import SaleBanner from "../components/SaleBanner";
import Products from "../pages/Products";
import Trending from "../components/Trending";
import WhyUs from "../components/WhyUs";

function Home() {
  return (
    <>
      <Hero />
      <Trending />
      <SaleBanner />
      <WhyUs />
    </>
  );
}

export default Home;
