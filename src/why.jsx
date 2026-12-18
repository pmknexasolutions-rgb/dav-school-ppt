import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import WhyDav from "./WhyDav";
import "./style.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WhyDav />
  </StrictMode>,
);
