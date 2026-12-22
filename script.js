/**
 * 林口高中 24 屆 305 形象官網 — 全站共用原生 JavaScript (script.js)
 * 模組：
 * 1. 手機版漢堡選單開合控制（全四頁共用）
 * 2. 當前頁面 Active 導覽連結判定（全四頁共用）
 * 3. contact.html 聯絡表單驗證與模擬送出回饋
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  highlightActiveNav();
  initContactForm();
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

  // 點擊選單內任一連結後自動收合
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  // 按下 Escape 鍵時關閉選單
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  // 視窗放大超過 768px 時自動清除行動版展開狀態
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
 * 3. contact.html 表單前端驗證與模擬送出回饋
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const topicSelect = document.getElementById("sender-topic");
  const messageInput = document.getElementById("sender-message");

  const nameError = document.getElementById("error-name");
  const emailError = document.getElementById("error-email");
  const messageError = document.getElementById("error-message");
  const feedbackBox = document.getElementById("form-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    if (message) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  };

  const clearFeedback = () => {
    if (feedbackBox) {
      feedbackBox.hidden = true;
      feedbackBox.textContent = "";
    }
  };

  // 即時清除單欄位錯誤提示
  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError],
  ].forEach(([input, errorEl]) => {
    if (!input) return;
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        setFieldError(input, errorEl, "");
      }
      clearFeedback();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();

    const nameValue = nameInput ? nameInput.value.trim() : "";
    const emailValue = emailInput ? emailInput.value.trim() : "";
    const topicValue = topicSelect ? topicSelect.value : "其他建議";
    const messageValue = messageInput ? messageInput.value.trim() : "";

    let firstInvalid = null;

    if (!nameValue) {
      setFieldError(nameInput, nameError, "請填寫您的姓名或暱稱。");
      if (!firstInvalid) firstInvalid = nameInput;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    if (!emailValue) {
      setFieldError(emailInput, emailError, "請填寫您的電子信箱。");
      if (!firstInvalid) firstInvalid = emailInput;
    } else if (!emailPattern.test(emailValue)) {
      setFieldError(
        emailInput,
        emailError,
        "電子信箱格式不正確，請確認是否包含「@」與完整網域。"
      );
      if (!firstInvalid) firstInvalid = emailInput;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (!messageValue) {
      setFieldError(messageInput, messageError, "請輸入您想留言或投稿的內容。");
      if (!firstInvalid) firstInvalid = messageInput;
    } else if (messageValue.length < 5) {
      setFieldError(messageInput, messageError, "訊息內容請至少輸入 5 個字。");
      if (!firstInvalid) firstInvalid = messageInput;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // 驗證通過：顯示模擬送出成功訊息並重設表單
    if (feedbackBox) {
      const strong = document.createElement("strong");
      strong.textContent = "已收到您的校友留言！";

      const detail = document.createElement("span");
      detail.textContent = `感謝 ${nameValue} 針對「${topicValue}」提交訊息。本網站為純靜態前端展示，表單採模擬送出回饋，未實際傳送或儲存資料。`;

      feedbackBox.replaceChildren(strong, detail);
      feedbackBox.hidden = false;
      feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    form.reset();
  });
}
