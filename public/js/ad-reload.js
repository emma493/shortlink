/* Shortlink — Ad watchdog.
 * Keeps social bar + popunder alive on every page.
 * If they disappear (removed, clicked, navigated away, or never loaded),
 * they are re-injected immediately with a fresh cache-bust.
 */
(function () {
  const SOCIAL_BAR_SRC = "https://carwheelcn.com/14/21699222c7506bedb0c31e7800c03395";
  const POPUNDER_SRC = "https://sufae.com/1/4681af4c355a0898ae202fb8c86100b7";

  function removeAds() {
    document.querySelectorAll('script[src*="carwheelcn.com/14/21699222c7506bedb0c31e7800c03395"]').forEach((s) => s.remove());
    document.querySelectorAll('script[src*="sufae.com/1/4681af4c355a0898ae202fb8c86100b7"]').forEach((s) => s.remove());
  }

  function injectScript(src) {
    const s = document.createElement("script");
    s.src = src + "?t=" + Date.now();
    s.setAttribute("data-cfasync", "false");
    s.async = true;
    document.head.appendChild(s);
  }

  function reloadAds() {
    removeAds();
    injectScript(SOCIAL_BAR_SRC);
    injectScript(POPUNDER_SRC);
  }

  function adsArePresent() {
    const social = document.querySelector('script[src*="carwheelcn.com/14/21699222c7506bedb0c31e7800c03395"]');
    const pop = document.querySelector('script[src*="sufae.com/1/4681af4c355a0898ae202fb8c86100b7"]');
    return Boolean(social && pop);
  }

  // 1. Initial load
  reloadAds();

  // 2. Watchdog: poll every 2 seconds. If either ad is missing, restore it.
  setInterval(function () {
    if (!adsArePresent()) {
      reloadAds();
    }
  }, 2000);

  // 3. Tab visibility: user came back to this tab — refresh ads
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      reloadAds();
    }
  });

  // 4. Scroll: user moved on the page — refresh ads if missing
  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        if (!adsArePresent()) {
          reloadAds();
        }
        ticking = false;
      });
      ticking = true;
    }
  });
})();
