"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";

export default function AutoReveal() {
  useEffect(() => {
    const sections = document.querySelectorAll("main section");

    sections.forEach((section, index) => {
      const element = section as HTMLElement;

      // Hero section එක animate නොකරන්න
      if (index === 0) return;

      element.style.opacity = "0";
      element.style.transform = "translateY(50px) scale(0.985)";
      element.style.filter = "blur(6px)";
    });

    const stop = inView(
      "main section",
      (element) => {
        const sections = Array.from(
          document.querySelectorAll("main section")
        );

        const index = sections.indexOf(element);

        // First hero section skip
        if (index === 0) return;

        animate(
          element,
          {
            opacity: 1,
            transform: "translateY(0px) scale(1)",
            filter: "blur(0px)",
          },
          {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }
        );
      },
      {
        amount: 0.12,
        margin: "0px 0px -60px 0px",
      }
    );

    return () => stop();
  }, []);

  return null;
}