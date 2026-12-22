import { createRoot } from "react-dom/client";
import { App } from "./App";

const iniciar = () => createRoot(document.getElementById("root")!).render(<App />);
const hot = (window as any).claude?.hot;
hot?.ready ? hot.ready(iniciar) : iniciar();
