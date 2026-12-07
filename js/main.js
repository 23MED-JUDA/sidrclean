document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const overlay = document.createElement("button");
    overlay.className = "nav-overlay";
    overlay.type = "button";
    overlay.setAttribute("aria-label", "إغلاق القائمة");
    overlay.setAttribute("tabindex", "-1");
    document.body.appendChild(overlay);

    const closeButton = document.createElement("button");
    closeButton.className = "nav-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "إغلاق القائمة");
    closeButton.innerHTML = '<span aria-hidden="true">×</span>';
    nav.prepend(closeButton);

    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      overlay.classList.toggle("visible", open);
      document.body.classList.toggle("nav-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
      if (open) closeButton.focus({ preventScroll: true });
    };

    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    closeButton.addEventListener("click", () => setMenu(false));
    overlay.addEventListener("click", () => setMenu(false));

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) setMenu(false);
    });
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
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    date.min = localDate;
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
