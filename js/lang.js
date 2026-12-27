/**
 * ==============================================================================
 * BỘ QUẢN LÝ NGÔN NGỮ (js/lang.js) — TIẾNG VIỆT (VI) / TIẾNG NHẬT (JA)
 * ==============================================================================
 *  - Ghi nhớ lựa chọn trong localStorage ('pxa_language'), mặc định tiếng Nhật.
 *  - Tự gắn nút chuyển ngôn ngữ ở góc trên bên phải mọi trang.
 *  - Khi đổi: phát sự kiện 'languagechange' trên window để từng trang tự vẽ lại.
 *  - Chữ tĩnh trong HTML: đặt data-vi / data-ja (nội dung), data-vi-title / data-ja-title
 *    (title + aria-label), data-vi-aria / data-ja-aria (chỉ aria-label), data-vi-alt / data-ja-alt (alt của ảnh).
 */

(function () {
  const STORAGE_KEY = 'pxa_language';
  const DEFAULT_LANG = 'ja';
  const root = document.documentElement;

  function readStoredLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'vi' || saved === 'ja') return saved;
    } catch (e) { }
    return DEFAULT_LANG;
  }

  let currentLang = readStoredLang();

  function applyRootLang() {
    root.lang = currentLang;
    root.classList.toggle('lang-ja', currentLang === 'ja');
    root.classList.toggle('lang-vi', currentLang === 'vi');
  }

  // Đổi chữ tĩnh có sẵn cả hai bản trong HTML
  function applyStaticTexts() {
    document.querySelectorAll('[data-vi][data-ja]').forEach(el => {
      el.textContent = el.getAttribute('data-' + currentLang);
    });
    document.querySelectorAll('[data-vi-title][data-ja-title]').forEach(el => {
      const text = el.getAttribute('data-' + currentLang + '-title');
      el.title = text;
      el.setAttribute('aria-label', text);
    });
    document.querySelectorAll('[data-vi-aria][data-ja-aria]').forEach(el => {
      el.setAttribute('aria-label', el.getAttribute('data-' + currentLang + '-aria'));
    });
    document.querySelectorAll('[data-vi-alt][data-ja-alt]').forEach(el => {
      el.alt = el.getAttribute('data-' + currentLang + '-alt');
    });
  }

  function syncSwitcher() {
    document.querySelectorAll('.lang-switcher .lang-btn').forEach(btn => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function createSwitcher() {
    if (document.querySelector('.lang-switcher')) return;
    const box = document.createElement('div');
    box.className = 'lang-switcher';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Ngôn ngữ / 言語');
    box.innerHTML = `
      <button type="button" class="lang-btn" data-lang="vi" lang="vi" title="Tiếng Việt">VI</button>
      <span class="lang-divider" aria-hidden="true">|</span>
      <button type="button" class="lang-btn" data-lang="ja" lang="ja" title="日本語">日本語</button>
    `;
    box.addEventListener('click', e => {
      const btn = e.target.closest('.lang-btn');
      if (btn) window.setLanguage(btn.dataset.lang);
    });
    document.body.appendChild(box);
  }

  window.getCurrentLang = function () {
    return currentLang;
  };

  window.setLanguage = function (lang) {
    if ((lang !== 'vi' && lang !== 'ja') || lang === currentLang) return currentLang;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { }
    applyRootLang();
    applyStaticTexts();
    syncSwitcher();
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    return currentLang;
  };

  // Script nằm cuối <body> nên phần HTML phía trên đã có sẵn: áp dụng ngay để không chớp chữ
  applyRootLang();
  createSwitcher();
  syncSwitcher();
  applyStaticTexts();
  document.addEventListener('DOMContentLoaded', applyStaticTexts);

  // Bấm Back về trang cũ (trình duyệt giữ nguyên trang): theo ngôn ngữ vừa chọn ở trang kia
  window.addEventListener('pageshow', e => {
    if (e.persisted) window.setLanguage(readStoredLang());
  });
})();
