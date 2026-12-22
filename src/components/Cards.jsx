import React from "react";
import { Link } from "react-router-dom";

function Cards({ image, id, title, price }) {
  return (
    <Link
      to={`/products/${id}`}
      className="h-110 w-90 bg-white  px-2 py-2 flex flex-col gap-1 rounded-2xl shadow-2xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-1"
    >
      <img className="h-80 w-80" src={image} alt="" />
      <p className="text-lg px-3 py-2">
        {title?.slice(0, 10)}
        {title?.length > 10 ? "..." : ""}
      </p>
      <p className="font-bold text-xl px-3">Rs.{price * 10}</p>
    </Link>
  );
}

export default Cards;
