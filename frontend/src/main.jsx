import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import LJKAContextProvider from "./context/LJKAContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LanguageProvider>
      <LJKAContextProvider>
        <ToastContainer
          position="bottom-center"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnClickHover
          pauseOnFocusLoss
          draggable="touch"
          draggableDirection="x"
          limit={3}
          newestOnTop
        />
        <App />
      </LJKAContextProvider>
    </LanguageProvider>
  </BrowserRouter>
);
