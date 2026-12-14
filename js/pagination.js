/*
 * SIDRCLEAN | pagination.
 *
 * Any element marked data-paginate="6" is split into pages of six items. The
 * buttons are written into the <nav data-pager> that follows it, or into the
 * one passed to mount(). Items are hidden with the `hidden` attribute, so
 * without JavaScript every item simply shows, which is also what search
 * engines and link previews see.
 *
 * js/reviews.js uses the same mount() for the reviews list.
 */
(() => {
  const mounts = [];

  const labels = {
    ar: {
      nav: "تصفح الصفحات",
      prev: "السابق",
      next: "التالي",
      page: (n) => `الصفحة ${n}`,
    },
    en: {
      nav: "Pages",
      prev: "Previous",
      next: "Next",
      page: (n) => `Page ${n}`,
    },
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");

  function mount(container, options = {}) {
    if (!container) return null;
    const items = [...container.children];
    const perPage = Math.max(
      1,
      Number(options.perPage) || Number(container.dataset.paginate) || 6,
    );
    const pageCount = Math.max(1, Math.ceil(items.length / perPage));
    const pager =
      options.pager || (container.parentElement &&
        container.parentElement.querySelector("[data-pager]"));
    let current = 1;

    function render() {
      items.forEach((item, index) => {
        item.hidden = Math.floor(index / perPage) + 1 !== current;
      });
      if (!pager) return;
      const text = labels[lang()];
      pager.textContent = "";
      pager.hidden = pageCount < 2;
      pager.setAttribute("aria-label", text.nav);
      if (pageCount < 2) return;

      const button = (label, page, className, ariaLabel) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = `pager-btn${className ? ` ${className}` : ""}`;
        el.textContent = label;
        if (ariaLabel) el.setAttribute("aria-label", ariaLabel);
        el.addEventListener("click", () => go(page));
        return el;
      };

      const prev = button(text.prev, current - 1, "pager-word", text.prev);
      prev.disabled = current === 1;
      pager.append(prev);

      for (let page = 1; page <= pageCount; page += 1) {
        const el = button(String(page), page, "", text.page(page));
        if (page === current) {
          el.classList.add("is-current");
          el.setAttribute("aria-current", "page");
        }
        pager.append(el);
      }

      const next = button(text.next, current + 1, "pager-word", text.next);
      next.disabled = current === pageCount;
      pager.append(next);
    }

    function go(page) {
      const target = Math.min(Math.max(1, page), pageCount);
      if (target === current) return;
      current = target;
      render();
      if (typeof options.onChange === "function") options.onChange(current);
      const top = container.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top > 0 ? top : 0, behavior: "smooth" });
    }

    const api = {
      render,
      go,
      destroy() {
        const index = mounts.indexOf(api);
        if (index > -1) mounts.splice(index, 1);
        if (pager) {
          pager.textContent = "";
          pager.hidden = true;
        }
        items.forEach((item) => {
          item.hidden = false;
        });
      },
      get page() {
        return current;
      },
      get pages() {
        return pageCount;
      },
    };

    mounts.push(api);
    render();
    return api;
  }

  function init() {
    document.querySelectorAll("[data-paginate]").forEach((el) => mount(el));
    /* the language toggle rewrites the button labels without a reload */
    document.querySelectorAll(".lang-switch").forEach((button) =>
      button.addEventListener("click", () =>
        setTimeout(() => mounts.forEach((m) => m.render()), 0),
      ),
    );
  }

  window.SIDRCLEAN_PAGER = { mount };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
