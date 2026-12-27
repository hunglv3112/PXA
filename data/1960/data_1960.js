/**
 * ==============================================================================
 * DỮ LIỆU MỞ RỘNG — NĂM 1960 (data/1960/data_1960.js)
 * ==============================================================================
 * Quản lý toàn bộ dữ liệu năm 1960 cho cả 2 nửa trên Timeline:
 *   1. top: Nhánh TÌNH BÁO (id: '1960t') — 1 sự kiện (layout 1 cột, có nhiều midImg)
 *   2. bot: Nhánh NHÀ BÁO  (id: '1960b') — 1 sự kiện (layout 1 cột, có midImg)
 * ==============================================================================
 */

window.EXTRA_DATA_1960 = {

    // ==========================================================================
    // 1. NHÁNH TÌNH BÁO — NỬA TRÊN (id: '1960t') — MẢNG CÓ 1 OBJECT (LAYOUT 1 CỘT)
    // ==========================================================================
    top: [
        {
            id: '1960t',
            modalImg: 'assets/images/1960_1963/1960_TB_N_ThamNhaPXA.jpg',
            modalImgAlt: 'Ông Nguyễn Xuân Mạnh (thứ hai từ trái sang) và đồng đội trong một lần đến thăm gia đình Phạm Xuân Ẩn (ngoài cùng bên phải) (Nguồn: Báo Quân đội nhân dân)',
            modalImgAlt_ja: 'ファム・スアン・アン（右端）の家族を訪ねた際のグエン・スアン・マイン（左から2番目）と仲間たち（出典：Quan doi nhan dan紙）',
            caption: 'Ông Nguyễn Xuân Mạnh (thứ hai từ trái sang) và đồng đội trong một lần đến thăm gia đình Phạm Xuân Ẩn (ngoài cùng bên phải) (Nguồn: Báo Quân đội nhân dân)',
            caption_ja: 'ファム・スアン・アン（右端）の家族を訪ねた際のグエン・スアン・マイン（左から2番目）と仲間たち（出典：Quan doi nhan dan紙）',

            title: 'Nối lại liên lạc với tổ chức tình báo cách mạng',
            title_ja: '革命側の諜報組織との連絡の再開',
            date: 'Năm 1960',
            date_ja: '1960年',

            text1: 'Sau khi trở về Việt Nam, Phạm Xuân Ẩn tạm thời chưa hoạt động tình báo mà chờ nối lại liên lạc với tổ chức [27].\n\nThông qua những người quen biết ông, Nguyễn Xuân Mạnh (Mười Nho)<sup class=fn-mark>(12)</sup> biết được ông đã về nước và báo cáo với Võ Văn Kiệt (Sáu Dân)<sup class=fn-mark>(13)</sup> cùng Cao Đăng Chiếm (Sáu Hoàng)<sup class=fn-mark>(14)</sup> [28].',
            text1_ja: 'ベトナムに帰国した後、ファム・スアン・アンは当面は諜報活動を行わず、組織との連絡が再開されるのを待った[27]。\n\nアンの知人たちを通じて、グエン・スアン・マイン（ムオイ・ニョー）<sup class=fn-mark>(12)</sup>は、アンが帰国したことを知り、ヴォー・ヴァン・キエット（サウ・ザン）<sup class=fn-mark>(13)</sup>とカオ・ダン・チェム（サウ・ホアン）<sup class=fn-mark>(14)</sup>に報告した[28]。',

            // ── ẢNH CHÈN SAU ĐOẠN 1 ──
            midImg1: {
                src: 'assets/images/1960_1963/1960_TB_BaNguoiQuanTrong.jpg',
                alt: 'Ông Mười Nho - Nguyễn Xuân Mạnh (ngoài cùng bên trái) - Trưởng ban Địch tình Đặc khu ủy Sài Gòn - Gia Định',
                alt_ja: "ムオイ・ニョー――グエン・スアン・マイン（左端）――サイゴン・ザディン区党委員会諜報班長",
                caption: 'Ông Mười Nho - Nguyễn Xuân Mạnh (ngoài cùng bên trái) - Trưởng ban Địch tình Đặc khu ủy Sài Gòn - Gia Định',
                caption_ja: "ムオイ・ニョー――グエン・スアン・マイン（左端）――サイゴン・ザディン区党委員会諜報班長"
            },

            text2: 'Từng biết Phạm Xuân Ẩn từ năm 1953, Cao Đăng Chiếm xác nhận ông Ẩn là cán bộ tình báo của ta đã được cử đi học tại Mỹ năm 1957.\n\nNgay sau đó, ông giao Nguyễn Xuân Mạnh tổ chức nối lại liên lạc với Phạm Xuân Ẩn.\n\nNguyễn Thị Mỹ Nhung (Tám Thảo), một cán bộ tình báo từng quen biết ông, được phân công làm người liên lạc trực tiếp.',
            text2_ja: '1953年からファム・スアン・アンを知っていたカオ・ダン・チェムは、アンが1957年にアメリカへ留学のため派遣された革命側の諜報幹部であることを確認した。\n\nその直後、グエン・スアン・マインにアンとの連絡の再開を手配するよう任せた。\n\nかつてアンと面識のあった諜報幹部のグエン・ティ・ミー・ニュン（タム・タオ）が、直接の連絡係に任命された。',

            text3: 'Cuối năm 1960, Tám Thảo bí mật đưa Phạm Xuân Ẩn đến căn cứ Phú Hòa Đông, Củ Chi.\n\nTại đây, ông gặp các cán bộ lãnh đạo và ở lại ba ngày để báo cáo về quá trình trước, trong và sau thời gian học tập tại Mỹ, cùng những nhận định về tình hình và biến động nội bộ của chính quyền Sài Gòn (tên gọi khác của chính quyền Việt Nam Cộng hòa).',
            text3_ja: '1960年末、タム・タオはファム・スアン・アンを秘密裏にクチのフーホアドン根拠地へ連れて行った。\n\nアンはここで指導幹部たちと会い、3日間とどまって、アメリカ留学の前、留学中、帰国後の経緯と、サイゴン政権〔ベトナム共和国政権の通称〕の情勢および内部の動揺に関する見解を報告した。',

            // ── ẢNH CHÈN SAU ĐOẠN 3 ──
            midImg3: {
                src: 'assets/images/1960_1963/1960_TB_TamThao.jpg',
                alt: 'Tám Thảo (Nguyễn Thị Mỹ Nhung) - Nữ giao liên cho Phạm Xuân Ẩn trong giai đoạn đầu (Nguồn: Báo Quân đội nhân dân)',
                alt_ja: 'タム・タオ（グエン・ティ・ミー・ニュン）――初期のファム・スアン・アンの女性連絡員（出典：Quan doi nhan dan紙）',
                caption: 'Tám Thảo (Nguyễn Thị Mỹ Nhung) - Nữ giao liên cho Phạm Xuân Ẩn trong giai đoạn đầu (Nguồn: Báo Quân đội nhân dân)',
                caption_ja: 'タム・タオ（グエン・ティ・ミー・ニュン）――初期のファム・スアン・アンの女性連絡員（出典：Quan doi nhan dan紙）'
            },

            text4: 'Qua cuộc làm việc này, cấp trên nhận định Phạm Xuân Ẩn là "điệp viên có tầm cỡ trong tương lai" [28].',
            text4_ja: 'この会合を通じて、上層部はファム・スアン・アンを「将来、大物となる諜報員」と評価した[28]。',

            footnote: '12. Nguyễn Xuân Mạnh (Mười Nho): Cán bộ tình báo hoạt động tại miền Nam từ cuối những năm 1959, phụ trách công tác tình báo chiến lược của Xứ ủy Nam Bộ. Ông trực tiếp phụ trách Cụm Phú Hòa Đông và nối lại liên lạc với Phạm Xuân Ẩn sau khi ông Ẩn trở về Sài Gòn năm 1959 [29], [30].<br>13. Võ Văn Kiệt (Sáu Dân, 1922-2008): Quê Vĩnh Long, tham gia hoạt động cách mạng từ trẻ và từng giữ cương vị Bí thư Khu ủy Sài Gòn - Gia Định thời kháng chiến chống Mỹ. Sau ngày thống nhất đất nước, ông là Chủ tịch Ủy ban Nhân dân Thành phố Hồ Chí Minh đầu tiên, sau đó giữ chức Thủ tướng Chính phủ (1991-1997) [30], [31].<br>14. Cao Đăng Chiếm (Sáu Hoàng): Nguyên Ủy viên Trung ương Đảng và nguyên Thứ trưởng Bộ Công an. Trong hai cuộc kháng chiến chống Pháp và chống Mỹ, ông phụ trách lĩnh vực công an tại miền Nam [30], [32].',
            footnote_ja: '12. グエン・スアン・マイン（ムオイ・ニョー）　1959年末頃から南部で活動していた諜報員で、南部党委員会の戦略情報を担当した。フーホアドン諜報グループを直接指揮し、1959年にファム・スアン・アンがサイゴンに戻った後、アンとの連絡を再開した[29], [30]。<br>13. ヴォー・ヴァン・キエット（サウ・ザン、1922～2008年）　ヴィンロン省出身で、若くして革命運動に参加し、ベトナム戦争中はサイゴン・ザディン地区党委員会書記を務めた。南北統一後は初代ホーチミン市人民委員会主席となり、その後1991年から1997年までベトナム社会主義共和国首相を務めた[30], [31]。<br>14. カオ・ダン・チェム（サウ・ホアン）　 元ベトナム共産党中央委員、元公安省副大臣で。抗仏戦争期から抗米戦争期にかけて南部で公安分野を担当した活動家[30], [32]。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        }
    ],

    // ==========================================================================
    // 2. NHÁNH NHÀ BÁO — NỬA DƯỚI (id: '1960b') — MẢNG CÓ 1 OBJECT (LAYOUT 1 CỘT)
    // ==========================================================================
    bot: [
        {
            id: '1960b',
            modalImg: 'assets/images/1960_1963/1960_NB_Reuters.jpg',
            modalImgAlt: 'Thẻ nhà báo khi ông Ẩn làm phóng viên hãng thông tấn Reuters (Nguồn: Báo Thanh Niên)',
            modalImgAlt_ja: 'アンがロイター通信の記者だったころの記者証（出典：Thanh Nien紙）',
            caption: 'Thẻ nhà báo khi ông Ẩn làm phóng viên hãng thông tấn Reuters (Nguồn: Báo Thanh Niên)',
            caption_ja: 'アンがロイター通信の記者だったころの記者証（出典：Thanh Nien紙）',

            title: 'Bắt đầu làm việc tại hãng thông tấn Reuters',
            title_ja: 'ロイター通信での勤務開始',
            date: 'Năm 1960',
            date_ja: '1960年',

            text1: 'Khi trở về nước, Phạm Xuân Ẩn được Trần Kim Tuyến xếp vào Phủ Tổng thống, sau đó chuyển sang làm việc tại Việt Tấn Xã theo diện biệt phái.\n\nTrong thời gian này, ông giữ mối quan hệ thân thiết với Nguyễn Thái, Tổng Giám đốc Việt Tấn Xã [26].',
            text1_ja: '帰国後、ファム・スアン・アンはチャン・キム・トゥエンによって大統領府に配属され、その後、出向の形でベトナム通信に移って勤務した。\n\nこの間、アンはベトナム通信の社長グエン・タイと親しい関係を保った[26]。',

            text2: 'Do có thỏa thuận trao đổi tin với Việt Tấn Xã, Reuters cần một người phụ trách riêng để lập văn phòng ở Việt Nam, đồng thời lo tin tức cho cả khu vực Đông Dương [28].\n\nNăm 1960, Peter Smark, trưởng đại diện Reuters tại châu Á, nhận ông vào làm phóng viên vì ông vừa nắm vững thông tin, có quan hệ rộng, vừa phân tích sắc bén tình hình chính trị - quân sự Việt Nam cho người phương Tây [18].',
            text2_ja: 'ベトナム通信とニュース交換の取り決めがあったため、ロイター通信は、ベトナムに支局を開設し、インドシナ地域全体のニュースも担当する専任の人物を必要としていた[28]。\n\n1960年、情報に精通し、幅広い人脈を持ち、西側の人々に向けてベトナムの政治・軍事情勢を鋭く分析できたアンを、ロイター通信のアジア代表ピーター・スマルクが記者として採用した[18]。',

            text3: 'Thời gian đầu làm việc tại Reuters, Phạm Xuân Ẩn đồng thời nhận lương từ Phủ Tổng thống, Việt Tấn Xã và Reuters.\n\nĐể tránh những rắc rối có thể phát sinh khi làm việc cho nhiều cơ quan, ông đề nghị Trần Kim Tuyến cho thôi công tác tại Sở Nghiên cứu Chính trị, Văn hóa và Xã hội cùng với Việt Tấn Xã.',
            text3_ja: 'ロイター通信で働き始めた当初、ファム・スアン・アンは大統領府、ベトナム通信、ロイター通信から同時に給与を受け取っていた。\n\n複数の機関で働くことで生じうる面倒を避けるため、アンはチャン・キム・トゥエンに、政治・文化・社会研究局とベトナム通信での勤務をやめさせてほしいと申し出た。',

            // ── ẢNH CHÈN SAU ĐOẠN 3 ──
            midImg3: {
                src: 'assets/images/1960_1963/1960_NB_DongNghiepPhuongTay.jpg',
                alt: 'Phạm Xuân Ẩn (thứ hai từ trái sang) cùng các đồng nghiệp phóng viên phương Tây (Nguồn: Điệp viên hoàn hảo - Trang 95)',
                alt_ja: '西側の同僚記者たちとファム・スアン・アン（左から2番目）（出典：『完璧なスパイ』95ページ）',
                caption: 'Phạm Xuân Ẩn (thứ hai từ trái sang) cùng các đồng nghiệp phóng viên phương Tây (Nguồn: Điệp viên hoàn hảo - Trang 95)',
                caption_ja: '西側の同僚記者たちとファム・スアン・アン（左から2番目）（出典：『完璧なスパイ』95ページ）'
            },

            text4: 'Việc này giúp Phạm Xuân Ẩn không còn gắn trực tiếp với bộ máy chính quyền Sài Gòn mà vẫn duy trì được mối quan hệ tốt đẹp với Trần Kim Tuyến và Nguyễn Thái, đồng thời mở rộng thêm nhiều kênh thông tin [28].',
            text4_ja: 'このことにより、アンはサイゴン政権の機構と直接結びつかずに済み、チャン・キム・トゥエンやグエン・タイとの良好な関係も保ちながら、情報ルートをさらに広げることができた[28]。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        }
    ]
};

// ==============================================================================
// TỰ ĐỘNG HÒA TRỘN DỮ LIỆU NĂM 1960 VÀO window.TIMELINE_DATA
// ==============================================================================
(function mergeExtraData1960() {
    function applyBranch(branchKey, defaultId) {
        if (!window.TIMELINE_DATA || !window.EXTRA_DATA_1960) return;
        const branchData = window.EXTRA_DATA_1960[branchKey];
        if (!branchData) return;

        let targetId = defaultId;

        if (Array.isArray(branchData)) {
            if (branchData.length > 0 && branchData[0].id) {
                targetId = branchData[0].id;
            }
        } else if (typeof branchData === 'object' && branchData.id) {
            targetId = branchData.id;
        }

        const ev = window.TIMELINE_DATA.find(e => e.id === targetId);
        if (!ev) return;

        const savedTitle = ev.title;
        const savedTitleJa = ev.title_ja;
        const savedCardImg = ev.cardImg;
        const savedImg = ev.img;

        if (Array.isArray(branchData)) {
            ev.items = branchData;
            ev.bottomImg = branchData[0].bottomImg || null;
            if (branchData.length === 1) {
                Object.assign(ev, branchData[0]);
                ev.items = branchData;
            } else if (branchData.length > 1) {
                Object.assign(ev, branchData[0]);
                ev.items = branchData;
                ev.imgs = branchData;
            }
        } else {
            Object.assign(ev, branchData);
            if (branchData.imgs) ev.imgs = branchData.imgs;
        }

        if (savedTitle !== undefined) ev.title = savedTitle;
        if (savedTitleJa !== undefined) ev.title_ja = savedTitleJa;
        if (savedCardImg !== undefined) ev.cardImg = savedCardImg;
        if (savedImg !== undefined) ev.img = savedImg;
    }

    function doMerge() {
        applyBranch('top', '1960t');
        applyBranch('bot', '1960b');
    }

    if (window.TIMELINE_DATA) {
        doMerge();
    } else {
        document.addEventListener('DOMContentLoaded', doMerge);
    }
})();
