import React, { useState } from "react";
import { productItems } from "../assets/assets";

function Filter({ handleCategory }) {
  return (
    <div className="flex flex-col gap-7 pl-6 w-100 shrink-0 border pt-3 mt-35 ml-3 rounded-md">
      <p className="text-3xl pl-25 font-medium">FILTERS</p>
      <hr />
      <div className="flex flex-col text-2xl gap-1">
        <p className="font-medium text-2xl">BRAND</p>

        <label className="flex items-center gap-5">
          <input
            type="checkbox"
            value={"men's clothing"}
            onChange={handleCategory}
          />
          Men
        </label>
        <label className="flex items-center gap-5">
          <input
            type="checkbox"
            value={"women's clothing"}
            onChange={handleCategory}
          />
          Women
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" value={"jewelery"} onChange={handleCategory} />
          Jewelery
        </label>
        <label className="flex items-center gap-5 ">
          <input
            type="checkbox"
            value={"electronics"}
            onChange={handleCategory}
          />
          Electronics
        </label>
      </div>
      <hr />
      {/* <div className="flex flex-col text-2xl gap-1">
        <p className="font-medium text-2xl">COLOR</p>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          <span className="w-5 h-5 bg-green-600 rounded-full"></span>
          Green
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          <span className="w-5 h-5 bg-blue-600 rounded-full"></span>
          Blue
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          <span className="w-5 h-5 bg-red-600 rounded-full"></span>
          Red
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          <span className="w-5 h-5 bg-pink-600 rounded-full"></span>
          Pink
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          <span className="w-5 h-5 bg-orange-600 rounded-full"></span>
          Orange
        </label>
      </div>
      <hr /> */}
      {/* <div className="flex flex-col text-2xl gap-5">
        <p className="font-medium text-2xl">DISCOUNT RANGE</p>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          10% and Above
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          20% and Above
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          30% and Above
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          40 % and Above
        </label>
        <label className="flex items-center gap-5">
          <input type="checkbox" />
          50% and Above
        </label>
      </div> */}
    </div>
  );
}

export default Filter;
