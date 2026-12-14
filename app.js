// Lingkar Forum 2026 — seven-language interface
// Translation dictionaries are embedded so language switching also works
// when opened locally; no fetch request to the locales folder is required.
const LOCALES = {"ar":{"skipLink":"انتقل إلى المحتوى الرئيسي","brandName":"منتدى لينغكار 2026","navInfo":"معلومات الفعالية","navSpeakers":"المتحدثون","navRegister":"التسجيل","navContact":"اتصل بنا","langLabel":"اللغة:","heroBadge":"المنتدى الدولي للتكنولوجيا والتصميم الشامل","heroTitle":"بناء مستقبل رقمي شامل يتمحور حول الإنسان","heroSubtitle":"اكتشف أفكارًا جديدة حول الذكاء الاصطناعي وإمكانية الوصول والابتكار الرقمي للجميع.","heroCta":"سجّل الآن","metaDateLabel":"تاريخ الفعالية","metaLocationLabel":"مكان الفعالية","metaLocationValue":"القاعة الرئيسية وبث عبر الإنترنت (هجين)","metaFeeLabel":"رسوم التسجيل","speakersHeading":"المتحدثون الرئيسيون","speakersSubheading":"أكاديميون وخبراء من الصناعة يشاركون أحدث المعارف والرؤى.","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"خبيرة التفاعل بين الإنسان والحاسوب","sp1Topic":"الموضوع: معيار WCAG 2.1 وتصميم الواجهات الشامل","sp1Alt":"صورة الملف الشخصي للدكتورة Ratna Sari، خبيرة التفاعل بين الإنسان والحاسوب","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"باحث رئيسي في الذكاء الاصطناعي","sp2Topic":"الموضوع: استخدام الذكاء الاصطناعي التوليدي لتحويل الخدمات العامة","sp2Alt":"صورة الملف الشخصي للباحث Ir. Andi Nugroho","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"مهندس برمجيات وخبير في إتاحة الويب","sp3Topic":"الموضوع: تطوير الويب للأجهزة المحمولة أولاً والتدويل","sp3Alt":"صورة الملف الشخصي للمهندس Budi Wirawan","regHeading":"استمارة تسجيل المشاركين","regSubheading":"يرجى إدخال بياناتك بشكل صحيح. جميع الحقول إلزامية.","labelFullName":"الاسم الكامل","hintFullName":"أدخل الاسم الكامل مع اللقب الأكاديمي إن وجد.","labelEmail":"عنوان البريد الإلكتروني","hintEmail":"مثال: name@example.com","labelPhone":"رقم الهاتف المحمول (واتساب)","hintPhone":"استخدم الأرقام، مثال: 081234567890","labelInstitution":"المؤسسة / الجامعة","labelSession":"اختر جلسة الندوة","optSelectSession":"-- اختر الجلسة التي ستحضرها --","optSession1":"الجلسة الصباحية: الكلمة الرئيسية ونقاش الذكاء الاصطناعي الشامل (08:30–12:00 WITA)","optSession2":"الجلسة المسائية: ورشة إتاحة الويب WCAG 2.1 (13:00–16:00 WITA)","optSession3":"الجلسة الكاملة: جميع فعاليات البرنامج (08:30–16:00 WITA)","btnSubmit":"إرسال التسجيل","errRequired":"هذا الحقل مطلوب.","errEmail":"يرجى إدخال عنوان بريد إلكتروني صحيح.","errPhone":"يجب أن يتكون رقم الهاتف من 10 إلى 14 رقمًا.","errSelect":"يرجى اختيار إحدى جلسات الندوة.","errSummaryPrefix":"توجد أخطاء في النموذج. يرجى مراجعة الحقول المحددة.","successMsg":"تم إرسال التسجيل بنجاح. تم تسجيل اسم المشارك:","footerTitle":"اللجنة المنظمة لمنتدى Lingkar 2026","footerAddress":"مبنى هندسة المعلومات، الطابق الثاني، Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"البريد الإلكتروني: committee@lingkarforum.example","footerPhone":"الهاتف / واتساب: +62 511 3304567","footerCopy":"© 2026 منتدى Lingkar. جميع الحقوق محفوظة."},"zh":{"skipLink":"跳转到主要内容","brandName":"Lingkar 国际论坛 2026","navInfo":"活动信息","navSpeakers":"演讲嘉宾","navRegister":"报名","navContact":"联系方式","langLabel":"语言：","heroBadge":"科技与包容性设计国际论坛","heroTitle":"共建包容、以人为本的数字未来","heroSubtitle":"探索人工智能、无障碍设计以及面向所有人的数字创新理念。","heroCta":"立即报名","metaDateLabel":"活动日期","metaLocationLabel":"活动地点","metaLocationValue":"主礼堂及线上直播（混合形式）","metaFeeLabel":"报名费用","speakersHeading":"主讲嘉宾","speakersSubheading":"来自学术界和产业界的专家将分享前沿见解。","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"人机交互专家","sp1Topic":"主题：WCAG 2.1 与包容性界面设计","sp1Alt":"人机交互专家 Dr. Ratna Sari 的头像","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"人工智能首席研究员","sp2Topic":"主题：生成式人工智能推动公共服务转型","sp2Alt":"人工智能研究员 Ir. Andi Nugroho 的头像","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"软件架构师及网页无障碍专家","sp3Topic":"主题：移动优先网页与国际化","sp3Alt":"软件架构师 Budi Wirawan 的头像","regHeading":"参会报名表","regSubheading":"请准确填写个人信息。所有字段均为必填项。","labelFullName":"姓名","hintFullName":"如有学位或职称，请一并填写。","labelEmail":"电子邮箱","hintEmail":"例如：name@example.com","labelPhone":"手机号码（WhatsApp）","hintPhone":"请输入数字，例如：081234567890","labelInstitution":"所属机构／大学","labelSession":"选择参会场次","optSelectSession":"-- 请选择参加的场次 --","optSession1":"上午场：主题演讲与包容性人工智能论坛（08:30–12:00 WITA）","optSession2":"下午场：WCAG 2.1 网页无障碍工作坊（13:00–16:00 WITA）","optSession3":"全天场：完整活动安排（08:30–16:00 WITA）","btnSubmit":"提交报名","errRequired":"此字段为必填项。","errEmail":"请输入有效的电子邮箱地址。","errPhone":"手机号码必须为10至14位数字。","errSelect":"请选择一个研讨会场次。","errSummaryPrefix":"表单中存在错误，请检查标记的字段。","successMsg":"报名提交成功！登记姓名：","footerTitle":"Lingkar Forum 2026 组委会","footerAddress":"信息工程楼2层，Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"邮箱：committee@lingkarforum.example","footerPhone":"电话 / WhatsApp：+62 511 3304567","footerCopy":"© 2026 Lingkar Forum。保留所有权利。"},"en":{"skipLink":"Skip to main content","brandName":"LINGKAR FORUM 2026","navInfo":"Information","navSpeakers":"Speakers","navRegister":"Registration","navContact":"Contact","langLabel":"Language:","heroBadge":"INTERNATIONAL FORUM ON TECHNOLOGY & INCLUSIVE DESIGN","heroTitle":"Building an Inclusive, Human-Centered Digital Future","heroSubtitle":"Discover new ideas in artificial intelligence, accessibility, and digital innovation for everyone.","heroCta":"Register Now","metaDateLabel":"Event Date","metaLocationLabel":"Venue","metaLocationValue":"Main Auditorium and online broadcast (hybrid)","metaFeeLabel":"Registration Fee","speakersHeading":"Keynote Speakers","speakersSubheading":"Academics and industry practitioners sharing the latest insights.","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"Human-Computer Interaction Specialist","sp1Topic":"Topic: WCAG 2.1 and Inclusive Interface Design","sp1Alt":"Profile photo of Dr. Ratna Sari, M.Kom., Human-Computer Interaction Specialist","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"Principal Artificial Intelligence Researcher","sp2Topic":"Topic: Generative AI for Public Service Transformation","sp2Alt":"Profile photo of Ir. Andi Nugroho, Ph.D., Principal AI Researcher","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"Software & Web Accessibility Architect","sp3Topic":"Topic: Mobile-First Web and Internationalization","sp3Alt":"Profile photo of Budi Wirawan, S.T., M.T., Software Architect","regHeading":"Participant Registration Form","regSubheading":"Please complete your personal details accurately. All fields are required.","labelFullName":"Full Name","hintFullName":"Enter your full name including academic titles if applicable.","labelEmail":"Email Address","hintEmail":"Example: name@domain.ac.id","labelPhone":"Mobile Number (WhatsApp)","hintPhone":"Use numeric format, example: 081234567890","labelInstitution":"Institution / University","labelSession":"Seminar Session Choice","optSelectSession":"-- Select a seminar session --","optSession1":"Morning Session: Keynote & Inclusive AI Panel (08:30 - 12:00 WITA)","optSession2":"Afternoon Session: WCAG 2.1 Web Accessibility Workshop (13:00 - 16:00 WITA)","optSession3":"Full Day Session: Complete Seminar Program (08:30 - 16:00 WITA)","btnSubmit":"Submit Registration","errRequired":"This field is required.","errEmail":"Please enter a valid email address.","errPhone":"Mobile number must contain 10 to 14 digits.","errSelect":"Please choose one of the seminar sessions.","errSummaryPrefix":"There are errors in the form. Please review the highlighted fields.","successMsg":"Registration submitted successfully! Registration receipt recorded for","footerTitle":"Lingkar Forum 2026 Organizing Committee","footerAddress":"Informatics Engineering Building 2nd Floor, Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"Email: committee@lingkarforum.example","footerPhone":"Phone / WhatsApp: +62 511 3304567","footerCopy":"© 2026 Lingkar Forum. All rights reserved."},"ja":{"skipLink":"メインコンテンツへスキップ","brandName":"リンカル・フォーラム 2026","navInfo":"開催情報","navSpeakers":"登壇者","navRegister":"参加登録","navContact":"お問い合わせ","langLabel":"言語:","heroBadge":"テクノロジーとインクルーシブデザイン国際フォーラム","heroTitle":"誰もが参加できる、人間中心のデジタルの未来を築く","heroSubtitle":"人工知能、アクセシビリティ、すべての人のためのデジタルイノベーションについて新しいアイデアを見つけましょう。","heroCta":"今すぐ登録","metaDateLabel":"開催日","metaLocationLabel":"開催場所","metaLocationValue":"メイン講堂およびオンライン配信（ハイブリッド）","metaFeeLabel":"参加費","speakersHeading":"主な登壇者","speakersSubheading":"最新の知見を共有する研究者と業界の専門家をご紹介します。","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"ヒューマンコンピュータインタラクション専門家","sp1Topic":"テーマ：WCAG 2.1とインクルーシブなインターフェース設計","sp1Alt":"HCI専門家 Dr. Ratna Sari のプロフィール画像","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"人工知能主任研究員","sp2Topic":"テーマ：公共サービス変革における生成AIの活用","sp2Alt":"AI主任研究員 Ir. Andi Nugroho のプロフィール画像","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"ソフトウェアアーキテクト・ウェブアクセシビリティ専門家","sp3Topic":"テーマ：モバイルファーストWebと国際化","sp3Alt":"ソフトウェアアーキテクト Budi Wirawan のプロフィール画像","regHeading":"参加登録フォーム","regSubheading":"正確に情報を入力してください。すべての項目が必須です。","labelFullName":"氏名","hintFullName":"該当する場合は学位・肩書も入力してください。","labelEmail":"メールアドレス","hintEmail":"例：name@example.com","labelPhone":"携帯電話番号（WhatsApp）","hintPhone":"数字で入力してください。例：081234567890","labelInstitution":"所属機関／大学","labelSession":"参加セッション","optSelectSession":"-- 参加するセッションを選択 --","optSession1":"午前：基調講演・インクルーシブAIパネル（08:30–12:00 WITA）","optSession2":"午後：WCAG 2.1ウェブアクセシビリティワークショップ（13:00–16:00 WITA）","optSession3":"全日：全プログラム（08:30–16:00 WITA）","btnSubmit":"登録を送信","errRequired":"この項目は必須です。","errEmail":"有効なメールアドレスを入力してください。","errPhone":"携帯電話番号は10～14桁で入力してください。","errSelect":"参加するセッションを選択してください。","errSummaryPrefix":"フォームに入力エラーがあります。該当項目を確認してください。","successMsg":"登録が完了しました。登録者：","footerTitle":"Lingkar Forum 2026 実行委員会","footerAddress":"情報工学棟2階、Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"メール：committee@lingkarforum.example","footerPhone":"電話 / WhatsApp：+62 511 3304567","footerCopy":"© 2026 Lingkar Forum. 無断転載を禁じます。"},"ru":{"skipLink":"Перейти к основному содержимому","brandName":"Форум Lingkar 2026","navInfo":"О форуме","navSpeakers":"Спикеры","navRegister":"Регистрация","navContact":"Контакты","langLabel":"Язык:","heroBadge":"МЕЖДУНАРОДНЫЙ ФОРУМ ПО ТЕХНОЛОГИЯМ И ИНКЛЮЗИВНОМУ ДИЗАЙНУ","heroTitle":"Создаём инклюзивное цифровое будущее, ориентированное на человека","heroSubtitle":"Откройте новые идеи в области искусственного интеллекта, доступности и цифровых инноваций для всех.","heroCta":"Зарегистрироваться","metaDateLabel":"Дата мероприятия","metaLocationLabel":"Место проведения","metaLocationValue":"Главная аудитория и онлайн-трансляция (гибридный формат)","metaFeeLabel":"Стоимость регистрации","speakersHeading":"Основные спикеры","speakersSubheading":"Учёные и отраслевые эксперты поделятся актуальными знаниями и опытом.","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"Специалист по взаимодействию человека и компьютера","sp1Topic":"Тема: WCAG 2.1 и инклюзивный дизайн интерфейсов","sp1Alt":"Портрет Dr. Ratna Sari, специалиста по взаимодействию человека и компьютера","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"Ведущий исследователь искусственного интеллекта","sp2Topic":"Тема: Генеративный ИИ для преобразования государственных услуг","sp2Alt":"Портрет Ir. Andi Nugroho, исследователя искусственного интеллекта","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"Архитектор программного обеспечения и эксперт по доступности веба","sp3Topic":"Тема: Mobile-first веб-разработка и интернационализация","sp3Alt":"Портрет Budi Wirawan, архитектора программного обеспечения","regHeading":"Форма регистрации участников","regSubheading":"Пожалуйста, заполните данные правильно. Все поля обязательны.","labelFullName":"Полное имя","hintFullName":"Укажите полное имя и учёную степень, если есть.","labelEmail":"Адрес электронной почты","hintEmail":"Например: name@example.com","labelPhone":"Номер мобильного телефона (WhatsApp)","hintPhone":"Введите цифры, например: 081234567890","labelInstitution":"Организация / университет","labelSession":"Выберите сессию семинара","optSelectSession":"-- Выберите сессию --","optSession1":"Утренняя сессия: доклад и панель об инклюзивном ИИ (08:30–12:00 WITA)","optSession2":"Дневная сессия: мастер-класс по доступности веба WCAG 2.1 (13:00–16:00 WITA)","optSession3":"Полный день: вся программа мероприятия (08:30–16:00 WITA)","btnSubmit":"Отправить регистрацию","errRequired":"Это поле обязательно.","errEmail":"Введите корректный адрес электронной почты.","errPhone":"Номер телефона должен содержать от 10 до 14 цифр.","errSelect":"Пожалуйста, выберите одну из сессий.","errSummaryPrefix":"В форме есть ошибки. Проверьте выделенные поля.","successMsg":"Регистрация успешно отправлена. Зарегистрирован участник:","footerTitle":"Оргкомитет форума Lingkar 2026","footerAddress":"Корпус информационных технологий, 2-й этаж, Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"Эл. почта: committee@lingkarforum.example","footerPhone":"Телефон / WhatsApp: +62 511 3304567","footerCopy":"© 2026 Форум Lingkar. Все права защищены."},"id":{"skipLink":"Lewati ke konten utama","brandName":"LINGKAR FORUM 2026","navInfo":"Informasi","navSpeakers":"Pembicara","navRegister":"Pendaftaran","navContact":"Kontak","langLabel":"Bahasa:","heroBadge":"FORUM INTERNASIONAL TEKNOLOGI & DESAIN INKLUSIF","heroTitle":"Membangun Masa Depan Digital yang Inklusif dan Berpusat pada Manusia","heroSubtitle":"Temukan gagasan baru tentang kecerdasan artifisial, aksesibilitas, dan inovasi digital untuk semua.","heroCta":"Daftar Sekarang","metaDateLabel":"Tanggal Pelaksanaan","metaLocationLabel":"Lokasi Acara","metaLocationValue":"Auditorium Utama dan siaran daring (hybrid)","metaFeeLabel":"Biaya Pendaftaran","speakersHeading":"Pembicara Utama","speakersSubheading":"Para akademisi dan praktisi industri yang berbagi wawasan terkini.","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"Pakar Interaksi Manusia & Komputer","sp1Topic":"Topik: WCAG 2.1 dan Desain Antarmuka Inklusif","sp1Alt":"Foto profil Dr. Ratna Sari, M.Kom., Pakar Interaksi Manusia dan Komputer","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"Peneliti Utama Kecerdasan Artifisial","sp2Topic":"Topik: AI Generatif untuk Transformasi Layanan Publik","sp2Alt":"Foto profil Ir. Andi Nugroho, Ph.D., Peneliti Utama Kecerdasan Artifisial","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"Arsitek Perangkat Lunak & Aksesibilitas Web","sp3Topic":"Topik: Web Mobile-First dan Internasionalisasi","sp3Alt":"Foto profil Budi Wirawan, S.T., M.T., Arsitek Perangkat Lunak","regHeading":"Formulir Pendaftaran Peserta","regSubheading":"Lengkapi data diri Anda dengan benar. Semua kolom wajib diisi.","labelFullName":"Nama Lengkap","hintFullName":"Masukkan nama lengkap beserta gelar jika ada.","labelEmail":"Alamat Email","hintEmail":"Contoh: nama@domain.ac.id","labelPhone":"Nomor Ponsel (WhatsApp)","hintPhone":"Gunakan format angka, contoh: 081234567890","labelInstitution":"Asal Instansi / Universitas","labelSession":"Pilihan Sesi Seminar","optSelectSession":"-- Pilih sesi yang diikuti --","optSession1":"Sesi Pagi: Keynote & Panel AI Inklusif (08.30 - 12.00 WITA)","optSession2":"Sesi Siang: Workshop Aksesibilitas Web WCAG 2.1 (13.00 - 16.00 WITA)","optSession3":"Sesi Lengkap: Seluruh Rangkaian Acara (08.30 - 16.00 WITA)","btnSubmit":"Kirim Pendaftaran","errRequired":"Kolom ini wajib diisi.","errEmail":"Format alamat email tidak valid.","errPhone":"Nomor ponsel harus terdiri dari 10 hingga 14 digit angka.","errSelect":"Silakan pilih salah satu sesi seminar.","errSummaryPrefix":"Terdapat kesalahan pengisian pada formulir. Silakan periksa kolom yang ditandai.","successMsg":"Pendaftaran berhasil dikirim! Bukti registrasi telah dicatat untuk","footerTitle":"Panitia Lingkar Forum 2026","footerAddress":"Gedung Teknik Informatika Lt. 2, Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"Email: panitia@lingkarforum.example","footerPhone":"Telepon / WhatsApp: +62 511 3304567","footerCopy":"© 2026 Lingkar Forum. Hak cipta dilindungi."},"ko":{"skipLink":"주요 콘텐츠로 건너뛰기","brandName":"링카 포럼 2026","navInfo":"행사 안내","navSpeakers":"연사","navRegister":"등록","navContact":"연락처","langLabel":"언어:","heroBadge":"기술 및 포용적 디자인 국제 포럼","heroTitle":"포용적이고 인간 중심적인 디지털 미래 만들기","heroSubtitle":"모두를 위한 인공지능, 접근성 및 디지털 혁신에 관한 새로운 아이디어를 만나보세요.","heroCta":"지금 등록하기","metaDateLabel":"행사 날짜","metaLocationLabel":"행사 장소","metaLocationValue":"메인 강당 및 온라인 중계(하이브리드)","metaFeeLabel":"등록비","speakersHeading":"주요 연사","speakersSubheading":"최신 통찰을 나누는 학계 및 산업계 전문가를 만나보세요.","sp1Name":"Dr. Ratna Sari, M.Kom.","sp1Role":"인간-컴퓨터 상호작용 전문가","sp1Topic":"주제: WCAG 2.1 및 포용적 인터페이스 디자인","sp1Alt":"인간-컴퓨터 상호작용 전문가 Dr. Ratna Sari의 프로필 이미지","sp2Name":"Ir. Andi Nugroho, Ph.D.","sp2Role":"인공지능 수석 연구원","sp2Topic":"주제: 공공 서비스 혁신을 위한 생성형 AI 활용","sp2Alt":"인공지능 수석 연구원 Ir. Andi Nugroho의 프로필 이미지","sp3Name":"Budi Wirawan, S.T., M.T.","sp3Role":"소프트웨어 아키텍트 및 웹 접근성 전문가","sp3Topic":"주제: 모바일 우선 웹 및 국제화","sp3Alt":"소프트웨어 아키텍트 Budi Wirawan의 프로필 이미지","regHeading":"참가 등록 양식","regSubheading":"정보를 정확하게 입력해 주세요. 모든 항목은 필수입니다.","labelFullName":"성명","hintFullName":"학위나 직함이 있다면 함께 입력하세요.","labelEmail":"이메일 주소","hintEmail":"예: name@example.com","labelPhone":"휴대전화 번호(WhatsApp)","hintPhone":"숫자로 입력하세요. 예: 081234567890","labelInstitution":"소속 기관 / 대학교","labelSession":"세미나 세션 선택","optSelectSession":"-- 참석할 세션 선택 --","optSession1":"오전 세션: 기조연설 및 포용적 AI 패널 (08:30–12:00 WITA)","optSession2":"오후 세션: WCAG 2.1 웹 접근성 워크숍 (13:00–16:00 WITA)","optSession3":"종일 세션: 전체 프로그램 (08:30–16:00 WITA)","btnSubmit":"등록 제출","errRequired":"필수 입력 항목입니다.","errEmail":"올바른 이메일 주소를 입력하세요.","errPhone":"휴대전화 번호는 숫자 10~14자리여야 합니다.","errSelect":"세미나 세션을 선택하세요.","errSummaryPrefix":"양식에 오류가 있습니다. 표시된 항목을 확인하세요.","successMsg":"등록이 성공적으로 제출되었습니다. 등록자:","footerTitle":"Lingkar Forum 2026 운영위원회","footerAddress":"정보공학관 2층, Jl. Brigjen H. Hasan Basri, Banjarmasin","footerEmail":"이메일: committee@lingkarforum.example","footerPhone":"전화 / WhatsApp: +62 511 3304567","footerCopy":"© 2026 Lingkar Forum. 모든 권리 보유."}};

