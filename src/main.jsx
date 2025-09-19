import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/assets/sass/style.scss";
import { ToastContainer } from "react-toastify";
import { App } from "./app/app";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={true}
      newestOnTop={true}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
    />
    <App />
  </StrictMode>
);
