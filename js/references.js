/**
 * ==============================================================================
 * LOGIC QUẢN LÝ TÀI LIỆU THAM KHẢO & NGUỒN (js/references.js) — HỖ TRỢ SONG NGỮ (VI / JA)
 * ==============================================================================
 * Cung cấp khung hiển thị trích dẫn tài liệu tham khảo:
 *  - Tự động dựng hộp thoại modal tra cứu nguồn
 *  - Bộ lọc tìm kiếm nhanh theo tác giả, tên, năm thời gian thực
 *  - Chuyển đổi giữa "Nguồn của bài đang đọc" và "Xem tất cả nguồn của trang"
 *  - Hỗ trợ nút tròn hình cuốn sách có thể ghim bên cạnh popup hoặc sticky bên trái ảnh
 */

(function () {
  'use strict';

  // SVG Biểu tượng cuốn sách mở (Open Book) màu vàng viền thanh lịch
  const BOOK_ICON_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
  `;

  // SVG Biểu tượng ổ khóa giải mã (Decoder Lock) màu vàng viền thanh lịch
  const DECODE_ICON_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      <circle cx="12" cy="16" r="1.2"></circle>
    </svg>
  `;

  // SVG Biểu tượng bóng đèn (trí tuệ) cho nút Bản quyền & Miễn trừ trách nhiệm
  const BULB_ICON_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
      <path d="M9 18h6"></path>
      <path d="M10 22h4"></path>
    </svg>
  `;

  const CONTACT_EMAIL = 'pxa.sumenhthamlang@gmail.com';
  const MAIL_LINK = `<a href="mailto:${CONTACT_EMAIL}" class="ref-link-url">${CONTACT_EMAIL}</a>`;

  // Nội dung "Bản quyền & Miễn trừ trách nhiệm"
  const DISCLAIMER_I18N = {
    ja: {
      btnLabel: '著作権・免責',
      btnTitle: '著作権・免責事項を見る',
      modalTitle: '著作権・免責事項',
      paragraphs: [
        '本ウェブサイトは、FPT大学ハノイ校日本語学科の学生グループ「<span lang="vi">Nối vòng tay lớn</span>」による卒業プロジェクトの成果物です。',
        '学習目的で制作したものであり、営利目的を含むその他の目的での利用は意図しておりません。今後、利用目的を変更する場合や、商業目的でプロジェクトを展開する場合には、著作権および知的財産権に関する現行の法令を遵守することを約束します。',
        '本ウェブサイトに掲載している歴史資料の画像は、それぞれの著作者、所蔵機関または権利者に著作権が帰属します。各画像については、確認できる範囲で出典および参考情報を明記するよう努めています。また、これらの資料の使用にあたっては、第三者の著作権その他の権利を侵害しないよう配慮しています。',
        '掲載内容や画像の使用について、著作権その他の権利に関する問題やご指摘がございましたら、お手数ですが下記のメールアドレスまでご連絡ください。出典情報の補足・修正、または該当箇所の削除など、速やかに対応いたします。',
        `お問い合わせ先：[${MAIL_LINK}]`
      ]
    },
    vi: {
      btnLabel: 'Bản quyền',
      btnTitle: 'Xem thông tin bản quyền & miễn trừ trách nhiệm',
      modalTitle: 'Bản quyền và miễn trừ trách nhiệm',
      paragraphs: [
        'Website là sản phẩm dự án tốt nghiệp của nhóm sinh viên chuyên ngành Ngôn ngữ Nhật “Nối vòng tay lớn” trường Đại học FPT Hà Nội. Sản phẩm phục vụ mục đích học tập, cam kết không phục vụ mục đích thương mại hay mục đích nào khác. Trong tương lai, nếu có mục đích khác hay việc phát triển dự án với mục đích thương mại, nhóm cam kết tuân thủ mọi quy định liên quan đến Luật bản quyền, sở hữu trí tuệ hiện hành.',
        'Các hình ảnh tư liệu lịch sử được sử dụng trên website thuộc quyền sở hữu của các tác giả, cơ quan lưu trữ hoặc tổ chức nắm giữ bản quyền tương ứng. Nhóm thực hiện đã nghiêm túc trong việc ghi đầy đủ nguồn và thông tin tham khảo cho từng hình ảnh trong phạm vi có thể xác định. Việc sử dụng các tư liệu này không nhằm mục đích xâm phạm quyền sở hữu trí tuệ của bất kỳ cá nhân hoặc tổ chức nào.',
        `Nếu có cá nhân hoặc tổ chức nắm giữ bản quyền nhận thấy việc sử dụng hình ảnh hoặc thông tin trên website chưa phù hợp với quy định về quyền tác giả, vui lòng liên hệ qua email [${MAIL_LINK}]. Nhóm thực hiện sẵn sàng phối hợp để bổ sung thông tin nguồn, chỉnh sửa hoặc gỡ bỏ nội dung liên quan trong thời gian sớm nhất.`
      ]
    }
  };

  // Từ điển ngôn ngữ cho giao diện khung nguồn & giải mã
  const I18N = {
    vi: {
      btnLabel: 'Nguồn',
      btnTitle: 'Xem tài liệu tham khảo & nguồn trích dẫn',
      modalTitle: 'Tài liệu tham khảo',
      tabCurrent: 'Nguồn của đoạn hiện tại',
      tabAll: 'Tất cả các nguồn',
      searchPlaceholder: 'Tìm theo tác giả, tên, năm',
      countSuffix: 'nguồn',
      emptyText: 'Không tìm thấy tài liệu phù hợp.',
      sampleTag: '[nguồn mẫu]'
    },
    ja: {
      btnLabel: '参考文献',
      btnTitle: '参考文献一覧を見る',
      modalTitle: '参考文献',
      tabCurrent: '現在の項目の出典',
      tabAll: 'すべての出典',
      searchPlaceholder: '著者名、文献名、年で検索',
      countSuffix: '件の出典',
      emptyText: '該当する参考文献が見つかりませんでした。',
      sampleTag: '[サンプル出典]'
    }
  };

  // Quản lý trạng thái hiện tại
  let currentLang = 'vi';
  let activeTab = 'current'; // 'current' | 'all'
  let currentSources = [];
  let allSources = [];
  let searchQuery = '';
  let activeEventId = null;

  // DOM Elements của hộp thoại tham khảo
  let modalEl = null;
  let dialogEl = null;
  let titleEl = null;
  let tabCurrentBtn = null;
  let tabAllBtn = null;
  let searchInput = null;
  let searchClearBtn = null;
  let countEl = null;
  let listEl = null;
  let emptyEl = null;
  let closeBtn = null;

  // DOM Elements của hộp thoại Giải mã (Decode modal)
  let decodeModalEl = null;
  let decodeDialogEl = null;
  let decodeBadgeEl = null;
  let decodeTitleEl = null;
  let decodeSubEl = null;
  let decodeBodyEl = null;
  let decodeCloseBtn = null;
  let currentDecodeOptions = null;

  // Lấy ngôn ngữ hiện hành
  function getLang() {
    if (typeof window.getCurrentLang === 'function') {
      return window.getCurrentLang();
    }
    try {
      const stored = localStorage.getItem('pxa_language');
      if (stored === 'ja' || stored === 'vi') return stored;
    } catch (e) { }
    const docLang = document.documentElement.lang;
    return docLang === 'ja' ? 'ja' : 'vi';
  }

  // Khởi tạo DOM Hộp thoại Modal "Tài liệu tham khảo"
  function initModalDOM() {
    if (document.getElementById('pxaRefModal')) {
      modalEl = document.getElementById('pxaRefModal');
      return;
    }

    const t = I18N[currentLang] || I18N.vi;

    const modal = document.createElement('div');
    modal.className = 'ref-modal';
    modal.id = 'pxaRefModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pxaRefTitle');

    modal.innerHTML = `
      <div class="ref-dialog" id="pxaRefDialog">
        <div class="ref-dialog-header">
          <div class="ref-dialog-title-wrap">
            <h2 class="ref-dialog-title" id="pxaRefTitle">${t.modalTitle}</h2>
          </div>
          <button type="button" class="ref-close-btn" id="pxaRefClose" aria-label="Đóng (Esc)" title="Đóng">×</button>
        </div>

        <div class="ref-search-wrap">
          <svg class="ref-search-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
          <input type="text" class="ref-search-input" id="pxaRefSearch" placeholder="${t.searchPlaceholder}" autocomplete="off" />
          <button type="button" class="ref-search-clear" id="pxaRefSearchClear" hidden title="Xóa">×</button>
        </div>

        <div class="ref-list-wrap">
          <ul class="ref-list" id="pxaRefList"></ul>
          <div class="ref-empty" id="pxaRefEmpty" hidden>
            <div class="ref-empty-icon">📖</div>
            <p>${t.emptyText}</p>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    modalEl = modal;
    dialogEl = modal.querySelector('#pxaRefDialog');
    titleEl = modal.querySelector('#pxaRefTitle');
    searchInput = modal.querySelector('#pxaRefSearch');
    searchClearBtn = modal.querySelector('#pxaRefSearchClear');
    listEl = modal.querySelector('#pxaRefList');
    emptyEl = modal.querySelector('#pxaRefEmpty');
    closeBtn = modal.querySelector('#pxaRefClose');

    // Gắn sự kiện đóng modal
    closeBtn.addEventListener('click', closeRefModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeRefModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl && modalEl.classList.contains('is-open')) {
        closeRefModal();
      }
    });

    // Tìm kiếm thời gian thực
    searchInput.addEventListener('input', function () {
      searchQuery = (this.value || '').trim().toLowerCase();
      searchClearBtn.hidden = !searchQuery;
      renderList();
    });

    searchClearBtn.addEventListener('click', function () {
      searchInput.value = '';
      searchQuery = '';
      searchClearBtn.hidden = true;
      searchInput.focus();
      renderList();
    });
  }

  // Định dạng dòng hiển thị cho từng nguồn tài liệu
  function formatCitationHtml(item, index) {
    const num = item.id || (index + 1);
    let html = '';

      if (item.text) {
        // Tự động chuyển đổi các đường link URL trong văn bản thành thẻ <a> có thể bấm mở trong tab mới
        const urlRegex = /(https?:\/\/[^\s\)\],<"']+)/g;
        const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        let formatted = '';
        let offset = 0;
        for (const { start, end } of item.italics || []) {
          formatted += escapeText(item.text.slice(offset, start));
          formatted += '<i>' + escapeText(item.text.slice(start, end)) + '</i>';
          offset = end;
        }
        formatted += escapeText(item.text.slice(offset));
        html = formatted.replace(urlRegex, function (url) {
          return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="ref-link-url">${url}</a>`;
        });
      } else if (item.rawHtml) {
        html = item.rawHtml;
      } else {
        const parts = [];
        if (item.author) parts.push(`<strong>${item.author}</strong>`);
        if (item.title) parts.push(`“${item.title}”`);
        if (item.source) parts.push(`<em>${item.source}</em>`);
        if (item.year) parts.push(item.year);
        if (item.pages) parts.push(item.pages);
        if (item.type) parts.push(`[${item.type}]`);

        html = parts.join(', ');
        if (html && !html.endsWith('.')) html += '.';
        if (item.tag) {
          html += ` <span class="ref-tag">[${item.tag}]</span>`;
        }
        if (item.url) {
          html += ` <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="ref-link-url">${item.url}</a>`;
        }
      }

      return `
      <li class="ref-item" data-id="${num}">
        <span class="ref-num">[${num}]</span>
        <div class="ref-content">${html}</div>
      </li>
    `;
    }

    // Render danh sách nguồn đã lọc
    function renderList() {
      if (!listEl) return;
      const t = I18N[currentLang] || I18N.vi;

      // Lấy toàn bộ danh sách nguồn (ưu tiên dữ liệu 95 nguồn)
      let sourceList = window.REFERENCES_DATA?.all || window.REFERENCES_DATA?.items || allSources;
      if ((!sourceList || sourceList.length === 0) && window.REFERENCES_DATA?.defaultSources) {
        sourceList = window.REFERENCES_DATA.defaultSources[currentLang] || window.REFERENCES_DATA.defaultSources.vi;
      }
      if (!sourceList) sourceList = [];

      // Lọc theo từ khóa tìm kiếm (hỗ trợ tìm kiếm số thứ tự như 45, [45], hoặc từ khóa bất kỳ)
      let filtered = sourceList;
      if (searchQuery) {
        const q = searchQuery.trim().toLowerCase();
        const numMatch = q.match(/^\[?(\d+)\]?$/);
        const targetId = numMatch ? parseInt(numMatch[1], 10) : null;

        filtered = sourceList.filter(item => {
          const itemId = item.id;
          // Trùng ID hoặc ID chứa chuỗi số đang tìm
          if (targetId !== null && itemId === targetId) return true;
          if (itemId != null && String(itemId).includes(q)) return true;
          if (itemId != null && `[${itemId}]`.includes(q)) return true;

          // Tìm trong nội dung trích dẫn
          const text = [
            item.text || '',
            item.author || '',
            item.title || '',
            item.source || '',
            item.year || '',
            item.tag || '',
            item.url || '',
            item.rawHtml || ''
          ].join(' ').toLowerCase();

          return text.includes(q);
        });

        // Nếu tìm kiếm theo số cụ thể (ví dụ 45), ưu tiên xếp mục có đúng ID 45 lên đầu
        if (targetId !== null) {
          filtered.sort((a, b) => {
            if (a.id === targetId) return -1;
            if (b.id === targetId) return 1;
            return (a.id || 0) - (b.id || 0);
          });
        }
      }

        if (filtered.length === 0) {
          listEl.innerHTML = '';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
          listEl.innerHTML = filtered.map((item, idx) => formatCitationHtml(item, idx)).join('');
        }
      }

      // Mở hộp thoại Modal "Tài liệu tham khảo"
      function openRefModal(options = {}) {
        initModalDOM();
        currentLang = getLang();

        // Cập nhật câu chữ theo ngôn ngữ
        const t = I18N[currentLang] || I18N.vi;
          if (titleEl) titleEl.textContent = t.modalTitle;
          if (searchInput) searchInput.placeholder = t.searchPlaceholder;
          if (emptyEl) {
            const p = emptyEl.querySelector('p');
            if (p) p.textContent = t.emptyText;
          }

          // Thiết lập nguồn dữ liệu toàn bộ
          allSources = window.REFERENCES_DATA?.all || window.REFERENCES_DATA?.items || (window.REFERENCES_DATA?.defaultSources && (window.REFERENCES_DATA.defaultSources[currentLang] || window.REFERENCES_DATA.defaultSources.vi)) || [];

            // Reset tìm kiếm
            if (searchInput) {
              searchInput.value = '';
            }
            searchQuery = '';
            if (searchClearBtn) searchClearBtn.hidden = true;

            renderList();

            modalEl.classList.add('is-open');
            document.body.style.overflow = 'hidden';

            // Focus vào input tìm kiếm để người dùng có thể gõ ngay nếu muốn
            setTimeout(() => {
              if (searchInput) searchInput.focus();
            }, 150);
          }

          // Đóng hộp thoại Modal
          function closeRefModal() {
            if (!modalEl) return;
            modalEl.classList.remove('is-open');
            // Khôi phục lại scroll nếu không còn modal nào khác đang mở
            const anyModalOpen = document.querySelector('.modal:not([hidden]), .ref-modal.is-open');
            if (!anyModalOpen) {
              document.body.style.overflow = '';
            }
          }

          // Tạo phần tử nút bấm Nguồn (hình cuốn sách)
          function createTriggerButton(options = {}) {
            currentLang = getLang();
            const t = I18N[currentLang] || I18N.vi;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `ref-trigger-btn ${options.className || ''}`.trim();
            btn.setAttribute('aria-label', options.label || t.btnTitle);
            btn.setAttribute('title', options.title || t.btnTitle);
            if (options.id) btn.id = options.id;
            if (options.eventId) btn.dataset.eventId = options.eventId;

            btn.innerHTML = `
      <div class="ref-btn-icon-circle">
        ${BOOK_ICON_SVG}
      </div>
      <span class="ref-btn-label">${options.label || t.btnLabel}</span>
    `;

            btn.addEventListener('click', function (e) {
              e.stopPropagation();
              openRefModal(options);
            });

            return btn;
          }

          // Tự động gắn nút Nguồn vào các popup modal timeline nếu có
          function bindToTimelineModals() {
            const sheet = document.getElementById('sheet');
            if (sheet && !document.getElementById('sheetRefBtn')) {
              const btn = createTriggerButton({
                id: 'sheetRefBtn',
                className: 'popup-side-ref-btn',
                pageKey: 'timeline'
              });
              sheet.parentElement.insertBefore(btn, sheet);
            }

            const storySheet = document.getElementById('storySheet');
            if (storySheet && !document.getElementById('storyRefBtn')) {
              const btn = createTriggerButton({
                id: 'storyRefBtn',
                className: 'popup-side-ref-btn',
                pageKey: 'timeline'
              });
              storySheet.parentElement.insertBefore(btn, storySheet);
            }
          }

          // Khởi tạo DOM Hộp thoại Modal "Giải mã tình báo" (Decode Modal)
          function initDecodeModalDOM() {
            if (document.getElementById('pxaDecodeModal')) {
              decodeModalEl = document.getElementById('pxaDecodeModal');
              return;
            }

            const t = I18N[currentLang] || I18N.vi;

            const modal = document.createElement('div');
            modal.className = 'decode-modal';
            modal.id = 'pxaDecodeModal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'pxaDecodeTitle');

            modal.innerHTML = `
      <div class="decode-dialog" id="pxaDecodeDialog">
        <div class="ref-dialog-header">
          <div class="ref-dialog-title-wrap">
            <span class="decode-dialog-badge" id="pxaDecodeBadge">${t.decodeBadge}</span>
            <h2 class="decode-dialog-title" id="pxaDecodeTitle">${t.decodeModalTitle}</h2>
            <p class="decode-dialog-sub" id="pxaDecodeSub">${t.decodeSub}</p>
          </div>
          <button type="button" class="ref-close-btn" id="pxaDecodeClose" aria-label="Đóng (Esc)" title="Đóng">×</button>
        </div>
        <div class="decode-body-wrap" id="pxaDecodeBody"></div>
      </div>
    `;

            document.body.appendChild(modal);

            decodeModalEl = modal;
            decodeDialogEl = modal.querySelector('#pxaDecodeDialog');
            decodeBadgeEl = modal.querySelector('#pxaDecodeBadge');
            decodeTitleEl = modal.querySelector('#pxaDecodeTitle');
            decodeSubEl = modal.querySelector('#pxaDecodeSub');
            decodeBodyEl = modal.querySelector('#pxaDecodeBody');
            decodeCloseBtn = modal.querySelector('#pxaDecodeClose');

            decodeCloseBtn.addEventListener('click', closeDecodeModal);
            modal.addEventListener('click', function (e) {
              if (e.target === modal) {
                closeDecodeModal();
              }
            });

            document.addEventListener('keydown', function (e) {
              if (e.key === 'Escape' && decodeModalEl && decodeModalEl.classList.contains('is-open')) {
                closeDecodeModal();
              }
            });
          }

          // Mở hộp thoại Modal "Giải mã tình báo"
          function openDecodeModal(options = {}) {
            initDecodeModalDOM();
            currentLang = getLang();
            currentDecodeOptions = options;
            const t = I18N[currentLang] || I18N.vi;
            const isJa = currentLang === 'ja';

            decodeBadgeEl.textContent = options.badge || t.decodeBadge;
            decodeTitleEl.textContent = options.modalTitle || t.decodeModalTitle;
            decodeSubEl.textContent = options.subTitle || t.decodeSub;

            let sec1Html = '';
            let sec2Html = '';
            let sec3Html = '';

            if (options.pageKey === 'postwar') {
              sec1Html = isJa
                ? '諜報員ファム・スアン・アンは、平和回復後もその生涯を通じて沈黙を守り続けました。生前に遺された16個の勲章、軍服、愛用のカメラやタイプライターは、沈黙の中に秘められた並外れた諜報キャリアを雄弁に物語っています。'
                : 'Thiếu tướng Phạm Xuân Ẩn sau ngày đất nước thống nhất vẫn giữ trọn sự khiêm nhường và kỷ luật nghiệp vụ. Phòng lưu niệm lưu giữ 16 tấm huân - huy chương cao quý, bộ quân phục, chiếc máy ảnh Minox và máy đánh chữ - những kỷ vật gắn liền với huyền thoại tình báo thế kỷ.';
              sec2Html = isJa
                ? '平時はタイム誌等の特派員として西側首脳と交友しつつ、重要軍事作戦計画をフィルムに収め、クチの秘密連絡網（H4ルート）を経由してハノイの最高司令部へ直接送り続けました。'
                : 'Trong suốt những năm tháng tác nghiệp báo chí, ông tiếp cận trực tiếp giới chức chóp bu MACV và CIA. Các tài liệu tối mật được thu nhỏ qua vi phim, gửi qua hộp thư mật và tuyến giao liên H4 của bà Ba Minh về Căn cứ Bến Cát an toàn tuyệt đối.';
              sec3Html = isJa
                ? '米軍の戦略文書や南ベトナム軍の配置情報など、彼のもたらした戦略情報はベトナム民主共和国軍の勝利に決定的貢献を果たしました。'
                : 'Những tin tức chiến lược về kế hoạch Ấp Bắc, Chiến tranh đặc biệt, Chiến tranh cục bộ và Kế hoạch phòng thủ Sài Gòn đã giúp Bộ Chính trị và Quân ủy Trung ương đưa ra những quyết sách mang tính bước ngoặt lịch sử.';
            } else if (options.eventData) {
              const ev = options.eventData;
              const evTitle = isJa ? (ev.title_ja || ev.title) : ev.title;
              sec1Html = isJa
                ? `【${evTitle}】の背景において、ファム・スアン・アンはジャーナリストの身分を最大限に活用し、米軍司令部（MACV）およびサイゴン政権内部の生きた機密情報を収集しました。`
                : `Trong bối cảnh 【${evTitle}】, Phạm Xuân Ẩn đã vận dụng linh hoạt vỏ bọc ký giả quốc tế để tiếp cận các cuộc họp báo, văn kiện quân sự chiến lược của Bộ Tư lệnh Viện trợ Quân sự Mỹ (MACV) và Phủ Tổng thống Việt Nam Cộng hòa.`;
              sec2Html = isJa
                ? '重要機密は専用の超小型カメラで撮影され、未現像フィルムの状態で春巻き（チャーゾー）や筒状菓子の中に隠され、連絡網H4を通じて即座に前線司令部へ搬送されました。'
                : 'Các tài liệu tối mật được chụp bằng máy ảnh Minox, cuộn phim giấu khéo léo trong các gói chả lụa hoặc giỏ thức ăn của bà Ba Minh, chuyển an toàn qua hàng chục trạm kiểm soát gắt gao của cảnh sát dã chiến.';
              sec3Html = isJa
                ? '分析された情報により、解放軍参謀本部は敵の作戦意図を先回りして把握し、的確な反撃作戦を指揮することが可能となりました。'
                : 'Nguồn tin tình báo chuẩn xác giúp Bộ Tổng tư lệnh Quân Giải phóng nắm trước ý đồ tác chiến của đối phương, chủ động đối phó và làm thất bại các chiến thuật quân sự quy mô lớn.';
            } else {
              sec1Html = isJa
                ? 'ファム・スアン・アンは米国のカリフォルニア州オレンジ・コースト・カレッジでジャーナリズムを専攻し、完璧なアメリカ英語とジャーナリズムの作法を体得。この唯一無二の経歴が、CIAや米軍高官からの絶対的信頼を得る礎となりました。'
                : 'Được đào tạo bài bản về báo chí tại Mỹ (Orange Coast College, California), Phạm Xuân Ẩn sở hữu phong thái, tư duy văn hóa Mỹ sắc sảo. Vỏ bọc hoàn hảo này giúp ông trở thành bạn tâm giao của các tướng lĩnh, trùm mật vụ CIA và các nhà báo hàng đầu thế giới.';
              sec2Html = isJa
                ? '連絡経路は極めて厳格に運用され、サイゴン市内のギヴラル・カフェ（Givral）やコンチネンタル・ホテルを拠点に情報収集を行い、愛犬を連れての情報伝達や暗号シグナルを活用しました。'
                : 'Mọi hoạt động đều tuân thủ nguyên tắc ngăn cách tuyệt đối. Cà phê Givral, khách sạn Continental là nơi ông thu thập tin tức. Mạng lưới giao liên H4 đảm bảo đường dây vận chuyển thông suốt suốt hàng chục năm không một lần bị lộ.';
              sec3Html = isJa
                ? '彼が送った数百件の報告書は、一文字も修正されることなく直接ホー・チ・ミン主席やボー・グエン・ザップ将軍の元に届けられ、国家の命運を左右する決断を支えました。'
                : 'Hàng trăm bản báo cáo chiến lược được gửi nguyên vẹn về căn cứ, được Đại tướng Võ Nguyên Giáp và Tổng Tư lệnh đánh giá là nguồn tin vô giá, chuẩn xác bậc nhất của cuộc kháng chiến.';
            }

            let extraBtnHtml = '';
            if (options.pageKey === 'postwar' && typeof window.openDecodeGame === 'function') {
              extraBtnHtml = `
        <div style="margin-top: 8px;">
          <button type="button" class="decode-action-btn" id="pxaOpenDecodeGameBtn">
            ${t.decodeGameBtn}
          </button>
        </div>
      `;
            }

            decodeBodyEl.innerHTML = `
      <div class="decode-card-section">
        <h3><span style="color:#ebcb45;">❖</span> ${t.decodeSec1}</h3>
        <p>${sec1Html}</p>
      </div>
      <div class="decode-card-section">
        <h3><span style="color:#ebcb45;">❖</span> ${t.decodeSec2}</h3>
        <p>${sec2Html}</p>
      </div>
      <div class="decode-card-section">
        <h3><span style="color:#ebcb45;">❖</span> ${t.decodeSec3}</h3>
        <p>${sec3Html}</p>
      </div>
      ${extraBtnHtml}
    `;

            const openGameBtn = decodeBodyEl.querySelector('#pxaOpenDecodeGameBtn');
            if (openGameBtn) {
              openGameBtn.onclick = function () {
                closeDecodeModal();
                if (typeof window.openDecodeGame === 'function') {
                  window.openDecodeGame(0, false);
                }
              };
            }

            decodeModalEl.classList.add('is-open');
            document.body.style.overflow = 'hidden';
          }

          // Đóng hộp thoại Modal "Giải mã tình báo"
          function closeDecodeModal() {
            if (!decodeModalEl) return;
            decodeModalEl.classList.remove('is-open');
            const anyModalOpen = document.querySelector('.modal:not([hidden]), .ref-modal.is-open, dialog[open]');
            if (!anyModalOpen) {
              document.body.style.overflow = '';
            }
          }

          // Cập nhật lại nhãn nút bấm khi người dùng đổi ngôn ngữ
          function updateI18nTexts() {
            currentLang = getLang();
            const t = I18N[currentLang] || I18N.vi;

            document.querySelectorAll('.ref-trigger-btn').forEach(btn => {
              const label = btn.querySelector('.ref-btn-label');
              if (label) label.textContent = t.btnLabel;
              btn.setAttribute('aria-label', t.btnTitle);
              btn.setAttribute('title', t.btnTitle);
            });

            if (modalEl && modalEl.classList.contains('is-open')) {
              if (titleEl) titleEl.textContent = t.modalTitle;
              if (searchInput) searchInput.placeholder = t.searchPlaceholder;
              renderList();
            }
          }

          window.addEventListener('languagechange', updateI18nTexts);

          // Khoảng cách cụm nút (参考文献 + 著作権・免責) với mép trái popup / thẻ nội dung.
          // Nhãn 著作権・免責 rộng ~90px → tâm cách mép 72px thì nhãn còn cách mép ~27px.
          const SIDE_CENTER_OFFSET = 72;
          const SIDE_MIN_CENTER = 56;
          const SIDE_MIN_SPACE = SIDE_MIN_CENTER + SIDE_CENTER_OFFSET;
          // Không đủ chỗ: nhãn 著作権・免責 xuống 2 dòng, cụm nút hẹp như nút 参考文献 cũ
          const SIDE_COMPACT_OFFSET = 54;
          const SIDE_COMPACT_SPACE = 80;

          // Định vị nút Nguồn nằm ngay bên cạnh khung popup cũ, không làm co giãn hay thay đổi kích thước khung popup
          // Vị trí "thật" của popup, bỏ qua transform của hiệu ứng mở (phóng to / trượt).
          // Nếu đo bằng getBoundingClientRect lúc popup đang phóng to, nút sẽ đặt sai rồi nảy về chỗ đúng.
          function layoutRect(el) {
            let left = 0, top = 0, node = el;
            while (node) {
              left += node.offsetLeft - (node !== el ? node.scrollLeft : 0);
              top += node.offsetTop - (node !== el ? node.scrollTop : 0);
              if (getComputedStyle(node).position === 'fixed') break;
              node = node.offsetParent;
              if (node === document.body || node === document.documentElement) {
                left -= window.scrollX;
                top -= window.scrollY;
                break;
              }
            }
            return { left, top, width: el.offsetWidth, height: el.offsetHeight };
          }

          function positionPopupRefBtn(btn, targetEl) {
            if (!btn || !targetEl) return;
            // Đặt vị trí ngay lập tức (không đợi khung hình sau) để nút không hiện sai chỗ rồi nhảy
            (() => {
              const rect = layoutRect(targetEl);
              if (rect.width === 0 || rect.height === 0) return;

              btn.style.position = 'fixed';
              const leftMargin = rect.left;

              if (leftMargin >= SIDE_COMPACT_SPACE) {
                // Có khoảng trống bên trái popup: Đặt nút ở khoảng trống đó.
                // Rộng: chừa chỗ cho nhãn dài "著作権・免責" một dòng. Chật: nhãn đó xuống 2 dòng (compact) cho gọn.
                const roomy = leftMargin >= SIDE_MIN_SPACE;
                btn.dataset.compact = roomy ? '' : '1';
                const centerPos = roomy
                  ? Math.max(SIDE_MIN_CENTER, rect.left - SIDE_CENTER_OFFSET)
                  : Math.max(45, rect.left - SIDE_COMPACT_OFFSET);
                btn.style.left = centerPos + 'px';
                btn.style.transform = 'translateX(-50%)';
                btn.style.top = Math.max(80, Math.min(rect.top + 32, window.innerHeight - 130)) + 'px';
                btn.style.bottom = 'auto';
                btn.style.right = 'auto';
              } else {
                // Màn hình hẹp không đủ khoảng trống bên ngoài popup: Đặt nút góc dưới bên trái (bottom-left)
                // để tuyệt đối không đè lên menu ≡ ページ移動 ở góc trên bên trái và không che nội dung popup
                btn.style.left = '20px';
                btn.style.bottom = '24px';
                btn.style.top = 'auto';
                btn.style.right = 'auto';
                btn.style.transform = 'none';
                btn.dataset.compact = '';
              }
              btn.style.zIndex = '125';
            })();
            // Kéo nút 著作権・免責 theo ngay trong cùng lúc
            if (typeof syncDiscPositionsOnce === 'function') syncDiscPositionsOnce();
          }

          // Tự động căn chỉnh lại vị trí nút bên cạnh popup khi thay đổi kích thước màn hình
          window.addEventListener('resize', () => {
            const sheet = document.getElementById('sheet');
            const modal = document.getElementById('modal');
            const sheetRefBtn = document.getElementById('sheetRefBtn');
            if (modal && !modal.hidden && sheet && sheetRefBtn) {
              positionPopupRefBtn(sheetRefBtn, sheet);
            }

            const storySheet = document.getElementById('storySheet');
            const storyModal = document.getElementById('storyModal');
            const storyRefBtn = document.getElementById('storyRefBtn');
            if (storyModal && !storyModal.hidden && storySheet && storyRefBtn) {
              positionPopupRefBtn(storyRefBtn, storySheet);
            }

            const dlg = document.getElementById('dlg');
            const modalPostwar = document.getElementById('modalPostwar');
            const postwarDlgRefBtn = document.getElementById('postwarDlgRefBtn');
            if (modalPostwar && !modalPostwar.hidden && dlg && postwarDlgRefBtn) {
              positionPopupRefBtn(postwarDlgRefBtn, dlg);
            }
          });

          // ─────────────────────────────────────────────────────────────
          // NÚT & HỘP THOẠI "BẢN QUYỀN & MIỄN TRỪ TRÁCH NHIỆM" (著作権・免責)
          // Tự gắn ngay dưới mọi nút 参考文献 trên trang và bám theo vị trí của nút đó
          // ─────────────────────────────────────────────────────────────
          let discModalEl = null;
          const discPairs = []; // { ref, disc }

          function getDiscText() {
            return DISCLAIMER_I18N[getLang()] || DISCLAIMER_I18N.vi;
          }

          function renderDiscModalContent() {
            if (!discModalEl) return;
            const t = getDiscText();
            discModalEl.querySelector('#pxaDiscTitle').textContent = t.modalTitle;
            discModalEl.querySelector('#pxaDiscBody').innerHTML = t.paragraphs.map(p => `<p>${p}</p>`).join('');
          }

          function initDiscModalDOM() {
            if (discModalEl) return;
            const modal = document.createElement('div');
            modal.className = 'ref-modal disc-modal';
            modal.id = 'pxaDiscModal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'pxaDiscTitle');
            modal.innerHTML = `
      <div class="ref-dialog disc-dialog">
        <div class="ref-dialog-header">
          <div class="ref-dialog-title-wrap disc-title-wrap">
            <span class="disc-title-icon">${BULB_ICON_SVG}</span>
            <h2 class="ref-dialog-title" id="pxaDiscTitle"></h2>
          </div>
          <button type="button" class="ref-close-btn" id="pxaDiscClose" aria-label="Đóng (Esc)" title="Đóng">×</button>
        </div>
        <div class="disc-body" id="pxaDiscBody"></div>
      </div>
    `;
            document.body.appendChild(modal);
            discModalEl = modal;

            modal.querySelector('#pxaDiscClose').addEventListener('click', closeDiscModal);
            modal.addEventListener('click', function (e) {
              if (e.target === modal) closeDiscModal();
            });
            document.addEventListener('keydown', function (e) {
              if (e.key === 'Escape' && discModalEl.classList.contains('is-open')) {
                e.stopImmediatePropagation();
                closeDiscModal();
              }
            }, true);
          }

          function openDiscModal() {
            initDiscModalDOM();
            renderDiscModalContent();
            discModalEl.classList.add('is-open');
            document.body.style.overflow = 'hidden';
          }

          function closeDiscModal() {
            if (!discModalEl) return;
            discModalEl.classList.remove('is-open');
            const anyModalOpen = document.querySelector('.modal:not([hidden]), .ref-modal.is-open, .decode-modal.is-open, dialog[open]');
            if (!anyModalOpen) {
              document.body.style.overflow = '';
            }
          }

          function createDiscButton(refBtn) {
            const t = getDiscText();
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'disc-trigger-btn';
            if (refBtn.classList.contains('popup-side-ref-btn')) btn.classList.add('disc-trigger-btn--popup');
            if (refBtn.id) btn.id = refBtn.id + 'Disc';
            btn.setAttribute('aria-label', t.btnTitle);
            btn.setAttribute('title', t.btnTitle);
            btn.innerHTML = `
      <div class="ref-btn-icon-circle">${BULB_ICON_SVG}</div>
      <span class="ref-btn-label">${t.btnLabel}</span>
    `;
            btn.addEventListener('click', function (e) {
              e.stopPropagation();
              openDiscModal();
            });
            return btn;
          }

          // Gắn nút Bản quyền cho mọi nút 参考文献 chưa có
          function attachDiscButtons() {
            document.querySelectorAll('.ref-trigger-btn').forEach(ref => {
              if (discPairs.some(p => p.ref === ref)) return;
              const disc = createDiscButton(ref);
              // Đặt cùng cha với nút 参考文献 để ẩn/hiện theo popup chứa nó
              ref.insertAdjacentElement('afterend', disc);
              discPairs.push({ ref, disc });
            });
          }

          // Bám vị trí: nằm ngay dưới nút 参考文献; nếu sát đáy màn hình thì đặt sang bên phải
          const DISC_GAP = 14;
          function syncDiscPositions() {
            syncDiscPositionsOnce();
            requestAnimationFrame(syncDiscPositions);
          }

          function syncDiscPositionsOnce() {
            for (const { ref, disc } of discPairs) {
              const r = ref.getBoundingClientRect();
              const refVisible = r.width > 0 && r.height > 0 && getComputedStyle(ref).visibility !== 'hidden';
              if (!refVisible) {
                disc.style.visibility = 'hidden';
                continue;
              }
              disc.style.visibility = '';
              // Nằm cạnh nhau (khi sát đáy màn hình) cũng dùng nhãn 2 dòng cho gọn, không chạm nhãn 参考文献
              const sideBySide = r.bottom + DISC_GAP + disc.offsetHeight > window.innerHeight - 8;
              disc.classList.toggle('is-compact', ref.dataset.compact === '1' || sideBySide);
              disc.style.zIndex = getComputedStyle(ref).zIndex;
              disc.style.opacity = getComputedStyle(ref).opacity;
              const w = disc.offsetWidth;
              const h = disc.offsetHeight;
              let left = r.left + r.width / 2 - w / 2;
              let top = r.bottom + DISC_GAP;
              if (top + h > window.innerHeight - 8) {
                left = r.right + DISC_GAP + 8;
                top = r.top + (r.height - h) / 2;
              }
              // Bù lệch khi cha có transform/backdrop-filter (position: fixed bị neo theo cha thay vì màn hình)
              const cur = disc.getBoundingClientRect();
              const offX = cur.left - (parseFloat(disc.style.left) || 0);
              const offY = cur.top - (parseFloat(disc.style.top) || 0);
              disc.style.left = Math.round(left - offX) + 'px';
              disc.style.top = Math.round(top - offY) + 'px';
            }
          }

          function updateDiscI18n() {
            const t = getDiscText();
            discPairs.forEach(({ disc }) => {
              const label = disc.querySelector('.ref-btn-label');
              if (label) label.textContent = t.btnLabel;
              disc.setAttribute('aria-label', t.btnTitle);
              disc.setAttribute('title', t.btnTitle);
            });
            if (discModalEl && discModalEl.classList.contains('is-open')) renderDiscModalContent();
          }

          window.addEventListener('languagechange', updateDiscI18n);

          function initDisclaimer() {
            attachDiscButtons();
            updateDiscI18n();
            requestAnimationFrame(syncDiscPositions);
          }

          // Xuất API toàn cục
          window.ReferencesManager = {
            openDisclaimer: openDiscModal,
            closeDisclaimer: closeDiscModal,
            open: openRefModal,
            close: closeRefModal,
            openDecode: openDecodeModal,
            closeDecode: closeDecodeModal,
            createTriggerButton: createTriggerButton,
            positionPopupRefBtn: positionPopupRefBtn,
            SIDE_CENTER_OFFSET: SIDE_CENTER_OFFSET,
            SIDE_MIN_CENTER: SIDE_MIN_CENTER,
            BOOK_ICON_SVG: BOOK_ICON_SVG,
            DECODE_ICON_SVG: DECODE_ICON_SVG,
            bindToTimelineModals: bindToTimelineModals,
            setLanguage: function (lang) {
              currentLang = lang;
              updateI18nTexts();
            }
          };

          // Tự khởi chạy sau khi DOM sẵn sàng
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
              initModalDOM();
              bindToTimelineModals();
              updateI18nTexts();
              initDisclaimer();
            });
          } else {
            initModalDOM();
            bindToTimelineModals();
            updateI18nTexts();
            initDisclaimer();
          }

        }) ();
