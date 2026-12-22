import React, { useEffect, useState } from "react";
import { productItems } from "../assets/assets";
import Cards from "../components/Cards";
import Filter from "../components/Filter";

function Products() {
  let [allProducts, setAllProducts] = useState(false);
  let [sort, setSort] = useState("");
  let [search, setSearch] = useState("");

  const [category, setcategory] = useState([]);
  function handleCategory(e) {
    const value = e.target.value;
    if (e.target.checked) {
      setcategory([...category, value]);
    } else {
      setcategory(category.filter((i) => i !== value));
    }
  }
  useEffect(() => {
    let productCopy = [...productItems];
    // let productCopy = productItems.slice()
    // console.log(search.toUpperCase());
    if (search) {
      productCopy = productCopy.filter((i) =>
        i.title.toUpperCase().includes(search.toUpperCase()),
      );
    }
    if (sort == "low") {
      productCopy.sort((a, b) => a.price - b.price);
    }
    if (category.length > 0) {
      productCopy = productCopy.filter((i) => category.includes(i.category));
    }
    if (sort == "high") {
      productCopy.sort((a, b) => b.price - a.price);
    }
    setAllProducts(productCopy);
  }, [sort, search, category]);
  return (
    <div className=" flex flex-row gap-3 min-w-0">
      <Filter handleCategory={handleCategory} />
      <div className="p-5 flex flex-col">
        <div className="flex flex-row justify-end p-5 m-5 gap-3 ">
          <input
            className="border rounded-lg pl-5 p-2 w-100"
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="search any product..."
          />
          <select
            className="  border rounded-lg p-2 font-bold"
            onChange={(e) => setSort(e.target.value)}
            name=""
            id=""
          >
            <option value="">Recommended</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>
        </div>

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
          <h1>Loading....</h1>
        )}
      </div>
    </div>
  );
}

export default Products;
