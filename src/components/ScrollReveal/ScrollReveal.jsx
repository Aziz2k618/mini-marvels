import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Adds a restrained entrance as marked sections enter the viewport. */
function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealImmediately = (element) => {
      element.classList.add("is-revealed");
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(revealImmediately);
      return undefined;
    }

    // Keep observing newly-rendered React content too (for example, the
    // checkout confirmation that replaces the checkout form without a route change).
    const observed = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    const observeElement = (element) => {
      if (!(element instanceof Element) || !element.matches("[data-reveal]") || observed.has(element)) return;
      observed.add(element);
      const delay = Number(element.dataset.revealDelay || 0);
      if (delay > 0) {
        element.style.setProperty("--reveal-delay", `${Math.min(delay, 420)}ms`);
      }
      observer.observe(element);
    };

    const observeTree = (node) => {
      if (!(node instanceof Element)) return;
      observeElement(node);
      node.querySelectorAll("[data-reveal]").forEach(observeElement);
    };

    document.querySelectorAll("[data-reveal]").forEach(observeElement);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(observeTree);
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

export default ScrollReveal;
