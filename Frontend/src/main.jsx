import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Import test suite for debugging (only in development)
if (import.meta.env.DEV) {
  console.log("🎵 Music Recommendation System - JavaScript Mode");
}

createRoot(document.getElementById("root")).render(<App />);
