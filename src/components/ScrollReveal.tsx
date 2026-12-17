
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sections = document.querySelectorAll(
      "#sobre, #projetos, #habilidades, #servicos, #contato"
    );

    const elements = new Set<HTMLElement>();

    sections.forEach((section) => {
      const heading = section.querySelector("h2");

      if (heading instanceof HTMLElement) {
        elements.add(heading);
      }

      section
        .querySelectorAll("article")
        .forEach((article) => {
          elements.add(article);
        });

      if (section.id === "contato") {
        section
          .querySelectorAll('a[target="_blank"]')
          .forEach((link) => {
            if (link instanceof HTMLElement) {
              elements.add(link);
            }
          });
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add("reveal-element");

      const siblings = Array.from(
        element.parentElement?.children ?? []
      );

      const index = siblings.indexOf(element);

      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(Math.max(index, 0) * 80, 240)}ms`
      );

      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove(
          "reveal-element",
          "reveal-visible"
        );

        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return (
    <style>{`
      .reveal-element {
        opacity: 0;
        translate: 0 25px;
        transition:
          opacity 0.7s ease-out,
          translate 0.7s ease-out,
          border-color 0.3s ease,
          box-shadow 0.3s ease,
          background-color 0.3s ease,
          transform 0.3s ease;
        transition-delay: var(--reveal-delay, 0ms);
      }

      .reveal-element.reveal-visible {
        opacity: 1;
        translate: 0 0;
      }

      .reveal-element.reveal-visible:hover,
      .reveal-element:focus-within,
      .reveal-element:focus {
        opacity: 1;
        translate: 0 0;
        transition-delay: 0ms;
      }

      @media (prefers-reduced-motion: reduce) {
        .reveal-element {
          opacity: 1 !important;
          translate: none !important;
          transition: none !important;
        }
      }
    `}</style>
  );
}
