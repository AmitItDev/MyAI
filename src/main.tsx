import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Apply saved settings on app load
const savedSettings = localStorage.getItem("appSettings");
if (savedSettings) {
  try {
    const settings = JSON.parse(savedSettings);
    const root = document.documentElement;
    
    if (settings.primaryColor) root.style.setProperty("--primary", settings.primaryColor);
    if (settings.accentColor) root.style.setProperty("--accent", settings.accentColor);
    if (settings.secondaryColor) root.style.setProperty("--secondary", settings.secondaryColor);
    if (settings.appTitle) document.title = settings.appTitle;
  } catch (e) {
    console.error("Failed to load settings:", e);
  }
}

createRoot(document.getElementById("root")!).render(<App />);
