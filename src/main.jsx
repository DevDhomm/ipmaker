import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { PrimeReactProvider } from "primereact/api";
const value = {
  cssTransition: true,
  ripple: true,
};
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PrimeReactProvider value={value}>
      <App />
    </PrimeReactProvider>
  </React.StrictMode>
);