const LANGUAGES = {
  id: { locale: 'id-ID', dir: 'ltr' },
  ko: { locale: 'ko-KR', dir: 'ltr' },
  ja: { locale: 'ja-JP', dir: 'ltr' },
  en: { locale: 'en-US', dir: 'ltr' },
  ar: { locale: 'ar', dir: 'rtl' },
  zh: { locale: 'zh-CN', dir: 'ltr' },
  ru: { locale: 'ru-RU', dir: 'ltr' }
};

let currentLang = 'id';
let translations = LOCALES.id;
const EVENT_DATE = new Date('2026-12-19T08:30:00+08:00');
const REGISTRATION_FEE_IDR = 150000;

function formatLocalizedMeta(lang) {
  const locale = LANGUAGES[lang].locale;
  const dateEl = document.getElementById('formatted-date');
  const feeEl = document.getElementById('formatted-fee');

  if (dateEl) {
    dateEl.textContent = new Intl.DateTimeFormat(locale, {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(EVENT_DATE);
  }
  if (feeEl) {
    feeEl.textContent = new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(REGISTRATION_FEE_IDR);
  }
}

function setLanguage(lang) {
  if (!Object.prototype.hasOwnProperty.call(LOCALES, lang)) return;

  currentLang = lang;
  translations = LOCALES[lang] || LOCALES.id;

  document.documentElement.lang = lang;
  document.documentElement.dir = LANGUAGES[lang].dir;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = translations[key] ?? LOCALES.id[key];
    if (typeof value === 'string') el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt;
    const value = translations[key] ?? LOCALES.id[key];
    if (typeof value === 'string') el.setAttribute('alt', value);
  });

  formatLocalizedMeta(lang);
  document.title = `${translations.brandName || 'Lingkar Forum 2026'} — ${translations.heroBadge || 'Forum'}`;
  const selector = document.getElementById('language-select');
  if (selector && selector.value !== lang) selector.value = lang;
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (!input || !error) return;

  if (message) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
  }
}

