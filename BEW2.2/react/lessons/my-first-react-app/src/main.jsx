import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HelloWorld from "./note.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelloWorld />
  </StrictMode>,
);
// npm create vite@latest react-blog-site -- --template react
