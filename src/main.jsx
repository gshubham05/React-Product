import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import UserProvider from "./Context/UserContext.jsx";
import GlobalData from "./Context/DataContext.jsx";

createRoot(document.getElementById("root")).render(
  <GlobalData>
    <App />
  </GlobalData>,
);
