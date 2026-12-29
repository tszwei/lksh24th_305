/**
 * 林口高中 24 屆 305 形象官網 — 全站共用原生 JavaScript (script.js)
 * 模組：
 * 1. 手機版漢堡選單開合控制（全四頁共用）
 * 2. 當前頁面 Active 導覽連結判定（全四頁共用）
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  highlightActiveNav();
  initImageLightbox();
  initGradeAccordionControls();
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

/**
 * 3. 全站圖片燈箱放大檢視（點擊照片可開大圖、左右切換與鍵盤操作）
 */
function initImageLightbox() {
  const images = Array.from(document.querySelectorAll(".film-frame__media img"));
  if (!images.length) {
    return;
  }

  let currentIndex = 0;
  let lastTrigger = null;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "照片放大檢視");
  lightbox.hidden = true;

  lightbox.innerHTML = `
    <button class="lightbox__close" type="button" aria-label="關閉預覽">&times;</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="上一張照片">&#8249;</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" src="" alt="">
      <figcaption class="lightbox__caption">
        <span class="lightbox__text"></span>
        <span class="lightbox__counter"></span>
      </figcaption>
    </figure>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="下一張照片">&#8250;</button>
  `;

  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector(".lightbox__img");
  const textEl = lightbox.querySelector(".lightbox__text");
  const counterEl = lightbox.querySelector(".lightbox__counter");
  const closeBtn = lightbox.querySelector(".lightbox__close");
  const prevBtn = lightbox.querySelector(".lightbox__nav--prev");
  const nextBtn = lightbox.querySelector(".lightbox__nav--next");

  const hasMultiple = images.length > 1;
  prevBtn.hidden = !hasMultiple;
  nextBtn.hidden = !hasMultiple;

  const renderImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    const target = images[currentIndex];
    imgEl.src = target.currentSrc || target.src;
    imgEl.alt = target.alt || "照片預覽";
    textEl.textContent = target.alt || "";
    counterEl.textContent = `${currentIndex + 1} / ${images.length}`;
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    renderImage(index);
    lightbox.hidden = false;
    document.body.classList.add("is-lightbox-open");
    requestAnimationFrame(() => {
      lightbox.classList.add("is-open");
      closeBtn.focus();
    });
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("is-lightbox-open");
    lightbox.hidden = true;
    imgEl.src = "";
    if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  images.forEach((img, index) => {
    img.classList.add("is-zoomable");
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", img.alt ? `放大檢視：${img.alt}` : "放大檢視照片");

    img.addEventListener("click", () => openLightbox(index, img));
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index, img);
      }
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => renderImage(currentIndex - 1));
  nextBtn.addEventListener("click", () => renderImage(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    } else if (hasMultiple && event.key === "ArrowLeft") {
      renderImage(currentIndex - 1);
    } else if (hasMultiple && event.key === "ArrowRight") {
      renderImage(currentIndex + 1);
    }
  });
}

/**
 * 4. 班級大小事時間線：年級全部展開／全部收合按鈕
 */
function initGradeAccordionControls() {
  const buttons = document.querySelectorAll("[data-grade-action]");
  const groups = document.querySelectorAll(".grade-group");

  if (!buttons.length || !groups.length) {
    return;
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const shouldOpen = btn.getAttribute("data-grade-action") === "expand";
      groups.forEach((group) => {
        group.open = shouldOpen;
      });
    });
  });
}
