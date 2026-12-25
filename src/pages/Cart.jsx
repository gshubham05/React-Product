import React, { useContext, useEffect, useState } from "react";
import { dataCenter } from "../Context/DataContext";
import { productItems } from "../assets/assets";
import { useNavigate } from "react-router-dom";

function Cart() {
  let [cartProduct, setCartProduct] = useState(false);
  let { cartItem } = useContext(dataCenter);
  let navigate = useNavigate();

  function totalAmount() {
    let grandTotal = 0;

    for (let i in cartItem) {
      let d = productItems.find((p) => p.id == i);

      if (d) {
        for (let size in cartItem[i]) {
          if (cartItem[i][size] > 0) {
            grandTotal += d.price * cartItem[i][size];
          }
        }
      }
    }
    return grandTotal;
  }

  useEffect(() => {
    let productData = [];
    for (let id in cartItem) {
      let d = productItems.find((i) => i.id == id);
      if (d) {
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
    }
    setCartProduct(productData);
  }, [cartItem]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 border-b pb-4">
        Products on Cart
      </h1>

      {cartProduct ? (
        cartProduct.length > 0 ? (
          <div className="space-y-4">
            {cartProduct.map((item, index) => (
              <div
                key={`${item.id}-${item.size}-${index}`}
                className="flex items-center justify-between border p-4 rounded-lg shadow-sm bg-white"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-40 h-40 object-center rounded border"
                  />
                  <div>
                    <h2 className="font-semibold text-lg">{item.title}</h2>
                    <p className="text-gray-600 text-sm">
                      Price: ₹{item.price}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-yellow-200 border rounded">
                      Size: {item.size}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                  <p className="font-bold text-lg mt-1">
                    ₹{item.price * item.qty}
                  </p>
                </div>
              </div>
            ))}
            <div className="mt-8 pt-4 border-t flex items-center justify-between">
              <div className="text-xl font-bold">
                Grand Total: ₹{totalAmount()}
              </div>
              <button
                onClick={() => navigate("/order")}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium"
              >
                Place Order
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500 py-10">Your cart is empty.</p>
        )
      ) : (
        <p className="text-center text-gray-500 py-10">Loading...</p>
      )}
    </div>
  );
}

export default Cart;
