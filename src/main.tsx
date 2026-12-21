import { createRoot } from "react-dom/client";
import "./styles/game.css";
import App from "./App";

// No <StrictMode>: the engine owns the canvas and the menu DOM, and must start exactly once.
createRoot(document.getElementById("root")!).render(<App />);
