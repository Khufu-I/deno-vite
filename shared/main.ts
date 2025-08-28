import { ComponentType, createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";

export default function main(component: ComponentType) {
  const container = document.querySelector("body");
  if (!container) throw new Error("Root container not found");

  createRoot(container).render(
    createElement(StrictMode, null, createElement(component)),
  );
}
