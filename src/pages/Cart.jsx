import React, { useContext, useEffect, useState } from "react";
import { dataCenter } from "../Context/DataContext";
import { productItems } from "../assets/assets";

function Cart() {
  let [cartProduct, setCartProduct] = useState(false);
  let { cartItem } = useContext(dataCenter);
  useEffect(() => {
    let productData = [];
    for (let id in cartItem) {
      console.log(id);
      let d = productItems.find((i) => i.id == id);
      console.log(d);
      for (let size in cartItem[id]) {
        productData.push({
          title: d.title,
          img: d.image,
          price: d.price,
          id,
          size: size,
          qty: cartItem[id][size],
        });
      }
    }
    console.log(productData);
  }, []);
  return <div>{cartProduct ? "data arha hain " : "Loading"}</div>;
}

export default Cart;