import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Keep route content visible even when returning from an external WooCommerce
 * page or restoring the tab from the browser back/forward cache. The old
 * observer-only approach could leave newly restored sections at opacity: 0.
 */
function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const revealTree = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("[data-reveal]")) node.classList.add("is-revealed");
      node.querySelectorAll("[data-reveal]").forEach((element) => {
        element.classList.add("is-revealed");
      });
    };

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      element.classList.add("is-revealed");
    });

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(revealTree));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // Browser back/forward cache can restore a page without a React remount.
    const handlePageShow = () => {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        element.classList.add("is-revealed");
      });
    };
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      mutations.disconnect();
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [pathname]);

  return null;
}

export default ScrollReveal;