function validateForm() {
  let valid = true;
  let firstInvalid = null;
  const fields = [
    ['fullName', 'err-fullName', translations.errRequired],
    ['email', 'err-email', translations.errRequired],
    ['phone', 'err-phone', translations.errRequired],
    ['institution', 'err-institution', translations.errRequired],
    ['session', 'err-session', translations.errSelect]
  ];

  for (const [id, errorId, requiredMessage] of fields) {
    const field = document.getElementById(id);
    if (!field) continue;

    let message = '';
    if (!field.value.trim()) message = requiredMessage;
    else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
      message = translations.errEmail;
    } else if (id === 'phone') {
      const digits = field.value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 14) message = translations.errPhone;
    }

    setFieldError(id, errorId, message);
    if (message) {
      valid = false;
      if (!firstInvalid) firstInvalid = field;
    }
  }
  return { valid, firstInvalid };
}

document.addEventListener('DOMContentLoaded', () => {
  const languageSelect = document.getElementById('language-select');

  if (languageSelect) {
    languageSelect.addEventListener('change', (event) => {
      setLanguage(event.target.value);
    });
  }

  const form = document.getElementById('registration-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validateForm();

      if (!result.valid) {
        status.className = 'status-banner error';
        status.textContent = translations.errSummaryPrefix;
        if (result.firstInvalid) result.firstInvalid.focus();
        return;
      }

      const name = document.getElementById('fullName').value.trim();
      status.className = 'status-banner success';
      status.textContent = `${translations.successMsg} ${name}.`;
      form.reset();
    });
  }

  setLanguage('id');
});
