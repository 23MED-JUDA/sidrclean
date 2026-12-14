/*
 * SIDRCLEAN | customer reviews.
 *
 * Pages that show reviews carry an empty section:
 *
 *   <section class="section reviews-section" data-reviews-section hidden>
 *     ... heading ...
 *     <div class="reviews-grid" data-reviews-list></div>
 *   </section>
 *
 * This file reads data/reviews.json and fills that list. While the file is
 * empty ([]) the section keeps its `hidden` attribute, so the page shows no
 * heading, no card and no gap: a missing file, a 404 or a half-written entry
 * all end the same way, with nothing on the page. Nothing is ever generated
 * here; every card comes from an entry in that file.
 */
(() => {
  const FILE = "data/reviews.json";

  /* Star labels are the only words this file adds to the page. The review text
     itself is shown exactly as it was written in the data file. */
  const labels = {
    ar: (n) => `التقييم ${n} من 5`,
    en: (n) => `Rated ${n} out of 5`,
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");

  const text = (value) =>
    typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";

  /* 2026-12-20 -> 20/12/2026, same rule as the booking message, so a date can
     never come out in another calendar. */
  function formatDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
  }

  /* An entry counts only when it has a name, text and a rating from 1 to 5.
     Anything incomplete is skipped rather than shown half-built. */
  function normalise(entry) {
    if (!entry || typeof entry !== "object") return null;
    const name = text(entry.name);
    const body = text(entry.text);
    const rating = Math.round(Number(entry.rating));
    if (!name || !body || !Number.isFinite(rating) || rating < 1 || rating > 5) {
      return null;
    }
    const date = text(entry.date);
    return {
      name,
      city: text(entry.city),
      rating,
      text: body,
      service: text(entry.service),
      date,
      sortKey: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
    };
  }

  function stars(rating) {
    const wrap = document.createElement("span");
    wrap.className = "review-stars";
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", labels[lang()](rating));
    for (let i = 1; i <= 5; i += 1) {
      const star = document.createElement("span");
      star.className = i <= rating ? "review-star is-full" : "review-star";
      star.setAttribute("aria-hidden", "true");
      star.textContent = i <= rating ? "\u2605" : "\u2606";
      wrap.append(star);
    }
    return wrap;
  }

  function card(review) {
    const article = document.createElement("article");
    article.className = "review-card";
    article.append(stars(review.rating));

    const body = document.createElement("p");
    body.className = "review-text";
    body.textContent = review.text;
    article.append(body);

    const meta = document.createElement("div");
    meta.className = "review-meta";

    const name = document.createElement("strong");
    name.className = "review-name";
    name.textContent = review.city ? `${review.name} \u00b7 ${review.city}` : review.name;
    meta.append(name);

    const details = [review.service, formatDate(review.date)].filter(Boolean);
    if (details.length) {
      const line = document.createElement("span");
      line.className = "review-detail";
      line.textContent = details.join(" \u00b7 ");
      meta.append(line);
    }
    article.append(meta);
    return article;
  }

  const PER_PAGE = 6;
  let pager = null;
  let skeletonTimer = null;

  function skeletonCard() {
    const article = document.createElement("article");
    article.className = "review-card is-skeleton";
    article.setAttribute("aria-hidden", "true");
    ["", "is-short", "is-tiny"].forEach((extra) => {
      const line = document.createElement("div");
      line.className = `sk-line${extra ? ` ${extra}` : ""}`;
      article.append(line);
    });
    return article;
  }

  /* Only shown when the data file is slow; with a fast load it never appears. */
  function showSkeleton() {
    const section = document.querySelector("[data-reviews-section]");
    const list = document.querySelector("[data-reviews-list]");
    if (!section || !list) return;
    list.textContent = "";
    for (let i = 0; i < 3; i += 1) list.append(skeletonCard());
    section.hidden = false;
  }

  function render(reviews) {
    const section = document.querySelector("[data-reviews-section]");
    const list = document.querySelector("[data-reviews-list]");
    if (!section || !list) return;
    if (pager) {
      pager.destroy();
      pager = null;
    }
    list.textContent = "";
    if (!reviews.length) {
      section.hidden = true;
      return;
    }
    reviews.forEach((review) => list.append(card(review)));
    section.hidden = false;
    if (window.SIDRCLEAN_PAGER) {
      pager = window.SIDRCLEAN_PAGER.mount(list, {
        perPage: PER_PAGE,
        pager: section.querySelector("[data-pager]"),
      });
    }
    if (window.SIDRCLEAN_IMAGES) window.SIDRCLEAN_IMAGES.attach(list);
  }

  let shown = [];

  function load() {
    skeletonTimer = setTimeout(showSkeleton, 350);
    fetch(FILE, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => {
        clearTimeout(skeletonTimer);
        const items = Array.isArray(data)
          ? data
          : Array.isArray(data && data.reviews)
            ? data.reviews
            : [];
        shown = items
          .map(normalise)
          .filter(Boolean)
          .map((review, index) => ({ review, index }))
          /* newest first; entries without a valid date keep the order written */
          .sort((a, b) => {
            const x = a.review.sortKey;
            const y = b.review.sortKey;
            if (x && y && x !== y) return x < y ? 1 : -1;
            if (x && !y) return -1;
            if (!x && y) return 1;
            return a.index - b.index;
          })
          .map((item) => item.review);
        render(shown);
      })
      .catch(() => {
        clearTimeout(skeletonTimer);
        render([]);
      });
  }

  function init() {
    load();
    /* the language toggle swaps the star labels without a page reload */
    document.querySelectorAll(".lang-switch").forEach((button) =>
      button.addEventListener("click", () => setTimeout(() => render(shown), 0)),
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
