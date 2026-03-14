import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { reportWebVitals } from "./app/lib/webVitals";
import { DevPerformanceProbe } from "./app/lib/DevPerformanceProbe";
import "./styles/index.css";

reportWebVitals();

createRoot(document.getElementById("root")!).render(
  import.meta.env.DEV ? (
    <DevPerformanceProbe>
      <App />
    </DevPerformanceProbe>
  ) : (
    <App />
  ),
);
