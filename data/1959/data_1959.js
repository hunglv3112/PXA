/**
 * ==============================================================================
 * DỮ LIỆU MỞ RỘNG — NĂM 1959 (data/1959/data_1959.js)
 * ==============================================================================
 * Quản lý toàn bộ dữ liệu năm 1959 cho cả 2 nửa trên Timeline:
 *   1. top: Nhánh TÌNH BÁO (id: '1959t') — Nửa trên (3 sự kiện -> Modal chia 3)
 *   2. bot: Nhánh NHÀ BÁO  (id: '1959b') — Nửa dưới (1 sự kiện -> Modal 1 cột)
 * ==============================================================================
 */

window.EXTRA_DATA_1959 = {

    // ==========================================================================
    // 1. NHÁNH TÌNH BÁO — NỬA TRÊN (id: '1959t') — MẢNG CÓ 3 OBJECT (CHIA 3)
    // ==========================================================================
    top: [
        {
            id: '1959t',
            modalImg: 'assets/images/1957_1959/1959_Ngoai_HoiNghiTrungUongLanThu15.jpg',
            modalImgAlt: 'Hội nghị Trung ương lần thứ 15 do Hồ Chủ tịch chủ tọa họp tại Thủ đô Hà Nội vào tháng 1-1959 (Nguồn: Bảo tàng Lịch sử Việt Nam)',
            modalImgAlt_ja: 'ホー・チ・ミン主席が議長を務め、1959年1月に首都ハノイで開かれたベトナム労働党中央委員会第15回総会（出典：ベトナム歴史博物館）',
            caption: 'Hội nghị Trung ương lần thứ 15 do Hồ Chủ tịch chủ tọa họp tại Thủ đô Hà Nội vào tháng 1-1959 (Nguồn: Bảo tàng Lịch sử Việt Nam)',
            caption_ja: 'ホー・チ・ミン主席が議長を務め、1959年1月に首都ハノイで開かれたベトナム労働党中央委員会第15回総会（出典：ベトナム歴史博物館）',

            title: 'Phạm Xuân Ẩn tốt nghiệp OCC và quyết định trở về nước',
            title_ja: 'ファム・スアン・アンのOCC卒業と帰国の決断',
            date: 'Năm 1959',
            date_ja: '1959年',

            text1: 'Mùa xuân năm 1959, Phạm Xuân Ẩn tốt nghiệp OCC với bằng Cao đẳng Báo chí [18, p. 175].',
            text1_ja: '「1959年春、ファム・スアン・アンはジャーナリズムの準学士号を取得して、OCCを卒業した。」[18,p.175]',

            text2: 'Đến tháng 9 cùng năm, khi đang thực tập tại trụ sở Liên Hợp Quốc ở New York, ông nhận được tin Hội nghị lần thứ 15 Ban Chấp hành Trung ương Đảng Lao động Việt Nam<sup class=fn-mark>(11)</sup> tại Hà Nội thông qua Nghị quyết 15, đánh dấu cuộc chiến tranh du kích ở miền Nam bắt đầu.\n\nÔng quyết định trở về nước để tiếp tục nhiệm vụ, dù biết Mười Hương đã bị bắt từ năm 1958. Ông tin chắc Mười Hương sẽ không tiết lộ thân phận của mình dù bị tra tấn [19].',
            text2_ja: '同年9月、ニューヨークの国際連合（The United Nations）本部で研修中だったアンは、ハノイで開かれたベトナム労働党中央委員会第15回総会<sup class=fn-mark>(11)</sup>で第15号決議が採択され、南部におけるゲリラ戦の幕開けとなったという知らせを受けた。\n\n1958年にムオイ・フオンが逮捕されたことを知りながらも、アンは任務を続けるために帰国することを決断した。\n\nムオイ・フオンが拷問を受けても自分の正体を明かすことはないと、固く信じていたのである[19]。',

            text3: 'Trước khi rời Mỹ, ông từ chối lời mời làm giảng viên ngôn ngữ tại Trường Ngôn ngữ Quân sự Monterey (khi đó có tên là Army Language School, hiện nay đổi tên là Defense Language Institute Foreign Language Center - DLIFLC) với mức lương 350 USD/tháng, đồng thời bỏ qua cơ hội học tiếp ngành báo chí để hoàn thành nốt bằng cử nhân của mình tại Đại học UC Berkeley và cơ hội xây dựng cuộc sống ổn định tại Mỹ [18].',
            text3_ja: 'アメリカを離れる前、アンはモントレーの陸軍語学学校（Army Language School。現在のアメリカ国防総省語学学校外国語センター〔Defense Language Institute Foreign Language Center、DLIFLC〕）から、月給350ドルで語学教官として働かないかという誘いを断り、同時に、カリフォルニア大学バークレー校でジャーナリズムの勉強を続けて学士号を取得する機会や、アメリカで安定した生活を築く機会も手放した[18]。',

            footnote: '11. Hội nghị lần thứ 15 Ban Chấp hành Trung ương Đảng Lao động Việt Nam: hội nghị của Đảng Lao động Việt Nam (tiền thân của Đảng Cộng sản Việt Nam), họp tại Hà Nội tháng 1/1959 do Chủ tịch Hồ Chí Minh chủ tọa, quyết định kết hợp đấu tranh chính trị với đấu tranh vũ trang để lật đổ chính quyền Ngô Đình Diệm [25].',
            footnote_ja: '11. ベトナム労働党中央委員会第15回総会は、ベトナム労働党（ベトナム共産党の前身）が1959年1月にハノイで開き、ホー・チ・ミン主席が議長を務めた会議で、政治闘争と武装闘争を結合させてゴー・ディン・ジェム政権を打倒する方針を決定した[25]。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        },
        {
            id: '1959t',
            modalImg: 'assets/images/1957_1959/1959_PhiTruongSanBayTanSanNhatTruoc1975.jpg',
            modalImgAlt: 'Phi trường Tân Sơn Nhất trước 1975 (Nguồn: Báo Tuổi Trẻ)',
            modalImgAlt_ja: '1975年以前のタンソンニャット空港（出典：Tuoi Tre紙）',
            caption: 'Phi trường Tân Sơn Nhất trước 1975 (Nguồn: Báo Tuổi Trẻ)',
            caption_ja: '1975年以前のタンソンニャット空港（出典：Tuoi Tre紙）',

            title: 'Trở về Sài Gòn và nỗi lo sợ thân phận bị bại lộ',
            title_ja: 'サイゴンへの帰還と、正体を見破られることへの恐れ',
            date: 'Tháng 10/1959',
            date_ja: '1959年10月',

            text1: 'Ngày 10/10/1959, Phạm Xuân Ẩn đáp xuống sân bay Tân Sơn Nhất, nỗi sợ lớn nhất của ông là vừa ra khỏi máy bay đã bị bắt đưa đi và rồi vĩnh viễn biến mất. Phạm Xuân Ẩn sắp xếp để cả gia đình ra đón tại sân bay, bởi ông tính toán rằng trong trường hợp mình bị bắt, nếu có nhân chứng thì tốt hơn [19], [26].',
            text1_ja: '1959年10月10日にタンソンニャット空港に降り立ったファム・スアン・アンが最も恐れていたのは、飛行機を降りた途端に連行され、そのまま永遠に姿を消してしまうことだった。\n\nファム・スアン・アンは家族全員に空港まで迎えに来てもらうよう手配したが、それは、万一自分が逮捕された場合には目撃者がいたほうがよいと考えたからだった[19], [26]。',

            text2: 'Tuy may mắn không bị bắt nhưng ông đã quyết định ở trong nhà suốt một tháng. Trong thời gian này, ông dành phần lớn thời gian trong ngày đứng bên cửa sổ quan sát ngoài đường, theo dõi xem có ai giám sát căn nhà của ông hay không [19].',
            text2_ja: '幸いにも逮捕されることはなかったが、アンは1か月の間、家にこもることにした。\n\nこの間、一日の大半を窓辺に立って外の通りを観察して過ごし、誰かが自宅を見張っていないかどうかをうかがっていた[19] 。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        },
        {
            id: '1959t',
            modalImg: 'assets/images/1957_1959/1959_PXAVietTanXA.jpg',
            modalImgAlt: 'Phạm Xuân Ẩn (thứ ba từ bên trái sang) trong một bữa tối công vụ tại Việt Tấn Xã (Nguồn: VTC)',
            modalImgAlt_ja: 'ベトナム通信（Vietnam Press）の公式の夕食会に出席するファム・スアン・アン（左から3番目）（出典：VTC）',
            caption: 'Phạm Xuân Ẩn (thứ ba từ bên trái sang) trong một bữa tối công vụ tại Việt Tấn Xã (Nguồn: VTC)',
            caption_ja: 'ベトナム通信（Vietnam Press）の公式の夕食会に出席するファム・スアン・アン（左から3番目）（出典：VTC）',

            title: 'Bước đầu thâm nhập vào bộ máy chính quyền Việt Nam Cộng hòa',
            title_ja: 'ベトナム共和国政権の機構への潜入の第一歩',
            date: 'Cuối năm 1959',
            date_ja: '1959年末',

            text1: 'Sau một tháng quan sát, Phạm Xuân Ẩn chủ động xin việc với Trần Kim Tuyến, Giám đốc Sở Nghiên cứu Chính trị, Văn hóa và Xã hội thuộc Phủ Tổng thống. Đây là cơ quan tình báo chiến lược của chính quyền Ngô Đình Diệm, có nhiệm vụ điều tra, thu thập tin tình báo chiến lược, chỉ huy các nhóm tình báo, mật vụ, và bảo vệ an ninh nội bộ.',
            text1_ja: '1か月にわたる観察の後、ファム・スアン・アンは自ら、大統領府の政治・文化・社会研究局の局長であるチャン・キム・トゥエンに職を求めた。同局はゴー・ディン・ジェム政権の戦略情報機関であり、調査や戦略情報の収集、諜報・秘密警察の各グループの指揮、そして内部の保安を任務としていた。',

            midImg: {
                src: 'assets/images/1957_1959/1959_TranKimTuyen.jpg',
                alt: 'Trần Kim Tuyến - Giám đốc Sở Nghiên cứu Chính trị và Xã hội Phủ Tổng thống của Việt Nam Cộng hòa (Nguồn: Tạp chí Văn hóa và Phát triển)',
                alt_ja: 'チャン・キム・トゥエン――ベトナム共和国大統領府の政治・文化・社会研究局の局長（出典：Van hoa va Phat trien誌）',
                caption: 'Trần Kim Tuyến - Giám đốc Sở Nghiên cứu Chính trị và Xã hội Phủ Tổng thống của Việt Nam Cộng hòa (Nguồn: Tạp chí Văn hóa và Phát triển)',
                caption_ja: 'チャン・キム・トゥエン――ベトナム共和国大統領府の政治・文化・社会研究局の局長（出典：Van hoa va Phat trien誌）'
            },

            text2: 'Tuyến đánh giá cao một người được đào tạo báo chí tại Mỹ nên nhận Ẩn vào Văn phòng Tổng thống. Sau đó, để phù hợp với ngành báo chí của Ẩn, Tuyến cử Ẩn sang Việt Tấn Xã, cơ quan thông tấn chính thức của chính quyền Ngô Đình Diệm [19].',
            text2_ja: 'トゥエンは、アメリカでジャーナリズムの教育を受けた人物を高く評価し、アンを大統領府に採用した。\n\nその後、トゥエンは、アンが専門とするジャーナリズムの分野に合わせて、アンをゴー・ディン・ジェム政権の公式通信社であるベトナム通信（Vietnam Press）に出向させた[19]。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        }
    ],

    // ==========================================================================
    // 2. NHÁNH NHÀ BÁO — NỬA DƯỚI (id: '1959b') — MẢNG CÓ 1 OBJECT (LAYOUT 1 CỘT)
    // ==========================================================================
    bot: [
        {
            id: '1959b',
            modalImg: 'assets/images/1957_1959/1959_TheThucTapLHQ.jpg',
            modalImgAlt: 'Thẻ thực tập của Phạm Xuân Ẩn tại Liên Hợp Quốc (Nguồn: Điệp viên hoàn hảo - Trang 153)',
            modalImgAlt_ja: 'ファム・スアン・アンの国際連合での研修証（出典：『完璧なスパイ』153ページ）',
            caption: 'Thẻ thực tập của Phạm Xuân Ẩn tại Liên Hợp Quốc (Nguồn: Điệp viên hoàn hảo - Trang 153)',
            caption_ja: 'ファム・スアン・アンの国際連合での研修証（出典：『完璧なスパイ』153ページ）',

            title: 'Thực tập tại trụ sở Liên Hợp Quốc',
            title_ja: '国際連合本部での研修',
            date: 'Năm 1959',
            date_ja: '1959年',

            text1: 'Được Quỹ Á Châu thu xếp, Phạm Xuân Ẩn tham gia khóa thực tập tại trụ sở Liên Hợp Quốc ở New York. Trong thời gian này, ông được cấp Thẻ báo chí tạm thời của Liên Hợp Quốc với sự bảo trợ của báo Sacramento Bee [19].',
            text1_ja: 'アジア財団（The Asia Foundation）の手配により、ファム・スアン・アンはニューヨークの国際連合本部での研修に参加した。この間、『サクラメント・ビー（The Sacramento Bee）』紙の後援のもと、国際連合の臨時記者証を交付された[19]。',

            note: '',
            note_ja: '',
            src: '',
            src_ja: ''
        }
    ]
};

// ==============================================================================
// TỰ ĐỘNG HÒA TRỘN DỮ LIỆU NĂM 1959 VÀO window.TIMELINE_DATA
// Quy tắc: timeline-data.js quyết định ảnh đại diện ngoài thẻ (cardImg / img)
// data_1959.js chỉ mở rộng nội dung chi tiết cho popup modal
// ==============================================================================
(function mergeExtraData1959() {
    function applyBranch(branchKey, defaultId) {
        if (!window.TIMELINE_DATA || !window.EXTRA_DATA_1959) return;
        const branchData = window.EXTRA_DATA_1959[branchKey];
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

        // Lưu giữ thông tin đại diện ngoài ô thẻ Timeline từ timeline-data.js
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

        // Luôn bảo toàn tên đại diện (title) và ảnh ngoài từ timeline-data.js
        if (savedTitle !== undefined) ev.title = savedTitle;
        if (savedTitleJa !== undefined) ev.title_ja = savedTitleJa;
        if (savedCardImg !== undefined) ev.cardImg = savedCardImg;
        if (savedImg !== undefined) ev.img = savedImg;
    }

    function doMerge() {
        applyBranch('top', '1959t');
        applyBranch('bot', '1959b');
    }

    if (window.TIMELINE_DATA) {
        doMerge();
    } else {
        document.addEventListener('DOMContentLoaded', doMerge);
    }
})();
