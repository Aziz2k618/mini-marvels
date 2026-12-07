import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import "./styles/visual-polish.css";
import "./styles/stationery-atmosphere.css";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/mini-marvels">
      <App />
    </BrowserRouter>
  </StrictMode>
);