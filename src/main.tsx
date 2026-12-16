import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let lenisInstance: Lenis | null = null;

if (!prefersReducedMotion) {
  lenisInstance = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 1,
  });

  lenisInstance.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

export function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.1 });
  } else {
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
