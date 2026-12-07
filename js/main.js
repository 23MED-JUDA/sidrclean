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
    document.body.append(overlay);

    const closeButton = document.createElement("button");
    closeButton.className = "nav-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "إغلاق القائمة");
    closeButton.innerHTML = '<span aria-hidden="true">×</span>';
    nav.prepend(closeButton);

    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const focusable = () => [closeButton, ...nav.querySelectorAll('a[href]:not([tabindex="-1"])')];
    const setMenu = (open, restoreFocus = false) => {
      const active = Boolean(open && mobileQuery.matches);
      nav.classList.toggle("open", active);
      overlay.classList.toggle("visible", active);
      document.body.classList.toggle("nav-open", active);
      menuButton.setAttribute("aria-expanded", String(active));
      menuButton.setAttribute("aria-label", active ? "إغلاق القائمة" : "فتح القائمة");
      overlay.setAttribute("aria-hidden", String(!active));
      if (active) closeButton.focus({ preventScroll: true });
      else if (restoreFocus) menuButton.focus({ preventScroll: true });
    };

    menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
    closeButton.addEventListener("click", () => setMenu(false, true));
    overlay.addEventListener("click", () => setMenu(false, true));
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", event => {
      if (!nav.classList.contains("open")) return;
      if (event.key === "Escape") { event.preventDefault(); setMenu(false, true); }
      if (event.key === "Tab") {
        const items = focusable();
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    const handleViewport = () => { if (!mobileQuery.matches) setMenu(false); };
    if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", handleViewport);
    else window.addEventListener("resize", handleViewport, { passive: true });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const date = document.getElementById("date");
  if (date) {
    const today = new Date();
    date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length && !window.matchMedia("(max-width: 760px)").matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); instance.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("is-visible"));
});
