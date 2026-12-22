/**
 * 林口高中 24 屆 305 形象官網 — 全站共用原生 JavaScript (script.js)
 * 模組：
 * 1. 手機版漢堡選單開合控制（全四頁共用）
 * 2. 當前頁面 Active 導覽連結判定（全四頁共用）
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  highlightActiveNav();
});

/**
 * 1. 手機版導覽列選單開合控制
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (!toggleBtn || !nav) {
    return;
  }

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    toggleBtn.setAttribute("aria-expanded", String(nextState));
    nav.classList.toggle("is-open", nextState);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/**
 * 2. 當前頁面導覽狀態自動辨識
 */
function highlightActiveNav() {
  const navLinks = document.querySelectorAll("#primary-nav a");
  if (!navLinks.length) {
    return;
  }

  const rawPath = window.location.pathname;
  const segments = rawPath.split("/").filter(Boolean);
  const currentFile =
    segments.length > 0 && segments[segments.length - 1].endsWith(".html")
      ? segments[segments.length - 1].toLowerCase()
      : "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const hrefFile = href.split("/").filter(Boolean).pop() || "index.html";

    if (hrefFile.toLowerCase() === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}
