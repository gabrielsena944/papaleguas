import type { MouseEvent } from "react";
export const ir = (id: string) => (e: MouseEvent) => {
  e.preventDefault();
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: suave ? "smooth" : "auto" });
};
