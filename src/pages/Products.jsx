import React, { useEffect, useState } from "react";
import { productItems } from "../assets/assets";
import Cards from "../components/Cards";

function Products() {
  let [allProducts, setAllProducts] = useState(false);
  let [sort, setSort] = useState("");
  let [search, setSearch] = useState("");
  useEffect(() => {
    let productCopy = [...productItems];
    // let productCopy = productItems.slice()
    // console.log(search.toUpperCase());
    if (search) {
      productCopy = productCopy.filter((i)=>i.title.toUpperCase().includes(search.toUpperCase()))
    }
    if (sort == "low") {
      console.log("Low wali value");
      productCopy.sort((a, b) => a.price - b.price);
    }
    if (sort == "high") {
      console.log("high wali value");
      productCopy.sort((a, b) => b.price - a.price);
    }
    setAllProducts(productCopy);
  }, [sort, search]);
  return (
    <div className="p-5">
      <input
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="search any product..."
      />
      <select onChange={(e) => setSort(e.target.value)} name="" id="">
        <option value="">Recommended</option>
        <option value="low">Low</option>
        <option value="high">High</option>
      </select>
      {allProducts ? (
        <div className="flex flex-wrap  gap-10 items-center justify-center">
          {allProducts.map((i, index) => (
            <Cards
              id={i.id}
              key={index}
              d
              title={i.title}
              image={i.image}
              price={i.price}
            />
          ))}
        </div>
      ) : (
        <h1>LOADING....</h1>
      )}
    </div>
  );
}

export default Products;
