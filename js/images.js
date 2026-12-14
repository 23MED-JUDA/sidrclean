/*
 * SIDRCLEAN | image loading.
 *
 * An image that has not arrived yet keeps its space and shows a soft sweep
 * while it loads, then fades in. The classes are added by this file, so with
 * JavaScript off every image behaves exactly as before, and a timer makes
 * sure a slow or broken file can never leave an image invisible.
 */
(() => {
  const FRAMES =
    ".service-image, .hero-image-frame, .feature-image, .ba-frame, .service-page-media";
  const FRAME = "has-skeleton";
  const LOADING = "is-loading";
  const LOADED = "is-loaded";

  function attach(root) {
    const scope = root || document;
    scope.querySelectorAll("img").forEach((img) => {
      if (img.dataset.loaded === "bound") return;
      img.dataset.loaded = "bound";
      if (img.complete && img.naturalWidth > 0) return;

      const frame = img.parentElement;
      const shimmer = frame && frame.matches(FRAMES);
      img.classList.add(LOADING);
      if (shimmer) frame.classList.add(FRAME);

      const finish = () => {
        img.classList.remove(LOADING);
        img.classList.add(LOADED);
        if (frame) frame.classList.remove(FRAME);
      };
      img.addEventListener("load", finish, { once: true });
      img.addEventListener("error", finish, { once: true });
      setTimeout(finish, 10000);
    });
  }

  window.SIDRCLEAN_IMAGES = { attach };

  const init = () => attach(document);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
