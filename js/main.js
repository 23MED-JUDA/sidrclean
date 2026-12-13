/* SIDRCLEAN | Shared navigation, WhatsApp links and page behavior. */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- WhatsApp links (number lives in js/config.js) ---------- */
  const waNumber = String(window.SIDRCLEAN_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const waText = () => document.documentElement.lang === "en"
    ? "Hello SIDRCLEAN, I would like to ask about your cleaning services."
    : "مرحبًا SIDRCLEAN، أرغب في الاستفسار عن خدمات التنظيف.";

  const hydrateWhatsApp = () => {
    if (!waNumber) return;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText())}`;
    document.querySelectorAll("[data-whatsapp]").forEach(link => {
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.setAttribute("aria-label", document.documentElement.lang === "en"
        ? `Contact SIDRCLEAN on WhatsApp: +${waNumber}`
        : `تواصل مع SIDRCLEAN على واتساب: +${waNumber}`);
    });
    document.querySelectorAll("[data-whatsapp-number]").forEach(el => {
      el.textContent = `+${waNumber}`;
    });
  };
  hydrateWhatsApp();
  document.querySelectorAll(".lang-switch").forEach(btn => btn.addEventListener("click", () => setTimeout(hydrateWhatsApp, 0)));

  /* ---------- Mobile navigation ---------- */
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    // Mark the current page so the same navigation works consistently everywhere.
    const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    nav.querySelectorAll('a[href]').forEach(link => {
      const target = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (currentFile.startsWith("service-") && target === "services.html") link.classList.add("active");
      if (target === currentFile) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });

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
    /* The drawer lives inside the sticky header. That header has a backdrop
       filter, which makes it the containing block for position:fixed children
       (Safari and Chrome), and its z-index creates a stacking context that
       painted the drawer under the overlay, so taps on a link hit the overlay
       and just closed the menu. On phones the drawer is moved to body level
       while it is open: it then positions against the viewport and stacks
       above both the overlay and the header. It is moved back on close. */
    const navHome = nav.parentNode;
    let navAnchor = nav.nextSibling;
    const setMenu = (open, restoreFocus = false) => {
      const active = Boolean(open && mobileQuery.matches);
      if (active && nav.parentNode !== document.body) {
        navAnchor = nav.nextSibling;
        document.body.appendChild(nav);
      } else if (!active && nav.parentNode === document.body && navHome) {
        navHome.insertBefore(nav, navAnchor);
      }
      nav.classList.toggle("open", active);
      overlay.classList.toggle("visible", active);
      document.body.classList.toggle("nav-open", active);
      document.body.style.overflow = active ? "hidden" : "";
      document.documentElement.style.overflow = active ? "hidden" : "";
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

  /* Footer year and earliest booking date */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const date = document.getElementById("date");
  if (date) {
    const today = new Date();
    date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  }

  /* ---------- Back to top: only visible once there is something to go back to ---------- */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const toggle = () => backToTop.classList.toggle("is-visible", window.scrollY > 500);
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
  }

  /* In-view decoration */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length && !window.matchMedia("(max-width: 760px)").matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); instance.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("is-visible"));
});
