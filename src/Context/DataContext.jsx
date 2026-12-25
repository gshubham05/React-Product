import { createContext, useEffect, useState } from "react";

export let dataCenter = createContext();

function GlobalData({ children }) {
  let name = "NEW USER";
  let [cartItem, setCartItem] = useState({});
  function addToCart(id, size) {
    if (!size) {
      alert("Please select the Size");
      return;
    }

    let cartData = structuredClone(cartItem);
    if (cartData[id]) {
      if (cartData[id][size]) {
        console.log("id hain size b same hain ");
        cartData[id][size] += 1;
      } else {
        console.log("id hain size diff hain ");
        cartData[id][size] = 1;
      }
    } else {
      console.log("new id hain ");
      cartData[id] = {};
      cartData[id][size] = 1;
    }

    setCartItem(cartData);
    console.log(id, size);
  }

  function totalCartCount() {
    let total = 0;
    for (let id in cartItem) {
      // console.log("id number ", id);
      for (let size in cartItem[id]) {
        console.log("id number and size ", id, size, cartItem[id][size]);
        total += cartItem[id][size];
        if (total >= 100) {
          alert("Limit Reached");
          break;
        }
      }
    }
    return total;
  }

  let obj = {
    name,
    addToCart,
    totalCartCount,
    cartItem,
  };

  useEffect(() => {
    // console.log(cartItem);
    console.log(totalCartCount());
  }, [cartItem]);
  return <dataCenter.Provider value={obj}>{children}</dataCenter.Provider>;
}

export default GlobalData;
