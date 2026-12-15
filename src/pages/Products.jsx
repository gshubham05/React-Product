import React, { useEffect, useState } from "react";
import { productItems } from "../assets/assets";
import Cards from "../components/Cards";

function Products() {
  let [allProducts, setAllProducts] = useState(false);
  useEffect(() => {
    setAllProducts(productItems);
  }, []);
  return (
    <div>
      Products
      {allProducts ? (
        <div className="container">
          {allProducts.map((i, index) => (
            <Cards id={i.id} key={index} title={i.title} image={i.image} />
          ))}
        </div>
      ) : (
        <h1>LOADING....</h1>
      )}
    </div>
  );
}

export default Products;
