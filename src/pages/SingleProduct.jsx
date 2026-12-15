import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productItems } from "../assets/assets";

function SingleProduct() {
  console.log(useParams());
  let { id } = useParams();
  let [found, setFound] = useState(false);
  useEffect(() => {
    let d = productItems.find((i) => i.id == id);
    setFound(d);
  }, [id]);
  //   let id = useParams().id;
  return (
    <div>
      SingleProduct {id}
      {found ? <img src={found.image} /> : "data nahi hain "}
    </div>
  );
}

export default SingleProduct;
