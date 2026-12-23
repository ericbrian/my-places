import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import MapComponent from "./Map";
import { siteTitle } from "./siteconfig";

document.title = siteTitle;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MapComponent />
  </StrictMode>
);
