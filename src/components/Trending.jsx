import React from "react";
import { productItems } from "../assets/assets";
import Cards from "./Cards";
import { Link } from "react-router-dom";

function Trending() {
  const trendingProducts = productItems.slice(10, 14);

  return (
    <section className="px-8 py-12 bg-gray-800 ">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Trending Articles</h2>
          <p className="text-gray-500 mt-2 text-white">
            Explore our popular picks
          </p>
        </div>

        <Link to="/products" className="border px-5 py-2 rounded-lg text-white">
          View All
        </Link>
      </div>

      <div className="flex flex-wrap justify-center gap-8 py-5 bg-gray-800">
        {trendingProducts.map((item) => (
          <Cards
            key={item.id}
            id={item.id}
            title={item.title}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}

export default Trending;
