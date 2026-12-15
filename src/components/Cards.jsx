import React from "react";
import { Link } from "react-router-dom";

function Cards({ image, id, title }) {
  return (
    <Link to={`/products/${id}`} className="cards">
      <p>{id}</p>
      <img src={image} alt="" />
      <p>{title}</p>
    </Link>
  );
}

export default Cards;
