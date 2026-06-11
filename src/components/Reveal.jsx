import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

export function Reveal({ as: Component = "div", children, className = "", delay = 0 }) {
  const { ref, visible } = useScrollReveal();

  return (
    <Component
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
