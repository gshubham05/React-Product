import React, { useEffect, useState } from "react";
import { productItems } from "../assets/assets";
import Cards from "../components/Cards";

function Products() {
  let [allProducts, setAllProducts] = useState(false);
  useEffect(() => {
    setAllProducts(productItems);
  }, []);
  return (
    <div className="p-5">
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
