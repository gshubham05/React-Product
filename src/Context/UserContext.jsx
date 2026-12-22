import { Children, createContext } from "react";

export let UserContext = createContext();

export default function UserProvider({ children }) {
  function addToCart(id, size) {
    if (!size) {
      alert("Please select the size");
      return;
    }
    console.log(id, "->", size);
  }
  let obj = { addToCart };
  return <UserContext.Provider value={obj}>{children}</UserContext.Provider>;
}
