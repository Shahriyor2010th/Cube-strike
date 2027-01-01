import { createRoot } from "react-dom/client";
import "./styles/game.css";
import "./styles/touch.css";
import "./styles/missSeconds.css";
import { initTouchScreen } from "./touch/screen";
import { initMenuMotion } from "./menuMotion";
import App from "./App";

initTouchScreen();
initMenuMotion();

// No <StrictMode>: the engine owns the canvas and the menu DOM, and must start exactly once.
createRoot(document.getElementById("root")!).render(<App />);
