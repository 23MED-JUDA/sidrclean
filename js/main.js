document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const overlay = document.createElement("button");
    overlay.className = "nav-overlay";
    overlay.type = "button";
    overlay.setAttribute("aria-label", "إغلاق القائمة");
    overlay.setAttribute("aria-hidden", "true");
    overlay.tabIndex = -1;
    document.body.appendChild(overlay);

    const closeButton = document.createElement("button");
    closeButton.className = "nav-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "إغلاق القائمة");
    closeButton.innerHTML = '<span aria-hidden="true">×</span>';
    nav.prepend(closeButton);

    const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
    const setMenu = (open, restoreFocus = false) => {
      const shouldOpen = Boolean(open && isMobile());
      nav.classList.toggle("open", shouldOpen);
      overlay.classList.toggle("visible", shouldOpen);
      document.body.classList.toggle("nav-open", shouldOpen);
      menuButton.setAttribute("aria-expanded", String(shouldOpen));
      menuButton.setAttribute("aria-label", shouldOpen ? "إغلاق القائمة" : "فتح القائمة");
      overlay.setAttribute("aria-hidden", String(!shouldOpen));
      if (shouldOpen) {
        closeButton.focus({ preventScroll: true });
      } else if (restoreFocus) {
        menuButton.focus({ preventScroll: true });
      }
    };

    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    closeButton.addEventListener("click", () => setMenu(false, true));
    overlay.addEventListener("click", () => setMenu(false, true));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) setMenu(false, true);
      if (event.key === "Tab" && nav.classList.contains("open")) {
        const focusable = [closeButton, ...nav.querySelectorAll("a[href]")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (!isMobile()) setMenu(false);
    }, { passive: true });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const topButton = document.querySelector(".back-to-top");
  if (topButton) {
    const updateTopButton = () => topButton.classList.toggle("visible", window.scrollY > 450);
    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const date = document.getElementById("date");
  if (date) {
    const today = new Date();
    date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
});
