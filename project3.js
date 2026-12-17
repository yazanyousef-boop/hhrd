
/* ==========================================================================
   NovaCore Smart Software Solutions — Legendary Interactive Engine (project3.js)
   Web Audio SFX, Confetti, Fly-to-Cart, Live Simulators, FakeStoreAPI & i18n
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'novacore_theme_v2',
    LANG: 'novacore_lang',
    CART: 'novacore_cart',
    WISHLIST: 'novacore_wishlist',
    SOUND: 'novacore_sound',
    COUPON: 'novacore_coupon'
  };

  /* ------------------------------------------------------------------------
     1. Bilingual Dictionary (EN / AR)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      brandName: 'NovaCore',
      navHome: 'Home',
      navServices: 'Services',
      navProjects: 'Projects',
      navStore: 'E-Store',
      navContact: 'Contact',
      navLegal: 'Legal',
      cartBtn: 'Cart',
      cartTitle: 'Shopping Cart',
      cartEmptyTitle: 'Your cart is empty',
      cartEmptyDesc: 'Add smart products from our E-Store to see them here.',
      cartGoStore: 'Explore E-Store',
      cartSubtotal: 'Subtotal',
      cartDiscount: 'Promo Discount',
      cartTotal: 'Total',
      cartCheckout: 'Checkout Now',
      cartClear: 'Clear Cart',
      cartAddedToast: 'Added to cart!',
      cartCouponPh: 'Promo code (NOVACORE20)',
      cartCouponApply: 'Apply',
      cartCouponHint: 'Click to apply: NOVACORE20 (20% OFF)',
      cartCouponApplied: '20% promo discount applied!',
      cartCouponInvalid: 'Invalid code. Try NOVACORE20',
      soundOnToast: 'UI Sound Effects Enabled',
      soundOffToast: 'UI Sound Effects Muted',
      cmdSearchPh: 'Type a command or jump to section...',
      cmdBtnLabel: 'Quick Menu',
      storeAllCat: 'All Products',
      storeInCart: 'In Cart',
      vipUnlocked: '🔥 VIP Express Bonus Unlocked!',
      vipRemaining: 'more to unlock VIP Express Bonus',
      modalQty: 'Qty',

      // Hero & Live Simulator
      heroBadge: 'AI-Powered Software Studio • Live',
      heroTitleStart: 'Smart Software Solutions for',
      heroTitleHighlight: 'Real Business Needs',
      heroSubtitle:
        'We engineer high-performance web platforms, cloud architectures, and intelligent digital products tailored to accelerate modern enterprises.',
      heroCtaProjects: 'Explore Projects',
      heroCtaStore: 'Launch E-Store Demo',
      statProjects: 'Delivered Projects',
      statUptime: 'Cloud Uptime',
      statClients: 'Client Satisfaction',
      floatBadge1: 'Smart Architecture',
      floatBadge2: 'Live FakeStore API',
      simRunBtn: 'Run Simulation',
      simRunning: 'Deploying...',
      simReadyLog: 'Ready — click "Run Simulation" to test live pipeline',

      // Services
      servicesPill: 'What We Build',
      servicesTitle: 'Intelligent Engineering Services',
      servicesDesc: 'End-to-end software development built with clean architecture, speed, and scalable security.',
      srv1Title: 'Custom Web & App Engineering',
      srv1Desc: 'Responsive, lightning-fast web applications and enterprise portals crafted with modern frameworks and smooth UX.',
      srv2Title: 'AI & Smart Automation',
      srv2Desc: 'Intelligent workflows, predictive dashboards, and custom API integrations that save hours of manual work.',
      srv3Title: 'Cloud & E-Commerce Systems',
      srv3Desc: 'Scalable online stores, real-time inventory APIs, and resilient cloud deployments built for growth.',

      // Projects
      projectsPill: 'Our Portfolio',
      projectsTitle: 'Featured Software Projects',
      projectsDesc: 'Explore our flagship digital solutions — test our live API-powered E-Store or preview upcoming AI systems.',
      badgeLive: 'Live Demo',
      badgeSoon: 'Coming Soon',
      proj1Title: 'NovaStore — Smart E-Commerce',
      proj1Desc:
        'A full interactive online store powered by real Fake Store API data featuring live search, category filtering, sorting, pagination, wishlist, coupons, and sound feedback.',
      proj1Btn: 'Open E-Store',
      proj2Title: 'PulseAI — Analytics Hub',
      proj2Desc: 'Real-time executive business intelligence dashboard with AI anomaly detection and automated PDF reporting.',
      proj3Title: 'CloudFlow — Smart ERP',
      proj3Desc: 'Unified resource planning platform for HR, invoicing, and multi-branch supply chain automation.',
      projPreviewSimBtn: 'Preview Live Simulation',

      // Interactive Estimator Simulator
      estPill: 'Interactive Simulator',
      estTitle: 'Smart Project Cost & ROI Estimator',
      estDesc: 'Select the modules you need and adjust scale to simulate instant delivery timeline, budget, and efficiency gains.',
      estSelectModules: 'Select Software Modules',
      estModWeb: 'Web Platform',
      estModStore: 'E-Store + API',
      estModAI: 'AI Assistant',
      estModCloud: 'Cloud Auto-Scale',
      estScaleLabel: 'Expected Monthly Users / Scale',
      estResultHeader: 'Live Simulation Output',
      estDurationLabel: 'Est. Delivery',
      estBudgetLabel: 'Est. Investment',
      estRoiLabel: 'Efficiency Gain',
      estScoreLabel: 'Performance SLA',
      estApplyBtn: 'Send Estimate to Contact Form',

      // Contact
      contactPill: 'Get In Touch',
      contactTitle: 'Let’s Build Your Next Smart Solution',
      contactDesc: 'Have a software idea or need a custom digital platform? Send us a message and our engineers will reply within 24 hours.',
      contactEmailLabel: 'Email Us',
      contactLocationLabel: 'Headquarters',
      contactLocationVal: 'Amman • Dubai • Remote Worldwide',
      formName: 'Full Name',
      formNamePh: 'Enter your name',
      formEmail: 'Email Address',
      formEmailPh: 'name@company.com',
      formSubject: 'Project Type',
      formSubjectPh: 'E-Commerce, SaaS, AI Automation...',
      formMessage: 'Project Details',
      formMessagePh: 'Tell us about your goals and timeline...',
      formSubmit: 'Send Message',
      contactSuccessToast: 'Thank you! Your message has been received.',

      // Store Page
      storePill: 'Live Project • Fake Store API',
      storeTitle: 'NovaCore Smart E-Store',
      storeDesc: 'Real-time catalog from FakeStoreAPI with instant search, multi-filter, wishlist, promo codes & sound effects.',
      storeFilterTitle: 'Filters',
      storeResetFilters: 'Reset All',
      storeCategories: 'Categories',
      storeMaxPrice: 'Max Price',
      storeFavOnly: 'Favorites Only',
      storeTopRatedBadge: 'Top Rated',
      storeSearchPh: 'Search products by name or keyword...',
      storeSortDefault: 'Sort: Featured',
      storeSortPriceAsc: 'Price: Low to High',
      storeSortPriceDesc: 'Price: High to Low',
      storeSortRating: 'Top Rated',
      storeSortName: 'Name: A to Z',
      storeShowing: 'Showing',
      storeOf: 'of',
      storeProductsLabel: 'products',
      storeQuickView: 'Quick View',
      storeAddToCart: 'Add to Cart',
      storeWishAdded: 'Saved to favorites!',
      storeWishRemoved: 'Removed from favorites',
      storeNoResultsTitle: 'No matching products found',
      storeNoResultsDesc: 'Try adjusting your search keywords, category filters, or price range.',
      storeApiErrorTitle: 'Could not reach Fake Store API',
      storeApiErrorDesc: 'Please check your internet connection and try again.',
      storeRetryBtn: 'Retry Fetch',
      modalCategory: 'Category',
      modalReviews: 'reviews',

      // Receipt Modal
      receiptTitle: 'Order Confirmed! (Demo Simulation)',
      receiptDesc: 'Your simulated order was processed cleanly with zero real charges.',
      receiptStep1: '1. Order Confirmed',
      receiptStep2: '2. Smart Packing',
      receiptStep3: '3. Dispatched',
      receiptTotalPaid: 'Simulated Total',
      receiptCloseBtn: 'Continue Exploring',

      // Telemetry Modal
      simModalSub: 'Interactive Telemetry & Early Access Preview',
      simModalNotifyBtn: 'Join Early Access Waitlist',
      simModalNotifyToast: 'You are on the VIP early access list!',

      // Legal Page
      legalPill: 'Legal Center',
      legalHeading: 'Privacy Policy & Terms',
      legalSubheading: 'Transparency and clear commitments for every client and visitor using NovaCore platforms.',
      legalCopyBtn: 'Copy Summary',
      legalPrintBtn: 'Print Document',
      legalCopiedToast: 'Legal summary copied to clipboard!',
      tabPrivacy: 'Privacy Policy',
      tabTerms: 'Terms & Conditions',
      privacyTitle: 'Privacy Policy',
      privacyUpdated: 'Last Updated: December 2026',
      priv1Title: '1. Information We Collect',
      priv1Body:
        'NovaCore respects your privacy. We collect only the information you voluntarily provide through our contact forms (such as your name, email address, and project inquiry details) as well as essential browser preferences stored locally on your device.',
      priv2Title: '2. Local Storage & Preferences',
      priv2Body:
        'We use browser LocalStorage strictly to remember your selected language (English/Arabic), theme mode (Light/Dark), sound preference, wishlist, and E-Store shopping cart items. No intrusive tracking cookies are stored.',
      priv3Title: '3. Third-Party API Services',
      priv3Body:
        'Our E-Store demonstration project connects directly to FakeStoreAPI to display sample catalog items and categories. Standard network requests are made solely to retrieve product data.',
      priv4Title: '4. Data Security & Your Rights',
      priv4Body:
        'We apply strict technical safeguards to protect submitted inquiries. You may request access to, correction of, or deletion of your personal contact details at any time by contacting privacy@novacore.dev.',

      termsTitle: 'Terms & Conditions',
      termsUpdated: 'Effective Date: December 2026',
      term1Title: '1. Acceptance of Terms',
      term1Body:
        'By accessing and using the NovaCore website and its interactive demonstration projects, you agree to comply with these Terms & Conditions and all applicable laws.',
      term2Title: '2. Intellectual Property',
      term2Body:
        'All custom software designs, brand assets, source architecture, UI animations, and original content displayed on this platform remain the intellectual property of NovaCore Solutions unless otherwise stated.',
      term3Title: '3. E-Store Demonstration Notice',
      term3Body:
        'Products, prices, promo codes, and checkout flows inside the E-Store project are powered by FakeStoreAPI for software demonstration purposes only. No real financial transactions or physical shipments occur.',
      term4Title: '4. Limitation of Liability & Updates',
      term4Body:
        'NovaCore provides website materials "as is" and reserves the right to refine services or update these legal terms periodically. Continued use indicates acceptance of the revised terms.',

      // Footer
      footerDesc: 'Engineering smart software solutions, scalable e-commerce systems, and AI-ready digital experiences.',
      footerNavTitle: 'Navigation',
      footerSolutionsTitle: 'Projects',
      footerLegalTitle: 'Legal',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms & Conditions',
      footerRights: '© 2026 NovaCore Software Solutions. All rights reserved.'
    },

    ar: {
      brandName: 'نوفاكور',
      navHome: 'الرئيسية',
      navServices: 'خدماتنا',
      navProjects: 'المشاريع',
      navStore: 'المتجر الإلكتروني',
      navContact: 'تواصل معنا',
      navLegal: 'الشروط والخصوصية',
      cartBtn: 'السلة',
      cartTitle: 'سلة المشتريات',
      cartEmptyTitle: 'سلة المشتريات فارغة',
      cartEmptyDesc: 'أضف منتجات رائعة من المتجر الإلكتروني لتظهر هنا مع مؤثرات صوتية.',
      cartGoStore: 'تصفح المتجر',
      cartSubtotal: 'المجموع الفرعي',
      cartDiscount: 'خصم الكوبون',
      cartTotal: 'الإجمالي النهائي',
      cartCheckout: 'إتمام الطلب الآن',
      cartClear: 'إفراغ السلة',
      cartAddedToast: 'تمت الإضافة إلى السلة!',
      cartCouponPh: 'كود الخصم (NOVACORE20)',
      cartCouponApply: 'تطبيق',
      cartCouponHint: 'اضغط لتطبيق خصم 20%: NOVACORE20',
      cartCouponApplied: 'تم تطبيق خصم 20% بنجاح!',
      cartCouponInvalid: 'الكود غير صحيح، جرّب NOVACORE20',
      soundOnToast: 'تم تفعيل المؤثرات الصوتية',
      soundOffToast: 'تم كتم المؤثرات الصوتية',
      cmdSearchPh: 'اكتب أمراً أو انتقل لأي صفحة مباشرة...',
      cmdBtnLabel: 'بحث سريع',
      storeAllCat: 'كل المنتجات',
      storeInCart: 'في السلة',
      vipUnlocked: '🔥 تم تفعيل شحن VIP المجاني!',
      vipRemaining: 'لفتح ميزة شحن VIP السريع',
      modalQty: 'الكمية',

      // Hero & Live Simulator
      heroBadge: 'استوديو برمجيات ذكي • متصل',
      heroTitleStart: 'حلول برمجية ذكية تلبي',
      heroTitleHighlight: 'احتياجات الأعمال الحقيقية',
      heroSubtitle:
        'نصمم ونطور منصات ويب عالية الأداء، وبنى سحابية متقدمة، ومنتجات رقمية ذكية تساعد الشركات الحديثة على النمو والتميز.',
      heroCtaProjects: 'استعرض المشاريع',
      heroCtaStore: 'جرّب المتجر الإلكتروني',
      statProjects: 'مشروع منجز',
      statUptime: 'استقرار السحابة',
      statClients: 'رضا العملاء',
      floatBadge1: 'معمارية ذكية',
      floatBadge2: 'واجهة FakeStore حقيقية',
      simRunBtn: 'تشغيل المحاكاة',
      simRunning: 'جاري التشغيل...',
      simReadyLog: 'جاهز — اضغط "تشغيل المحاكاة" لتجربة خط الإنتاج المباشر',

      // Services
      servicesPill: 'ماذا نقدم',
      servicesTitle: 'خدمات هندسة برمجيات ذكية',
      servicesDesc: 'تطوير برمجي متكامل يجمع بين الأداء الفائق، الأمان، والتصميم العصري الجذاب.',
      srv1Title: 'تطوير تطبيقات ومواقع الويب',
      srv1Desc: 'مواقع وتطبيقات ويب متجاوبة وفائقة السرعة بتجربة مستخدم سلسة وحركات تفاعلية مذهلة.',
      srv2Title: 'الذكاء الاصطناعي والأتمتة',
      srv2Desc: 'أتمتة ذكية لسير العمل، ولوحات تحكم تحليلية، وربط واجهات برمجية يختصر ساعات من العمل اليدوي.',
      srv3Title: 'الأنظمة السحابية والتجارة الإلكترونية',
      srv3Desc: 'متاجر إلكترونية قابلة للتوسع، وإدارة مخزون لحظية، وحلول سحابية موثوقة تدعم نمو أعمالك.',

      // Projects
      projectsPill: 'أعمالنا',
      projectsTitle: 'مشاريعنا البرمجية المميزة',
      projectsDesc: 'تعرّف على أبرز حلولنا الرقمية — جرّب المتجر الإلكتروني المرتبط بـ API حقيقي أو عاين محاكاة المشاريع القادمة.',
      badgeLive: 'تجربة حية',
      badgeSoon: 'قريباً',
      proj1Title: 'نوفا ستور — المتجر الإلكتروني الذكي',
      proj1Desc:
        'متجر إلكتروني تفاعلي متكامل يجلب المنتجات من FakeStoreAPI مع بحث فوري، تصفية، ترتيب، مفضلة، كوبونات خصم، ومؤثرات صوتية وحركية.',
      proj1Btn: 'فتح المتجر الإلكتروني',
      proj2Title: 'PulseAI — مركز التحليلات الذكي',
      proj2Desc: 'لوحة تحكم تنفيذية لحظية لتحليل البيانات واكتشاف الأنماط بالذكاء الاصطناعي وإصدار تقارير تلقائية.',
      proj3Title: 'CloudFlow — نظام تخطيط موارد ذكي',
      proj3Desc: 'منصة موحدة لإدارة الموارد البشرية، الفواتير الإلكترونية، وأتمتة سلاسل الإمداد متعددة الفروع.',
      projPreviewSimBtn: 'معاينة المحاكاة الحية',

      // Interactive Estimator Simulator
      estPill: 'محاكي تفاعلي',
      estTitle: 'حاسبة ومحاكاة تكلفة المشروع والعائد الذكي',
      estDesc: 'اختر الوحدات البرمجية المطلوبة وحدد حجم المشروع لمحاكاة مدة التنفيذ، التكلفة التقديرية، ونسبة تسريع العمل.',
      estSelectModules: 'اختر الوحدات البرمجية',
      estModWeb: 'منصة ويب مخصصة',
      estModStore: 'متجر إلكتروني + API',
      estModAI: 'مساعد ذكاء اصطناعي',
      estModCloud: 'سحابة قابلة للتوسع',
      estScaleLabel: 'حجم المستخدمين المتوقع شهرياً',
      estResultHeader: 'نتيجة المحاكاة الفورية',
      estDurationLabel: 'مدة التنفيذ المتوقعة',
      estBudgetLabel: 'الميزانية التقديرية',
      estRoiLabel: 'نسبة تسريع الأداء',
      estScoreLabel: 'ضمان الاستقرار SLA',
      estApplyBtn: 'إرسال التقدير لنموذج التواصل',

      // Contact
      contactPill: 'تواصل معنا',
      contactTitle: 'لنبنِ معاً مشروعك البرمجي القادم',
      contactDesc: 'هل لديك فكرة مشروع أو تحتاج إلى نظام رقمي مخصص؟ أرسل رسالتك وسيتواصل معك فريقنا الهندسي خلال 24 ساعة.',
      contactEmailLabel: 'البريد الإلكتروني',
      contactLocationLabel: 'المقر الرئيسي',
      contactLocationVal: 'عمّان • دبي • عمل عن بُعد عالمياً',
      formName: 'الاسم الكامل',
      formNamePh: 'أدخل اسمك الكامل',
      formEmail: 'البريد الإلكتروني',
      formEmailPh: 'name@company.com',
      formSubject: 'نوع المشروع',
      formSubjectPh: 'متجر إلكتروني، نظام SaaS، أتمتة ذكية...',
      formMessage: 'تفاصيل المشروع',
      formMessagePh: 'حدثنا عن أهدافك ومتطلبات المشروع...',
      formSubmit: 'إرسال الرسالة',
      contactSuccessToast: 'شكراً لتواصلك معنا! تم استلام رسالتك بنجاح.',

      // Store Page
      storePill: 'مشروع حي • Fake Store API',
      storeTitle: 'متجر نوفاكور الإلكتروني',
      storeDesc: 'كتالوج حقيقي من FakeStoreAPI مع بحث فوري، تصفية متعددة، مفضلة، كوبونات خصم، ومؤثرات صوتية مبهجة.',
      storeFilterTitle: 'تصفية المنتجات',
      storeResetFilters: 'إعادة ضبط',
      storeCategories: 'الفئات',
      storeMaxPrice: 'الحد الأقصى للسعر',
      storeFavOnly: 'المفضلة فقط',
      storeTopRatedBadge: 'الأعلى تقييماً',
      storeSearchPh: 'ابحث عن منتج بالاسم أو الوصف...',
      storeSortDefault: 'الترتيب: الافتراضي',
      storeSortPriceAsc: 'السعر: من الأقل للأعلى',
      storeSortPriceDesc: 'السعر: من الأعلى للأقل',
      storeSortRating: 'الأعلى تقييماً',
      storeSortName: 'الاسم: أ - ي',
      storeShowing: 'عرض',
      storeOf: 'من أصل',
      storeProductsLabel: 'منتج',
      storeQuickView: 'معاينة سريعة',
      storeAddToCart: 'أضف للسلة',
      storeWishAdded: 'تم الحفظ في المفضلة!',
      storeWishRemoved: 'تمت الإزالة من المفضلة',
      storeNoResultsTitle: 'لا توجد منتجات مطابقة',
      storeNoResultsDesc: 'جرّب تغيير كلمات البحث أو اختيار فئات أخرى أو زيادة نطاق السعر.',
      storeApiErrorTitle: 'تعذر الاتصال بـ Fake Store API',
      storeApiErrorDesc: 'يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.',
      storeRetryBtn: 'إعادة المحاولة',
      modalCategory: 'الفئة',
      modalReviews: 'تقييم',

      // Receipt Modal
      receiptTitle: 'تم تأكيد الطلب! (محاكاة تجريبية)',
      receiptDesc: 'تمت معالجة طلبك التجريبي بنجاح وبدون أي خصم مالي حقيقي.',
      receiptStep1: '1. تم التأكيد',
      receiptStep2: '2. التجهيز الذكي',
      receiptStep3: '3. جاهز للشحن',
      receiptTotalPaid: 'الإجمالي التجريبي',
      receiptCloseBtn: 'متابعة التصفح',

      // Telemetry Modal
      simModalSub: 'معاينة حية للبيانات وقائمة الوصول المبكر',
      simModalNotifyBtn: 'انضم لقائمة الوصول المبكر',
      simModalNotifyToast: 'تم تسجيلك في قائمة الوصول المبكر بنجاح!',

      // Legal Page
      legalPill: 'المركز القانوني',
      legalHeading: 'سياسة الخصوصية والشروط والأحكام',
      legalSubheading: 'الشفافية والالتزام الواضح لكل عميل وزائر يستخدم منصات وحلول نوفاكور البرمجية.',
      legalCopyBtn: 'نسخ الملخص',
      legalPrintBtn: 'طباعة المستند',
      legalCopiedToast: 'تم نسخ الملخص القانوني بنجاح!',
      tabPrivacy: 'سياسة الخصوصية',
      tabTerms: 'الشروط والأحكام',
      privacyTitle: 'سياسة الخصوصية',
      privacyUpdated: 'آخر تحديث: ديسمبر 2026',
      priv1Title: '1. المعلومات التي نجمعها',
      priv1Body:
        'تحترم شركة نوفاكور خصوصيتك بالكامل. نجمع فقط المعلومات التي تزودنا بها طوعاً عبر نموذج التواصل (مثل الاسم والبريد الإلكتروني وتفاصيل المشروع)، بالإضافة إلى تفضيلات التصفح الأساسية المحفوظة محلياً على جهازك.',
      priv2Title: '2. التخزين المحلي (LocalStorage)',
      priv2Body:
        'نستخدم ذاكرة المتصفح المحلية فقط لحفظ تفضيلات اللغة (العربية/الإنجليزية)، والمظهر (الفاتح/الداكن)، والصوت، والمفضلة، وعناصر سلة المشتريات. لا نستخدم ملفات تتبع إعلانية مزعجة.',
      priv3Title: '3. خدمات واجهات البرمجة الخارجية',
      priv3Body:
        'يتصل مشروع المتجر الإلكتروني التجريبي مباشرة بواجهة FakeStoreAPI لعرض بيانات المنتجات والفئات، وتُجرى طلبات الشبكة فقط لجلب محتوى المنتجات.',
      priv4Title: '4. أمان البيانات وحقوقك',
      priv4Body:
        'نطبق معايير تقنية صارمة لحماية بيانات التواصل الخاصة بك. يحق لك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها عبر مراسلتنا على privacy@novacore.dev.',

      termsTitle: 'الشروط والأحكام',
      termsUpdated: 'تاريخ السريان: ديسمبر 2026',
      term1Title: '1. الموافقة على الشروط',
      term1Body:
        'بدخولك إلى موقع نوفاكور واستخدام صفحاته ومشاريعه التفاعلية، فإنك توافق على الالتزام بهذه الشروط والأحكام وجميع القوانين المعمول بها.',
      term2Title: '2. حقوق الملكية الفكرية',
      term2Body:
        'تظل جميع التصاميم البرمجية، والهوية البصرية، والواجهات، والأكواد الأصلية المعروضة في هذا الموقع ملكاً حصرياً لشركة نوفاكور للحلول الذكية ما لم يُنص على خلاف ذلك.',
      term3Title: '3. تنويه حول المتجر التجريبي',
      term3Body:
        'المنتجات والأسعار وكوبونات الخصم وعملية إتمام الطلب في صفحة المتجر الإلكتروني مدعومة ببيانات FakeStoreAPI لأغراض العرض البرمجي فقط، ولا تتم أي عمليات دفع مالية حقيقية.',
      term4Title: '4. حدود المسؤولية والتحديثات',
      term4Body:
        'تُقدَّم محتويات الموقع كما هي، وتحتفظ نوفاكور بحق تطوير الخدمات أو تحديث هذه البنود القانونية بشكل دوري، ويُعد استمرار الاستخدام موافقة على التحديثات.',

      // Footer
      footerDesc: 'هندسة حلول برمجية ذكية، أنظمة تجارة إلكترونية قابلة للتوسع، وتجارب رقمية عصرية.',
      footerNavTitle: 'التنقل',
      footerSolutionsTitle: 'المشاريع',
      footerLegalTitle: 'قانوني',
      footerPrivacy: 'سياسة الخصوصية',
      footerTerms: 'الشروط والأحكام',
      footerRights: '© 2026 نوفاكور للحلول البرمجية. جميع الحقوق محفوظة.'
    }
  };

  /* ------------------------------------------------------------------------
     2. Global State
     ------------------------------------------------------------------------ */
  const urlParams = new URLSearchParams(window.location.search);
  let currentLang = urlParams.get('lang') || localStorage.getItem(STORAGE_KEYS.LANG) || 'en';
  let currentTheme = urlParams.get('theme') || localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  let soundEnabled = (localStorage.getItem(STORAGE_KEYS.SOUND) || 'on') === 'on';
  let cart = loadJsonStorage(STORAGE_KEYS.CART, []);
  let wishlist = new Set(loadJsonStorage(STORAGE_KEYS.WISHLIST, []));
  let appliedCoupon = localStorage.getItem(STORAGE_KEYS.COUPON) || '';

  // Store-specific state
  let allProducts = [];
  let filteredProducts = [];
  let selectedCategories = new Set();
  let favoritesOnly = false;
  let maxPriceLimit = 1000;
  let currentMaxPrice = 1000;
  let searchQuery = '';
  let sortBy = 'default';
  let currentPage = 1;
  const ITEMS_PER_PAGE = 6;

  /* ------------------------------------------------------------------------
     3. Web Audio API Synthesizer (Zero External Files Needed!)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function getAudioCtx() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, volume, endFreq) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    try {
      switch (kind) {
        case 'cart-add':
          playTone(587.33, 0, 0.11, 'triangle', 0.14);
          playTone(880.0, 0.07, 0.16, 'triangle', 0.15);
          playTone(1174.66, 0.14, 0.2, 'sine', 0.12);
          break;
        case 'cart-open':
          playTone(420, 0, 0.14, 'sine', 0.09, 640);
          break;
        case 'heart':
          playTone(520, 0, 0.09, 'sine', 0.11, 740);
          playTone(740, 0.07, 0.12, 'sine', 0.1, 980);
          break;
        case 'success':
          playTone(523.25, 0, 0.13, 'triangle', 0.13);
          playTone(659.25, 0.09, 0.13, 'triangle', 0.13);
          playTone(783.99, 0.18, 0.14, 'triangle', 0.13);
          playTone(1046.5, 0.27, 0.32, 'sine', 0.15);
          break;
        case 'deploy':
          playTone(340, 0, 0.1, 'sawtooth', 0.04, 680);
          playTone(680, 0.08, 0.14, 'sine', 0.08, 920);
          break;
        case 'click':
        default:
          playTone(720, 0, 0.045, 'sine', 0.06, 420);
          break;
      }
    } catch {
      // Audio blocked gracefully
    }
  }

  function updateSoundUI() {
    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.classList.toggle('is-muted', !soundEnabled);
    });
  }

  /* ------------------------------------------------------------------------
     4. Confetti Cannon & Flying Cart Particle
     ------------------------------------------------------------------------ */
  function launchConfetti() {
    let canvas = document.getElementById('confettiCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'confettiCanvas';
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e', '#a855f7'];
    const particles = Array.from({ length: 85 }).map(() => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 1.1) * 13,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rot += p.vRot;
        p.alpha -= 0.011;
        if (p.alpha > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function flyToCart(sourceEl) {
    const cartTarget = document.querySelector('.cart-trigger-btn');
    if (!sourceEl || !cartTarget) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = cartTarget.getBoundingClientRect();

    const dot = document.createElement('div');
    dot.className = 'fly-cart-particle';
    dot.innerHTML = '🛒';
    dot.style.left = `${srcRect.left + srcRect.width / 2 - 17}px`;
    dot.style.top = `${srcRect.top + srcRect.height / 2 - 17}px`;
    document.body.appendChild(dot);

    requestAnimationFrame(() => {
      const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
      const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
      dot.style.transform = `translate(${dx}px, ${dy}px) scale(0.35)`;
      dot.style.opacity = '0.2';
    });

    setTimeout(() => dot.remove(), 700);
  }

  /* ------------------------------------------------------------------------
     5. Theme & Language Management
     ------------------------------------------------------------------------ */
  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, currentTheme);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = dir;
    localStorage.setItem(STORAGE_KEYS.LANG, currentLang);

    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-option]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-option') === currentLang);
    });

    renderCartDrawer();
    if (document.getElementById('storeApp') && allProducts.length > 0) {
      renderCategoriesSidebar();
      renderProductsGrid();
    }
    if (document.getElementById('estimatorSection')) {
      updateEstimatorUI();
    }
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  /* ------------------------------------------------------------------------
     6. Cart, Coupons & Receipt Simulation
     ------------------------------------------------------------------------ */
  function saveCart() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartBadge(true);
    renderCartDrawer();
    if (document.getElementById('storeApp') && allProducts.length > 0) {
      renderProductsGrid();
    }
  }

  function addToCart(product, triggerEl) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1
      });
    }
    playSound('cart-add');
    if (triggerEl) flyToCart(triggerEl);
    saveCart();
    showToast(t('cartAddedToast'));
  }

  function updateCartQty(id, delta) {
    playSound('click');
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((x) => x.id !== id);
    }
    saveCart();
  }

  function removeFromCart(id) {
    playSound('click');
    cart = cart.filter((x) => x.id !== id);
    saveCart();
  }

  function clearCart() {
    cart = [];
    appliedCoupon = '';
    localStorage.removeItem(STORAGE_KEYS.COUPON);
    saveCart();
  }

  function getDiscountRate() {
    if (appliedCoupon === 'NOVACORE20') return 0.2;
    if (appliedCoupon === 'VIP10') return 0.1;
    return 0;
  }

  function updateCartBadge(animate) {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-badge').forEach((badge) => {
      badge.textContent = totalCount > 0 ? totalCount : '';
      badge.setAttribute('data-count', String(totalCount));
      if (animate && totalCount > 0) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 300);
      }
    });
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const subtotalEl = document.getElementById('cartSubtotalVal');
    const discountRow = document.getElementById('cartDiscountRow');
    const discountEl = document.getElementById('cartDiscountVal');
    const totalEl = document.getElementById('cartTotalVal');
    const footerEl = document.getElementById('cartDrawerFooter');
    const vipText = document.getElementById('vipProgressText');
    const vipFill = document.getElementById('vipBarFill');
    if (!body || !subtotalEl || !footerEl) return;

    if (cart.length === 0) {
      footerEl.style.display = 'none';
      body.innerHTML = `
        <div style="text-align:center; padding: 48px 16px;">
          <div style="font-size: 2.8rem; margin-bottom: 12px;">🛒</div>
          <h4 style="margin-bottom: 8px; font-weight:800;">${t('cartEmptyTitle')}</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px;">${t('cartEmptyDesc')}</p>
          <a href="store.html" class="btn btn-primary btn-sm">${t('cartGoStore')}</a>
        </div>
      `;
      return;
    }

    footerEl.style.display = 'block';
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const rate = getDiscountRate();
    const discountAmt = subtotal * rate;
    const finalTotal = subtotal - discountAmt;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (discountRow && discountEl) {
      discountRow.style.display = rate > 0 ? 'flex' : 'none';
      discountEl.textContent = `-$${discountAmt.toFixed(2)} (${Math.round(rate * 100)}%)`;
    }
    if (totalEl) {
      totalEl.textContent = `$${finalTotal.toFixed(2)}`;
    }
    if (vipText && vipFill) {
      const vipGoal = 150;
      const pct = Math.min(100, (finalTotal / vipGoal) * 100);
      vipFill.style.width = `${pct}%`;
      vipText.textContent =
        finalTotal >= vipGoal
          ? t('vipUnlocked')
          : `$${(vipGoal - finalTotal).toFixed(2)} ${t('vipRemaining')}`;
    }

    body.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">
        <div>
          <div class="cart-item-title">${escapeHtml(item.title)}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-cart-dec="${item.id}" aria-label="Decrease">−</button>
            <span style="font-weight:700; font-size:0.88rem; min-width:18px; text-align:center;">${item.qty}</span>
            <button class="qty-btn" type="button" data-cart-inc="${item.id}" aria-label="Increase">+</button>
          </div>
        </div>
        <button class="remove-item-btn" type="button" data-cart-del="${item.id}" aria-label="Remove item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
        </button>
      </div>
    `
      )
      .join('');

    body.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQty(Number(btn.getAttribute('data-cart-inc')), 1));
    });
    body.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQty(Number(btn.getAttribute('data-cart-dec')), -1));
    });
    body.querySelectorAll('[data-cart-del]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.getAttribute('data-cart-del'))));
    });
  }

  function openCartDrawer() {
    playSound('cart-open');
    const overlay = document.getElementById('cartDrawerOverlay');
    if (overlay) overlay.classList.add('open');
  }

  function closeCartDrawer() {
    const overlay = document.getElementById('cartDrawerOverlay');
    if (overlay) overlay.classList.remove('open');
  }

  function showReceiptModal(totalAmount) {
    let overlay = document.getElementById('receiptModalOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'receiptModalOverlay';
      overlay.className = 'modal-overlay';
      document.body.appendChild(overlay);
    }
    const orderNum = `NC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    overlay.innerHTML = `
      <div class="sim-modal-card" style="text-align:center;">
        <button type="button" class="modal-close-btn" id="receiptCloseTop">✕</button>
        <div style="font-size:3rem; margin-bottom:10px;">🎉</div>
        <span class="receipt-id-pill">#${orderNum}</span>
        <h2 style="font-size:1.5rem; font-weight:800; margin-bottom:8px;">${t('receiptTitle')}</h2>
        <p style="color:var(--text-secondary); font-size:0.94rem; margin-bottom:16px;">${t('receiptDesc')}</p>
        <div class="receipt-steps">
          <div class="receipt-step done">✓ ${t('receiptStep1')}</div>
          <div class="receipt-step done">⚡ ${t('receiptStep2')}</div>
          <div class="receipt-step done">🚀 ${t('receiptStep3')}</div>
        </div>
        <div style="font-size:1.25rem; font-weight:800; margin-bottom:20px;">
          ${t('receiptTotalPaid')}: <span style="color:var(--accent-emerald);">$${totalAmount.toFixed(2)}</span>
        </div>
        <button type="button" class="btn btn-primary" id="receiptCloseDone">${t('receiptCloseBtn')}</button>
      </div>
    `;
    overlay.classList.add('open');
    const closeFn = () => overlay.classList.remove('open');
    document.getElementById('receiptCloseTop').onclick = closeFn;
    document.getElementById('receiptCloseDone').onclick = closeFn;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeFn();
    };
  }

  /* ------------------------------------------------------------------------
     7. Hero Live Simulator, ROI Estimator & Coming-Soon Telemetry
     ------------------------------------------------------------------------ */
  function initHeroSimulator() {
    const runBtn = document.getElementById('simRunBtn');
    const bar = document.getElementById('simProgressFill');
    const log = document.getElementById('simTerminalLog');
    const latencyEl = document.getElementById('heroMetricLatency');
    const codeDisplay = document.getElementById('heroCodeDisplay');
    const tabBtns = document.querySelectorAll('[data-sim-tab]');
    if (!runBtn || !bar || !log) return;

    const codeSnippets = {
      deploy: `<div><span class="code-cm">// Smart E-Commerce &amp; Cloud Pipeline</span></div>
<div><span class="code-kw">const</span> <span class="code-fn">deploySolution</span> = <span class="code-kw">async</span> (client) =&gt; {</div>
<div>&nbsp;&nbsp;<span class="code-kw">const</span> api = <span class="code-kw">await</span> fetch(<span class="code-str">'fakestoreapi.com/products'</span>);</div>
<div>&nbsp;&nbsp;<span class="code-kw">const</span> catalog = <span class="code-kw">await</span> api.<span class="code-fn">json</span>();</div>
<div>&nbsp;&nbsp;<span class="code-kw">return</span> { status: <span class="code-str">'OPTIMIZED'</span>, ms: <span class="code-num">14</span>, items: catalog.<span class="code-fn">length</span> };</div>
<div>};<span class="typing-cursor"></span></div>`,
      store: `<div><span class="code-cm">// Live FakeStoreAPI Reactive Engine</span></div>
<div><span class="code-kw">const</span> <span class="code-fn">syncStorefront</span> = <span class="code-kw">async</span> () =&gt; {</div>
<div>&nbsp;&nbsp;<span class="code-kw">const</span> cart = JSON.<span class="code-fn">parse</span>(localStorage.<span class="code-fn">getItem</span>(<span class="code-str">'novacore_cart'</span>));</div>
<div>&nbsp;&nbsp;<span class="code-kw">const</span> promo = <span class="code-str">'NOVACORE20'</span>; <span class="code-cm">// 20% OFF active</span></div>
<div>&nbsp;&nbsp;<span class="code-kw">return</span> { synced: <span class="code-num">true</span>, audioSFX: <span class="code-str">'READY'</span>, promo };</div>
<div>};<span class="typing-cursor"></span></div>`,
      ai: `<div><span class="code-cm">// NovaCore Neural Automation Core</span></div>
<div><span class="code-kw">const</span> <span class="code-fn">analyzeTelemetry</span> = (events) =&gt; {</div>
<div>&nbsp;&nbsp;<span class="code-kw">const</span> boost = events.<span class="code-fn">predictROI</span>({ model: <span class="code-str">'nova-v4'</span> });</div>
<div>&nbsp;&nbsp;<span class="code-kw">return</span> { uptime: <span class="code-str">'99.99%'</span>, speedGain: <span class="code-num">3.8</span>, boost };</div>
<div>};<span class="typing-cursor"></span></div>`
    };

    let activeSimMode = 'deploy';
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('click');
        activeSimMode = btn.getAttribute('data-sim-tab');
        tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        if (codeDisplay && codeSnippets[activeSimMode]) {
          codeDisplay.innerHTML = codeSnippets[activeSimMode];
        }
      });
    });

    runBtn.addEventListener('click', () => {
      if (runBtn.disabled) return;
      runBtn.disabled = true;
      runBtn.textContent = t('simRunning');
      playSound('deploy');

      const steps =
        currentLang === 'ar'
          ? [
            { pct: 25, text: `[${activeSimMode.toUpperCase()}] [1/4] تهيئة الخوادم السحابية والـ Edge...` },
            { pct: 55, text: `[${activeSimMode.toUpperCase()}] [2/4] مزامنة البيانات المباشرة...` },
            { pct: 82, text: `[${activeSimMode.toUpperCase()}] [3/4] تفعيل الذكاء الاصطناعي والصوت التفاعلي...` },
            { pct: 100, text: `[${activeSimMode.toUpperCase()}] [4/4] تم التشغيل بنجاح خلال 14ms ✓` }
          ]
          : [
            { pct: 25, text: `[${activeSimMode.toUpperCase()}] [1/4] Provisioning Edge Cloud Nodes...` },
            { pct: 55, text: `[${activeSimMode.toUpperCase()}] [2/4] Syncing Live API Data Stream...` },
            { pct: 82, text: `[${activeSimMode.toUpperCase()}] [3/4] Activating AI Cache & Smart Routing...` },
            { pct: 100, text: `[${activeSimMode.toUpperCase()}] [4/4] Deployed in 14ms ✓ Optimal!` }
          ];

      bar.style.width = '0%';
      steps.forEach((st, idx) => {
        setTimeout(() => {
          bar.style.width = `${st.pct}%`;
          log.textContent = st.text;
          if (idx < steps.length - 1) {
            playSound('click');
          } else {
            playSound('success');
            launchConfetti();
            if (latencyEl) latencyEl.textContent = '14ms • 200 OK 🔥';
            runBtn.disabled = false;
            runBtn.innerHTML = `▶ <span data-i18n="simRunBtn">${t('simRunBtn')}</span>`;
          }
        }, (idx + 1) * 440);
      });
    });
  }

  let estimatorSelected = new Set(['web', 'store']);
  let estimatorScale = 25;

  function updateEstimatorUI() {
    const durEl = document.getElementById('estDurationVal');
    const budEl = document.getElementById('estBudgetVal');
    const roiEl = document.getElementById('estRoiVal');
    const scaleLabel = document.getElementById('estScaleValue');
    if (!durEl || !budEl || !roiEl) return;

    const prices = { web: 2200, store: 1800, ai: 2600, cloud: 1400 };
    const weeksMap = { web: 3, store: 2, ai: 3, cloud: 2 };
    const roiMap = { web: 28, store: 35, ai: 45, cloud: 22 };

    let totalCost = 800;
    let totalWeeks = 1;
    let totalRoi = 15;

    estimatorSelected.forEach((m) => {
      totalCost += prices[m] || 0;
      totalWeeks += weeksMap[m] || 0;
      totalRoi += roiMap[m] || 0;
    });

    const scaleFactor = 1 + (estimatorScale - 10) / 140;
    const finalBudget = Math.round((totalCost * scaleFactor) / 50) * 50;
    const finalWeeks = Math.max(2, Math.round(totalWeeks + estimatorScale / 35));
    const finalRoi = Math.min(96, Math.round(totalRoi + estimatorScale / 12));

    durEl.textContent = currentLang === 'ar' ? `${finalWeeks} أسابيع` : `${finalWeeks} Weeks`;
    budEl.textContent = `$${finalBudget.toLocaleString()}`;
    roiEl.textContent = `+${finalRoi}%`;
    if (scaleLabel) {
      scaleLabel.textContent = `${estimatorScale}K / mo`;
    }
  }

  function initEstimator() {
    const section = document.getElementById('estimatorSection');
    if (!section) return;

    section.querySelectorAll('[data-est-module]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const mod = chip.getAttribute('data-est-module');
        if (estimatorSelected.has(mod) && estimatorSelected.size > 1) {
          estimatorSelected.delete(mod);
          chip.classList.remove('active');
        } else {
          estimatorSelected.add(mod);
          chip.classList.add('active');
        }
        playSound('click');
        updateEstimatorUI();
      });
    });

    const slider = document.getElementById('estScaleSlider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        estimatorScale = Number(e.target.value);
        updateEstimatorUI();
      });
    }

    const applyBtn = document.getElementById('estApplyBtn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        playSound('cart-add');
        const subj = document.getElementById('cSubject');
        const msg = document.getElementById('cMessage');
        const dur = document.getElementById('estDurationVal')?.textContent || '';
        const bud = document.getElementById('estBudgetVal')?.textContent || '';
        if (subj) {
          subj.value = Array.from(estimatorSelected).join(' + ').toUpperCase();
        }
        if (msg) {
          msg.value =
            currentLang === 'ar'
              ? `تقدير المحاكي: الميزانية ${bud} | المدة ${dur} | الحجم ${estimatorScale}K شهرياً.`
              : `Estimator Simulation: Budget ${bud} | Timeline ${dur} | Scale ${estimatorScale}K/mo.`;
        }
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    updateEstimatorUI();
  }

  function initProjectSimModal() {
    document.querySelectorAll('[data-sim-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('deploy');
        const name = btn.getAttribute('data-sim-project');
        let overlay = document.getElementById('projectSimOverlay');
        if (!overlay) {
          overlay = document.createElement('div');
          overlay.id = 'projectSimOverlay';
          overlay.className = 'modal-overlay';
          document.body.appendChild(overlay);
        }

        const bars = Array.from({ length: 12 })
          .map((_, i) => `<div class="telemetry-bar" style="height:${35 + ((i * 23) % 60)}%; animation-delay:${i * 0.1}s"></div>`)
          .join('');

        overlay.innerHTML = `
          <div class="sim-modal-card">
            <button type="button" class="modal-close-btn" id="projSimClose">✕</button>
            <div class="section-pill" style="margin-bottom:10px;"><span class="pulse-dot"></span><span>${escapeHtml(name)}</span></div>
            <h2 style="font-size:1.4rem; font-weight:800; margin-bottom:6px;">${escapeHtml(name)}</h2>
            <p style="color:var(--text-secondary); font-size:0.92rem;">${t('simModalSub')}</p>
            <div class="telemetry-bars">${bars}</div>
            <div style="display:flex; justify-content:space-between; font-size:0.84rem; color:var(--text-muted); font-weight:700; margin-bottom:20px;">
              <span>AI Throughput: 98.4%</span>
              <span>Live Telemetry Active</span>
            </div>
            <button type="button" class="btn btn-primary" id="projSimNotifyBtn" style="width:100%;">${t('simModalNotifyBtn')}</button>
          </div>
        `;

        overlay.classList.add('open');
        document.getElementById('projSimClose').onclick = () => overlay.classList.remove('open');
        overlay.onclick = (e) => {
          if (e.target === overlay) overlay.classList.remove('open');
        };
        document.getElementById('projSimNotifyBtn').onclick = () => {
          playSound('success');
          launchConfetti();
          showToast(t('simModalNotifyToast'));
          overlay.classList.remove('open');
        };
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Animations, Scroll Progress, Counters & Toast
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const progress = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');

    window.addEventListener(
      'scroll',
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progress && docHeight > 0) {
          progress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
        }
        if (header) {
          header.classList.toggle('is-scrolled', scrollTop > 16);
        }
      },
      { passive: true }
    );

    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const counterEls = document.querySelectorAll('[data-count-to]');
    if (counterEls.length && 'IntersectionObserver' in window) {
      const cObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              cObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counterEls.forEach((el) => cObserver.observe(el));
    }

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function initCursorAura() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let aura = document.getElementById('cursorAura');
    if (!aura) {
      aura = document.createElement('div');
      aura.id = 'cursorAura';
      document.body.prepend(aura);
    }
    window.addEventListener(
      'mousemove',
      (e) => {
        aura.style.left = `${e.clientX}px`;
        aura.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
  }

  function initCommandPalette() {
    let overlay = document.getElementById('cmdOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'cmdOverlay';
      overlay.className = 'cmd-overlay';
      overlay.innerHTML = `
        <div class="cmd-box" role="dialog" aria-label="Quick Command Palette">
          <div class="cmd-input-wrap">
            <span style="color:var(--accent-secondary); font-weight:800;">⌘</span>
            <input type="text" class="cmd-input" id="cmdSearchInput" placeholder="Search commands...">
            <span class="cmd-kbd">ESC</span>
          </div>
          <div class="cmd-list" id="cmdList"></div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const input = document.getElementById('cmdSearchInput');
    const list = document.getElementById('cmdList');

    function getCommands() {
      return [
        // FIX: Main page filename changed from project3.html to index.html
        { label: `🏠 ${t('navHome')}`, tag: 'Page', run: () => (window.location.href = 'index.html') },
        { label: `🛒 ${t('navStore')}`, tag: 'FakeStoreAPI', run: () => (window.location.href = 'store.html') },
        { label: `🛡️ ${t('footerPrivacy')}`, tag: 'Legal', run: () => (window.location.href = 'legal.html#privacy') },
        { label: `📜 ${t('footerTerms')}`, tag: 'Legal', run: () => (window.location.href = 'legal.html#terms') },
        {
          label: `🌓 ${currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Fiery Dark Mode'}`,
          tag: 'Theme',
          run: () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark')
        },
        {
          label: `🌐 ${currentLang === 'en' ? 'التحويل إلى العربية (RTL)' : 'Switch to English (LTR)'}`,
          tag: 'Language',
          run: () => applyLanguage(currentLang === 'en' ? 'ar' : 'en')
        },
        {
          label: `🔊 ${soundEnabled ? 'Mute UI Sounds' : 'Enable UI Sounds'}`,
          tag: 'Audio',
          run: () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem(STORAGE_KEYS.SOUND, soundEnabled ? 'on' : 'off');
            updateSoundUI();
          }
        },
        { label: `🛍️ ${t('cartTitle')}`, tag: 'Drawer', run: () => openCartDrawer() }
      ];
    }

    function renderList(filterText) {
      const q = (filterText || '').trim().toLowerCase();
      const cmds = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
      list.innerHTML = cmds
        .map(
          (c, i) => `
        <button type="button" class="cmd-item ${i === 0 ? 'is-selected' : ''}" data-cmd-idx="${i}">
          <span>${c.label}</span>
          <span class="cmd-item-tag">${c.tag}</span>
        </button>
      `
        )
        .join('');
      list.querySelectorAll('[data-cmd-idx]').forEach((btn, i) => {
        btn.addEventListener('click', () => {
          playSound('click');
          overlay.classList.remove('open');
          cmds[i].run();
        });
      });
    }

    function openCmd() {
      playSound('cart-open');
      input.placeholder = t('cmdSearchPh');
      input.value = '';
      renderList('');
      overlay.classList.add('open');
      setTimeout(() => input.focus(), 40);
    }

    document.querySelectorAll('[data-open-cmd]').forEach((btn) => btn.addEventListener('click', openCmd));

    input.addEventListener('input', (e) => renderList(e.target.value));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('open')) overlay.classList.remove('open');
        else openCmd();
      } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
        overlay.classList.remove('open');
      }
    });
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count-to'));
    const suffix = el.getAttribute('data-suffix') || '';
    const isFloat = String(target).includes('.');
    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(frame);
  }

  function showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     9. E-Store Engine (FakeStoreAPI + Wishlist + Fly-to-Cart)
     ------------------------------------------------------------------------ */
  function toggleWishlist(id) {
    if (wishlist.has(id)) {
      wishlist.delete(id);
      playSound('click');
      showToast(t('storeWishRemoved'));
    } else {
      wishlist.add(id);
      playSound('heart');
      showToast(t('storeWishAdded'));
    }
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(Array.from(wishlist)));
    updateWishlistUI();
    if (favoritesOnly) applyStoreFilters();
  }

  function updateWishlistUI() {
    const favCountEl = document.getElementById('favCountBadge');
    if (favCountEl) favCountEl.textContent = String(wishlist.size);
    document.querySelectorAll('[data-wish-id]').forEach((btn) => {
      const id = Number(btn.getAttribute('data-wish-id'));
      btn.classList.toggle('is-liked', wishlist.has(id));
    });
  }

  function initStorePage() {
    const storeApp = document.getElementById('storeApp');
    if (!storeApp) return;

    const searchInput = document.getElementById('storeSearchInput');
    const sortSelect = document.getElementById('storeSortSelect');
    const priceRange = document.getElementById('priceRangeSlider');
    const priceRangeVal = document.getElementById('priceRangeVal');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const favFilterBtn = document.getElementById('favFilterToggle');
    const modalOverlay = document.getElementById('productModalOverlay');
    const modalCloseBtn = document.getElementById('productModalClose');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        currentPage = 1;
        applyStoreFilters();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        playSound('click');
        sortBy = e.target.value;
        currentPage = 1;
        applyStoreFilters();
      });
    }

    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        currentMaxPrice = Number(e.target.value);
        if (priceRangeVal) priceRangeVal.textContent = `$${currentMaxPrice}`;
        currentPage = 1;
        applyStoreFilters();
      });
    }

    if (favFilterBtn) {
      favFilterBtn.addEventListener('click', () => {
        playSound('heart');
        favoritesOnly = !favoritesOnly;
        favFilterBtn.classList.toggle('active', favoritesOnly);
        currentPage = 1;
        applyStoreFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        playSound('click');
        selectedCategories.clear();
        favoritesOnly = false;
        if (favFilterBtn) favFilterBtn.classList.remove('active');
        searchQuery = '';
        sortBy = 'default';
        currentMaxPrice = maxPriceLimit;
        currentPage = 1;
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'default';
        if (priceRange) priceRange.value = maxPriceLimit;
        if (priceRangeVal) priceRangeVal.textContent = `$${maxPriceLimit}`;
        renderCategoriesSidebar();
        applyStoreFilters();
      });
    }

    if (modalOverlay && modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => modalOverlay.classList.remove('open'));
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('open');
      });
    }

    updateWishlistUI();
    fetchStoreProducts();
  }

  function showStoreSkeletons() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
      <div class="skeleton-card">
        <div class="skeleton-box" style="height:190px; margin-bottom:16px;"></div>
        <div class="skeleton-box" style="height:14px; width:40%; margin-bottom:10px;"></div>
        <div class="skeleton-box" style="height:18px; width:90%; margin-bottom:8px;"></div>
        <div class="skeleton-box" style="height:18px; width:65%; margin-bottom:18px;"></div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="skeleton-box" style="height:26px; width:75px;"></div>
          <div class="skeleton-box" style="height:40px; width:40px; border-radius:12px;"></div>
        </div>
      </div>
    `
      )
      .join('');
  }

  async function fetchStoreProducts() {
    showStoreSkeletons();
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      allProducts = Array.isArray(data) ? data : [];

      const highest = Math.ceil(Math.max(...allProducts.map((p) => p.price), 100));
      maxPriceLimit = highest;
      currentMaxPrice = highest;

      const slider = document.getElementById('priceRangeSlider');
      const sliderVal = document.getElementById('priceRangeVal');
      if (slider) {
        slider.max = highest;
        slider.value = highest;
      }
      if (sliderVal) sliderVal.textContent = `$${highest}`;

      renderCategoriesSidebar();
      applyStoreFilters();
    } catch {
      const grid = document.getElementById('productsGrid');
      if (grid) {
        grid.innerHTML = `
          <div class="store-state-box">
            <div style="font-size:2.4rem; margin-bottom:12px;">⚠️</div>
            <h3 style="margin-bottom:8px;">${t('storeApiErrorTitle')}</h3>
            <p style="color:var(--text-muted); margin-bottom:20px;">${t('storeApiErrorDesc')}</p>
            <button type="button" class="btn btn-primary btn-sm" id="retryFetchBtn">${t('storeRetryBtn')}</button>
          </div>
        `;
        const retryBtn = document.getElementById('retryFetchBtn');
        if (retryBtn) retryBtn.addEventListener('click', fetchStoreProducts);
      }
    }
  }

  function renderCategoriesSidebar() {
    const container = document.getElementById('categoryFilterList');
    if (!container) return;

    const counts = {};
    allProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const categories = Object.keys(counts);
    container.innerHTML = categories
      .map((cat) => {
        const checked = selectedCategories.has(cat) ? 'checked' : '';
        return `
        <label class="category-checkbox-label">
          <span class="category-checkbox-left">
            <input type="checkbox" value="${escapeHtml(cat)}" ${checked}>
            <span style="text-transform:capitalize;">${escapeHtml(cat)}</span>
          </span>
          <span class="category-count">${counts[cat]}</span>
        </label>
      `;
      })
      .join('');

    container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        playSound('click');
        if (e.target.checked) {
          selectedCategories.add(e.target.value);
        } else {
          selectedCategories.delete(e.target.value);
        }
        currentPage = 1;
        applyStoreFilters();
      });
    });
  }

  function applyStoreFilters() {
    filteredProducts = allProducts.filter((p) => {
      const matchCat = selectedCategories.size === 0 || selectedCategories.has(p.category);
      const matchPrice = p.price <= currentMaxPrice;
      const matchFav = !favoritesOnly || wishlist.has(p.id);
      const matchSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery) ||
        p.description.toLowerCase().includes(searchQuery) ||
        p.category.toLowerCase().includes(searchQuery);
      return matchCat && matchPrice && matchFav && matchSearch;
    });

    if (sortBy === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      filteredProducts.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    } else if (sortBy === 'name-asc') {
      filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderProductsGrid();
    renderPagination();
  }

  function renderProductsGrid() {
    const grid = document.getElementById('productsGrid');
    const resultsMeta = document.getElementById('resultsMeta');
    if (!grid) return;

    const total = filteredProducts.length;
    const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filteredProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    if (resultsMeta) {
      resultsMeta.textContent = `${t('storeShowing')} ${pageItems.length} ${t('storeOf')} ${total} ${t('storeProductsLabel')}`;
    }

    if (pageItems.length === 0) {
      grid.innerHTML = `
        <div class="store-state-box">
          <div style="font-size:2.4rem; margin-bottom:12px;">🔍</div>
          <h3 style="margin-bottom:8px;">${t('storeNoResultsTitle')}</h3>
          <p style="color:var(--text-muted);">${t('storeNoResultsDesc')}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = pageItems
      .map((p, index) => {
        const isLiked = wishlist.has(p.id);
        const isTop = (p.rating?.rate || 0) >= 4.5;
        return `
      <article class="product-card" style="animation-delay:${index * 0.05}s">
        <div class="product-image-stage" data-quick-view="${p.id}">
          <span class="product-category-badge">${escapeHtml(p.category)}</span>
          <button type="button" class="wishlist-btn ${isLiked ? 'is-liked' : ''}" data-wish-id="${p.id}" aria-label="Toggle Favorite">♥</button>
          ${isTop ? `<span class="product-top-badge">★ ${t('storeTopRatedBadge')}</span>` : ''}
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">
          <span class="quick-view-hint">${t('storeQuickView')}</span>
        </div>
        <div class="product-card-body">
          <div class="product-rating">
            <span>★ ${p.rating?.rate ?? '4.5'}</span>
            <span class="count">(${p.rating?.count ?? 0})</span>
          </div>
          <h3 class="product-title" data-quick-view="${p.id}">${escapeHtml(p.title)}</h3>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <button type="button" class="add-cart-icon-btn" data-add-id="${p.id}" aria-label="${t('storeAddToCart')}" title="${t('storeAddToCart')}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
      })
      .join('');

    grid.querySelectorAll('[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.getAttribute('data-add-id'));
        const prod = allProducts.find((item) => item.id === id);
        if (prod) addToCart(prod, btn);
      });
    });

    grid.querySelectorAll('[data-wish-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(Number(btn.getAttribute('data-wish-id')));
      });
    });

    grid.querySelectorAll('[data-quick-view]').forEach((el) => {
      el.addEventListener('click', () => {
        playSound('click');
        const id = Number(el.getAttribute('data-quick-view'));
        const prod = allProducts.find((item) => item.id === id);
        if (prod) openProductModal(prod);
      });
    });
  }

  function renderPagination() {
    const container = document.getElementById('storePagination');
    if (!container) return;

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    if (totalPages <= 1) {
      container.innerHTML = '';
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>‹</button>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>›</button>`;

    container.innerHTML = html;
    container.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPage = Number(btn.getAttribute('data-page'));
        if (targetPage >= 1 && targetPage <= totalPages && targetPage !== currentPage) {
          playSound('click');
          currentPage = targetPage;
          renderProductsGrid();
          renderPagination();
          window.scrollTo({ top: 180, behavior: 'smooth' });
        }
      });
    });
  }

  function openProductModal(product) {
    const overlay = document.getElementById('productModalOverlay');
    const img = document.getElementById('modalProductImg');
    const cat = document.getElementById('modalProductCategory');
    const title = document.getElementById('modalProductTitle');
    const rating = document.getElementById('modalProductRating');
    const desc = document.getElementById('modalProductDesc');
    const price = document.getElementById('modalProductPrice');
    const addBtn = document.getElementById('modalAddCartBtn');

    if (!overlay) return;
    img.src = product.image;
    img.alt = product.title;
    cat.textContent = `${t('modalCategory')}: ${product.category}`;
    title.textContent = product.title;
    rating.textContent = `★ ${product.rating?.rate ?? '4.5'} (${product.rating?.count ?? 0} ${t('modalReviews')})`;
    desc.textContent = product.description;
    price.textContent = `$${product.price.toFixed(2)}`;

    addBtn.onclick = () => {
      addToCart(product, addBtn);
      overlay.classList.remove('open');
    };

    overlay.classList.add('open');
  }

  /* ------------------------------------------------------------------------
     10. Legal Tabs & Actions (legal.html)
     ------------------------------------------------------------------------ */
  function initLegalTabs() {
    const tabBtns = document.querySelectorAll('[data-legal-tab]');
    const panels = document.querySelectorAll('[data-legal-panel]');
    if (!tabBtns.length) return;

    function activateTab(tabName) {
      tabBtns.forEach((btn) => {
        const isActive = btn.getAttribute('data-legal-tab') === tabName;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      panels.forEach((panel) => {
        panel.classList.toggle('active', panel.getAttribute('data-legal-panel') === tabName);
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('click');
        const target = btn.getAttribute('data-legal-tab');
        activateTab(target);
        history.replaceState(null, '', `#${target}`);
      });
    });

    const hash = window.location.hash.replace('#', '');
    if (hash === 'terms' || hash === 'privacy') {
      activateTab(hash);
    }

    const copyBtn = document.getElementById('legalCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const activePanel = document.querySelector('.legal-panel.active');
        if (activePanel && navigator.clipboard) {
          navigator.clipboard.writeText(activePanel.innerText).catch(() => { });
        }
        playSound('success');
        showToast(t('legalCopiedToast'));
      });
    }

    const printBtn = document.getElementById('legalPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        playSound('click');
        window.print();
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Global Header, Sound, Coupon & Contact Form Bindings
     ------------------------------------------------------------------------ */
  function initGlobalControls() {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('click');
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    });

    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSound('click');
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    });

    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem(STORAGE_KEYS.SOUND, soundEnabled ? 'on' : 'off');
        updateSoundUI();
        if (soundEnabled) {
          playSound('cart-add');
          showToast(t('soundOnToast'));
        } else {
          showToast(t('soundOffToast'));
        }
      });
    });

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        playSound('click');
        mobileDrawer.classList.toggle('open');
      });
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
      });
    }

    document.querySelectorAll('[data-open-cart]').forEach((btn) => {
      btn.addEventListener('click', openCartDrawer);
    });

    const cartOverlay = document.getElementById('cartDrawerOverlay');
    const cartClose = document.getElementById('cartCloseBtn');
    const cartCheckout = document.getElementById('cartCheckoutBtn');
    const cartClear = document.getElementById('cartClearBtn');
    const couponInput = document.getElementById('couponInput');
    const couponApplyBtn = document.getElementById('couponApplyBtn');
    const couponHintChip = document.getElementById('couponHintChip');

    if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
    if (cartOverlay) {
      cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCartDrawer();
      });
    }

    function handleApplyCoupon(code) {
      const normalized = code.trim().toUpperCase();
      if (normalized === 'NOVACORE20' || normalized === 'VIP10') {
        appliedCoupon = normalized;
        localStorage.setItem(STORAGE_KEYS.COUPON, appliedCoupon);
        playSound('success');
        showToast(t('cartCouponApplied'));
        renderCartDrawer();
      } else {
        showToast(t('cartCouponInvalid'));
      }
    }

    if (couponApplyBtn && couponInput) {
      couponApplyBtn.addEventListener('click', () => handleApplyCoupon(couponInput.value));
    }
    if (couponHintChip && couponInput) {
      couponHintChip.addEventListener('click', () => {
        couponInput.value = 'NOVACORE20';
        handleApplyCoupon('NOVACORE20');
      });
    }

    if (cartCheckout) {
      cartCheckout.addEventListener('click', () => {
        if (cart.length > 0) {
          const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
          const finalAmt = subtotal * (1 - getDiscountRate());
          clearCart();
          closeCartDrawer();
          playSound('success');
          launchConfetti();
          showReceiptModal(finalAmt);
        }
      });
    }
    if (cartClear) {
      cartClear.addEventListener('click', () => {
        playSound('click');
        clearCart();
      });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactForm.reset();
        playSound('success');
        launchConfetti();
        showToast(t('contactSuccessToast'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. Initialize Everything on DOM Ready
     ------------------------------------------------------------------------ */
  function initEmberCanvas() {
    let canvas = document.getElementById('emberCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'emberCanvas';
      document.body.prepend(canvas);
    }
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const embers = Array.from({ length: 34 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.45,
      alpha: 0.25 + Math.random() * 0.55
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = currentTheme === 'dark';
      embers.forEach((e) => {
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.y * 0.015) * 0.22;
        if (e.y < -10) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(255, ${110 + Math.floor(e.r * 25)}, 20, ${e.alpha})`
          : `rgba(234, 88, 12, ${e.alpha * 0.45})`;
        ctx.shadowBlur = isDark ? 10 : 4;
        ctx.shadowColor = '#ff5500';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    updateSoundUI();
    updateCartBadge(false);

    initEmberCanvas();

    // NEW: Initialize cursor aura effect.
    initCursorAura();

    initGlobalControls();

    // NEW: Initialize Ctrl+K command palette.
    initCommandPalette();

    initScrollEffects();
    initHeroSimulator();
    initEstimator();
    initProjectSimModal();
    initStorePage();
    initLegalTabs();
  });

})();
