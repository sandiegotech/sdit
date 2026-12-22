/* print.js — the quiet Print action, running footer URL, and embed fallbacks.
   No inline handlers: pages call window.print() from this file only. */
(function () {
  if (window.__sditPrintReady) return;
  window.__sditPrintReady = true;

  function youtubeWatchUrl(src) {
    var m = String(src || "").match(/(?:youtube(?:-nocookie)?\.com\/embed\/|youtu\.be\/)([\w-]{6,})/);
    return m ? "https://www.youtube.com/watch?v=" + m[1] : (src || "");
  }

  function ensureFallback(iframe) {
    var next = iframe.nextElementSibling;
    if (next && next.classList.contains("print-embed-fallback")) return;
    var wrap = iframe.parentElement;
    if (wrap && wrap.classList.contains("lesson-embed")) {
      var after = wrap.nextElementSibling;
      if (after && after.classList.contains("print-embed-fallback")) return;
    }
    var title = iframe.getAttribute("title") || iframe.getAttribute("data-print-label") || "Embedded media";
    var url = youtubeWatchUrl(iframe.getAttribute("src") || "");
    var card = document.createElement("div");
    card.className = "print-embed-fallback";
    var kicker = document.createElement("p");
    kicker.className = "print-embed-kicker";
    kicker.textContent = "On paper";
    var heading = document.createElement("p");
    heading.className = "print-embed-title";
    heading.textContent = title;
    card.appendChild(kicker);
    card.appendChild(heading);
    if (url) {
      var line = document.createElement("p");
      line.className = "print-embed-url";
      line.textContent = url;
      card.appendChild(line);
    }
    if (wrap && wrap.classList.contains("lesson-embed")) {
      wrap.parentNode.insertBefore(card, wrap.nextSibling);
    } else {
      iframe.parentNode.insertBefore(card, iframe.nextSibling);
    }
  }

  function fillFallbacks() {
    document.querySelectorAll("iframe").forEach(ensureFallback);
  }

  function printableUrl() {
    var path = (location.pathname || "/").replace(/index\.html$/, "");
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      return "learn.sandiegotech.org" + path;
    }
    return (location.host || "learn.sandiegotech.org") + path;
  }

  function cssString(value) {
    return String(value || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  }

  function pageTitle() {
    var h1 = document.querySelector("main h1");
    var title = (h1 && h1.textContent) || document.title || "SDIT";
    return title.replace(/\s+/g, " ").trim();
  }

  function ensureRunningMatter() {
    var url = printableUrl();
    var title = pageTitle();
    var box = document.querySelector(".print-running");
    if (!box) {
      box = document.createElement("div");
      box.className = "print-running";
      box.setAttribute("aria-hidden", "true");
      var urlEl = document.createElement("span");
      urlEl.className = "print-running-url";
      box.appendChild(urlEl);
      document.body.appendChild(box);
    }
    box.querySelector(".print-running-url").textContent = url;

    var style = document.getElementById("sdit-print-running");
    if (!style) {
      style = document.createElement("style");
      style.id = "sdit-print-running";
      document.head.appendChild(style);
    }
    style.textContent =
      "@media print {" +
      "@page { @top-right { content: \"" + cssString(title) + "\"; } " +
      "@bottom-left { content: \"" + cssString(url) + "\"; } }" +
      "@page :first { @top-right { content: none; } }" +
      "}";
  }

  function makePrintControl() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "print-action no-print";
    btn.setAttribute("data-print", "");
    btn.textContent = "Print";
    return btn;
  }

  function placePrintControl() {
    var existing = document.querySelector("[data-print]");
    var nav = document.querySelector(".lesson-topbar .lesson-nav");
    var eyebrow = document.querySelector(".course-eyebrow");
    var host = nav || eyebrow;
    if (host) {
      if (existing) {
        if (existing.parentNode !== host) {
          var util = existing.closest(".print-utility");
          host.appendChild(existing);
          if (util) util.remove();
        }
      } else {
        host.appendChild(makePrintControl());
      }
      return;
    }
    if (existing) return;
    var main = document.querySelector("main");
    var h1 = main && main.querySelector("h1");
    if (h1 && /\/courses\/[A-Z]+-\d+\//.test(location.pathname)) {
      var row = document.createElement("p");
      row.className = "print-utility no-print";
      row.appendChild(makePrintControl());
      h1.parentNode.insertBefore(row, h1);
    }
  }

  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-print]");
    if (!target) return;
    event.preventDefault();
    window.print();
  });

  function parkEmbedsForPrint() {
    document.querySelectorAll("iframe[src]").forEach(function (frame) {
      frame.setAttribute("data-print-src", frame.getAttribute("src") || "");
      frame.removeAttribute("src");
    });
  }

  function boot() {
    ensureRunningMatter();
    fillFallbacks();
    placePrintControl();
    if (navigator.webdriver) parkEmbedsForPrint();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  var observer = new MutationObserver(function () {
    fillFallbacks();
    placePrintControl();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { observer.disconnect(); }, 4000);

  window.addEventListener("beforeprint", function () {
    fillFallbacks();
    ensureRunningMatter();
    placePrintControl();
    document.querySelectorAll("iframe[src]").forEach(function (frame) {
      frame.setAttribute("data-print-src", frame.getAttribute("src") || "");
      frame.removeAttribute("src");
    });
  });
  window.addEventListener("afterprint", function () {
    document.querySelectorAll("iframe[data-print-src]").forEach(function (frame) {
      frame.setAttribute("src", frame.getAttribute("data-print-src") || "");
      frame.removeAttribute("data-print-src");
    });
  });
})();
