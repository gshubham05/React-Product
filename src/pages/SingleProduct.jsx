import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productItems } from "../assets/assets";
import { dataCenter } from "../Context/DataContext";

function SingleProduct() {
  // console.log(useParams());
  let { id } = useParams();
  let [found, setFound] = useState(false);
  let [size, setSize] = useState("");

  let { addToCart } = useContext(dataCenter);

  useEffect(() => {
    let d = productItems.find((i) => i.id == id);
    setFound(d);
    // console.log(d);
  }, [id]);
  //   let id = useParams().id;
  return (
    <div className="flex flex-row gap-5 w-250 pb-10 shadow-2xl mt-20 ml-50 rounded-xl mb-10">
      {found ? (
        <img className="w-70 h-80 mx-5 my-10" src={found.image} />
      ) : (
        "Data Not Found "
      )}
      <div className="flex flex-col gap-7 mt-10 ml-10">
        {found ? (
          <p className="text-2xl font-medium">{found.category}</p>
        ) : (
          "No data found"
        )}
        {found ? (
          <p className="text-xl font-medium gap-5">{found.title}</p>
        ) : (
          "No data found"
        )}
        {found ? (
          <p className="text-xl font-medium gap-5">Rs {found.price * 10}</p>
        ) : (
          "No data found"
        )}
        {found ? (
          <p className="text-xl font-light gap-5 w-130 ">{found.description}</p>
        ) : (
          "No data found"
        )}
        {found ? (
          <p className="text-xl font-medium gap-5">{found.rating.rate}</p>
        ) : (
          "No data found"
        )}

        <div className="flex gap-2">
          {found
            ? found.size.map((i, index) => (
                <button
                  key={index}
                  onClick={() => setSize(i)}
                  className={`${size == i ? "bg-red-800 text-white" : "border"} h-10 w-10 font-bold hover:bg-green-500`}
                >
                  {i}
                </button>
              ))
            : ""}
        </div>
        <div className=" flex flex-row gap-7 text-white">
          <button className="bg-orange-600 px-10 py-2 rounded-lg hover:bg-orange-800 cursor-pointer">
            Buy
          </button>
          <button
            onClick={() => addToCart(found.id, size)}
            className="bg-orange-600 px-10 py-2  rounded-lg hover:bg-orange-800 cursor-pointer"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
