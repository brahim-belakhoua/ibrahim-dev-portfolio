/* ==========================================================================
   ibrahim.dev v2 — Shared i18n, Motion, Calculator, Modals & WhatsApp Engine
   ========================================================================== */

const WHATSAPP_NUMBER = "21623961519";
const D17_DISPLAY = "23 961 519";

const studioI18n = {
  fr: {
    navWork: "Projets", navEstimator: "Estimateur", navPackages: "Formules", navProcess: "Méthode", navFaq: "Questions", navContact: "Contact",
    avail: "Disponible pour nouveaux projets",
    coords: "36.8° N · Tunis · Sousse · Monastir · Sfax · Bizerte",
    heroKicker: "Studio indépendant — Web & Mobile",
    heroTitleHtml: "Des sites <em>sobres et précis</em> pour les maisons qui comptent.",
    heroSub: "Je conçois des sites rapides, multilingues (FR · EN · AR) et orientés conversion pour les cliniques, boutiques et cafés exigeants en Tunisie.",
    heroBtn1: "Explorer les études de cas",
    heroBtn2: "Estimer un projet",
    heroCapL: "ibrahim.dev — Édition Studio",
    heroCapR: "Tunisie · UTC+1",
    led1L: "Livraison", led1V: "48–72h dès réception des infos",
    led2L: "Langues", led2V: "Français · English · العربية",
    led3L: "Paiement", led3V: "D17 uniquement (23 961 519)",
    led4L: "Validation", led4V: "Aperçu complet avant livraison",
    workKicker: "Sélection 2026",
    workTitleHtml: "Trois architectures <em>prêtes à adapter</em>",
    workSub: "Chaque modèle est pensé pour la lecture sur téléphone, livré avec un aperçu interactif avant la mise en ligne finale.",
    c1Meta: "Santé · Rendez-vous WhatsApp",
    c1Title: "Clinique El Nour",
    c1Desc: "Cabinet médical et dentaire avec onglets par spécialité, statut d'ouverture en direct et demande de rendez-vous pré-remplie.",
    c2Meta: "Commerce · Catalogue & panier",
    c2Title: "Maison Sol",
    c2Desc: "Concept store éditorial avec tri, aperçu rapide produit, barre de livraison offerte et commande directe sur WhatsApp.",
    c3Meta: "Hospitalité · Menu digital",
    c3Title: "Dar Café",
    c3Desc: "Menu digital de café de spécialité avec filtrage instantané, panier à emporter et horaires clairs.",
    openLive: "Ouvrir le site",
    quickView: "Fiche projet",
    estKicker: "Estimateur interactif",
    estTitleHtml: "Composez votre <em>budget transparent</em>",
    estSub: "Estimation immédiate en dinar tunisien avec répartition de l'acompte D17 (50 % au lancement, solde avant publication).",
    estBaseLabel: "1. Format du site",
    estB1: "Starter", estB1Sub: "1 page · essentiel",
    estB2: "Business", estB2Sub: "Complet · conversion",
    estB3: "Sur mesure", estB3Sub: "Multi-pages · étendu",
    estLangLabel: "2. Langues incluses",
    estL1: "1 langue", estL1Sub: "FR, EN ou AR",
    estL3: "Trilingue (FR/EN/AR)", estL3Sub: "Avec miroir RTL arabe",
    estAddLabel: "3. Options (facultatif)",
    estA1: "Pack SEO local & fiche Google Maps",
    estA2: "Catalogue étendu (+20 articles / soins)",
    estA3: "Suivi & modifications pendant 30 jours",
    estSumKicker: "Estimation indicative",
    estRowTotal: "Total estimé",
    estRowDep: "Acompte D17 (50 %)",
    estRowBal: "Solde avant mise en ligne",
    estRowTime: "Délai (après vos infos)",
    estNote: "Règlement exclusivement par D17 au 23 961 519. Nom de domaine optionnel (.tn / .com) payé directement au nom du client.",
    estCta: "Envoyer ce devis sur WhatsApp",
    pkgKicker: "Formules fixes",
    pkgTitleHtml: "Trois cadres <em>clairs et sans surprise</em>",
    pkgSub: "Aucune mensualité cachée pour l'hébergement statique. Tous les tarifs incluent un aperçu fonctionnel avant validation finale.",
    pkg1Tag: "Essentiel", pkg1Name: "Starter", pkg1Desc: "Présence en ligne sobre et immédiate pour cabinet solo ou petit commerce.",
    pkg1F1: "Page unique responsive mobile-first", pkg1F2: "Horaires, adresse, Google Maps & contact", pkg1F3: "Bouton WhatsApp pré-rempli", pkg1F4: "1 langue (FR, EN ou AR)",
    pkg2Tag: "Recommandé", pkg2Name: "Business", pkg2Desc: "Site complet conçu pour transformer les visiteurs en rendez-vous ou commandes.",
    pkg2F1: "Architecture complète clinique, boutique ou café", pkg2F2: "Prise de RDV, panier ou menu WhatsApp", pkg2F3: "Jusqu'à 3 langues avec RTL arabe", pkg2F4: "Hébergement gratuit & base SEO locale",
    pkg3Tag: "Étendu", pkg3Name: "Sur mesure", pkg3Desc: "Solution multi-pages pour enseignes avec catalogue large et accompagnement.",
    pkg3F1: "Design multi-pages personnalisé", pkg3F2: "Catalogue étendu (30+ articles)", pkg3F3: "Suivi analytique de base", pkg3F4: "30 jours d'ajustements inclus",
    pkgSelect: "Choisir cette formule",
    procKicker: "Méthode de travail",
    procTitleHtml: "Quatre étapes, <em>aucune zone grise</em>",
    procSub: "Le délai de 48 à 72 heures démarre strictement après réception de l'ensemble de vos éléments.",
    ph1T: "Brief & contenus", ph1D: "Vous partagez logo, photos, tarifs, horaires, adresse et numéro WhatsApp.",
    ph2T: "Lancement du chrono", ph2D: "Dès que tout est reçu, le compte à rebours 48–72h commence et la conception démarre.",
    ph3T: "Aperçu & retours", ph3D: "Vous recevez un lien de prévisualisation avant la fin du délai pour commenter chaque détail.",
    ph4T: "Solde D17 & publication", ph4D: "Après ajustements finaux et règlement du solde D17 (23 961 519), le site passe en ligne.",
    faqKicker: "Questions fréquentes",
    faqTitleHtml: "Ce que nos clients <em>demandent souvent</em>",
    faq1Q: "Quand commence exactement le délai de 48–72h ?",
    faq1A: "Le chronomètre démarre uniquement une fois que vous avez envoyé toutes vos informations : logo, photos, textes/tarifs, horaires, adresse et numéro WhatsApp. Cela garantit un délai réaliste et respecté.",
    faq2Q: "Comment se passe le paiement par D17 ?",
    faq2A: "Nous acceptons uniquement le paiement via D17 au 23 961 519 : 50 % d'acompte pour démarrer le projet, et les 50 % restants après validation de l'aperçu, juste avant la mise en ligne définitive.",
    faq3Q: "Puis-je demander des modifications avant de recevoir le site final ?",
    faq3A: "Oui. Un lien de démonstration privé vous est envoyé avant la fin des 48–72h afin que vous puissiez tester sur téléphone et transmettre vos retours avant la version finale.",
    faq4Q: "Y a-t-il des frais mensuels d'hébergement ?",
    faq4A: "Non pour les sites vitrines et catalogues WhatsApp : je configure un hébergement statique gratuit et rapide. Si vous souhaitez un nom de domaine personnalisé (.tn ou .com), il est acheté directement à votre nom.",
    faq5Q: "Le site fonctionne-t-il bien en arabe (RTL) ?",
    faq5A: "Oui. La mise en page, l'alignement des textes, les menus et les tiroirs s'inversent proprement de droite à gauche en arabe, avec une typographie arabe lisible sur mobile.",
    inqKicker: "Démarrer une conversation",
    inqTitleHtml: "Parlez-moi de <em>votre activité</em>",
    inqSub: "Réponse directe sur WhatsApp pendant les horaires ouvrés (08:00–17:00, UTC+1).",
    inqM1L: "WhatsApp", inqM2L: "Paiement", inqM2V: "D17 uniquement — 23 961 519",
    inqM3L: "Villes desservies", inqM3V: "Tunis · Sousse · Monastir · Sfax · Bizerte",
    inqM4L: "Horaires", inqM4V: "08:00 – 17:00 (Lun–Sam)",
    fName: "Nom / Enseigne", fNamePh: "Ex. Cabinet Dr. Ben Ali",
    fType: "Secteur", optClinic: "Clinique / Cabinet médical", optShop: "Boutique / Commerce", optCafe: "Café / Restaurant", optOther: "Autre activité",
    fCity: "Ville", fCityPh: "Tunis, Sousse, Monastir, Sfax, Bizerte…",
    fMsg: "Notes ou lien Instagram (facultatif)", fMsgPh: "Nombre de pages, langues souhaitées, délai…",
    fSend: "Envoyer sur WhatsApp",
    footDesc: "Studio indépendant de création de sites web sobres et rapides pour cliniques, boutiques et cafés en Tunisie.",
    footCol1: "Navigation", footCol2: "Modèles", footCol3: "Contact",
    footBottomR: "Paiement D17 : 23 961 519 · FR / EN / AR"
  },
  en: {
    navWork: "Work", navEstimator: "Estimator", navPackages: "Packages", navProcess: "Process", navFaq: "FAQ", navContact: "Contact",
    avail: "Open for new commissions",
    coords: "36.8° N · Tunis · Sousse · Monastir · Sfax · Bizerte",
    heroKicker: "Independent Studio — Web & Mobile",
    heroTitleHtml: "Quiet, <em>precise websites</em> for businesses that care.",
    heroSub: "I design fast, multilingual (FR · EN · AR) websites built to convert visitors into direct WhatsApp bookings and orders across Tunisia.",
    heroBtn1: "Explore case studies",
    heroBtn2: "Estimate a project",
    heroCapL: "ibrahim.dev — Studio Edition",
    heroCapR: "Tunisia · UTC+1",
    led1L: "Turnaround", led1V: "48–72h after receiving info",
    led2L: "Languages", led2V: "Français · English · العربية",
    led3L: "Payment", led3V: "D17 only (23 961 519)",
    led4L: "Approval", led4V: "Live preview before final handover",
    workKicker: "Selected 2026",
    workTitleHtml: "Three architectures <em>ready to tailor</em>",
    workSub: "Every template is engineered for mobile readability and delivered with an interactive preview before final launch.",
    c1Meta: "Healthcare · WhatsApp booking",
    c1Title: "Clinique El Nour",
    c1Desc: "Medical and dental clinic layout featuring specialty tabs, live open/closed clinic indicator, and pre-filled appointment booking.",
    c2Meta: "Retail · Catalog & bag",
    c2Title: "Maison Sol",
    c2Desc: "Editorial concept store with sorting, product quick-view modal, free-delivery progress bar, and WhatsApp order handoff.",
    c3Meta: "Hospitality · Digital menu",
    c3Title: "Dar Café",
    c3Desc: "Specialty café digital menu with instant category switching, takeaway order tray, and crisp hours display.",
    openLive: "Open live site",
    quickView: "Project brief",
    estKicker: "Interactive estimator",
    estTitleHtml: "Build a <em>transparent quote</em>",
    estSub: "Instant estimate in Tunisian Dinars including the 50% D17 deposit breakdown before work starts.",
    estBaseLabel: "1. Website format",
    estB1: "Starter", estB1Sub: "1 page · essential",
    estB2: "Business", estB2Sub: "Complete · conversion",
    estB3: "Custom", estB3Sub: "Multi-page · extended",
    estLangLabel: "2. Languages included",
    estL1: "1 language", estL1Sub: "FR, EN, or AR",
    estL3: "Trilingual (FR/EN/AR)", estL3Sub: "With full Arabic RTL",
    estAddLabel: "3. Add-ons (optional)",
    estA1: "Local SEO & Google Maps pack",
    estA2: "Extended catalog (+20 items / services)",
    estA3: "30 days of included updates",
    estSumKicker: "Indicative estimate",
    estRowTotal: "Estimated total",
    estRowDep: "D17 deposit (50%)",
    estRowBal: "Balance before launch",
    estRowTime: "Timeline (post-content)",
    estNote: "Payment accepted via D17 only (23 961 519). Optional custom domain (.tn / .com) is purchased directly in the client's name.",
    estCta: "Send this estimate on WhatsApp",
    pkgKicker: "Fixed packages",
    pkgTitleHtml: "Three scopes, <em>no surprises</em>",
    pkgSub: "Zero hidden monthly hosting fees for static sites. Every package includes a reviewable preview prior to final launch.",
    pkg1Tag: "Essential", pkg1Name: "Starter", pkg1Desc: "A calm, trustworthy one-page presence for solo practices or small shops.",
    pkg1F1: "Responsive mobile-first single page", pkg1F2: "Hours, address, Maps & contact", pkg1F3: "Pre-filled WhatsApp action button", pkg1F4: "1 language (FR, EN, or AR)",
    pkg2Tag: "Recommended", pkg2Name: "Business", pkg2Desc: "Complete layout engineered around bookings and direct WhatsApp orders.",
    pkg2F1: "Full clinic, shop, or café architecture", pkg2F2: "Booking form, bag, or menu tray", pkg2F3: "Up to 3 languages with Arabic RTL", pkg2F4: "Free hosting & local SEO foundation",
    pkg3Tag: "Extended", pkg3Name: "Custom", pkg3Desc: "Multi-page website for growing brands needing extra capacity and care.",
    pkg3F1: "Bespoke multi-page structure", pkg3F2: "Extended catalog (30+ items)", pkg3F3: "Basic analytics setup", pkg3F4: "30 days of updates included",
    pkgSelect: "Select package",
    procKicker: "Workflow",
    procTitleHtml: "Four phases, <em>zero ambiguity</em>",
    procSub: "The 48–72 hour build clock strictly starts once all required content is received.",
    ph1T: "Brief & assets", ph1D: "Share your logo, photos, pricing, opening hours, address, and WhatsApp number.",
    ph2T: "Clock starts", ph2D: "Once everything is in, the 48–72h timer begins and full design/build starts.",
    ph3T: "Preview & comments", ph3D: "You receive a working preview link before the deadline to review and request changes.",
    ph4T: "D17 balance & launch", ph4D: "After final refinements and the D17 balance (23 961 519), the site goes live.",
    faqKicker: "FAQ",
    faqTitleHtml: "Questions clients <em>ask most</em>",
    faq1Q: "When does the 48–72h delivery timer start?",
    faq1A: "The timer begins only after you send all required content: logo, photos, services/prices, hours, address, and WhatsApp number. That keeps delivery honest and predictable.",
    faq2Q: "How does D17 payment work?",
    faq2A: "Payment is strictly via D17 to 23 961 519: 50% deposit to initiate work, and the remaining 50% after you approve the preview, right before final launch.",
    faq3Q: "Can I give feedback before the final site is delivered?",
    faq3A: "Yes. You always get a private preview link before the 48–72h deadline to test on your phone and share comments before the final handover.",
    faq4Q: "Are there monthly hosting fees?",
    faq4A: "No for standard showcase and WhatsApp catalog sites — static hosting is configured for free. Any optional custom domain (.tn or .com) is registered directly under your name.",
    faq5Q: "Does Arabic (RTL) work properly?",
    faq5A: "Yes. Layout mirroring, navigation, text alignment, drawers, and Arabic typography are built in from the start.",
    inqKicker: "Start a conversation",
    inqTitleHtml: "Tell me about <em>your business</em>",
    inqSub: "Direct reply on WhatsApp during working hours (08:00–17:00, UTC+1).",
    inqM1L: "WhatsApp", inqM2L: "Payment", inqM2V: "D17 only — 23 961 519",
    inqM3L: "Cities served", inqM3V: "Tunis · Sousse · Monastir · Sfax · Bizerte",
    inqM4L: "Hours", inqM4V: "08:00 – 17:00 (Mon–Sat)",
    fName: "Name / Business", fNamePh: "e.g. Dr. Ben Ali Dental",
    fType: "Sector", optClinic: "Clinic / Medical practice", optShop: "Shop / Boutique", optCafe: "Café / Restaurant", optOther: "Other business",
    fCity: "City", fCityPh: "Tunis, Sousse, Monastir, Sfax, Bizerte…",
    fMsg: "Notes or Instagram link (optional)", fMsgPh: "Pages needed, languages, timing…",
    fSend: "Send on WhatsApp",
    footDesc: "Independent studio crafting quiet, fast websites for clinics, shops, and cafés across Tunisia.",
    footCol1: "Navigation", footCol2: "Templates", footCol3: "Contact",
    footBottomR: "D17 payment: 23 961 519 · FR / EN / AR"
  },
  ar: {
    navWork: "الأعمال", navEstimator: "الحاسبة", navPackages: "الباقات", navProcess: "الطريقة", navFaq: "الأسئلة", navContact: "تواصل",
    avail: "متاح لاستقبال مشاريع جديدة",
    coords: "36.8° شمالاً · تونس · سوسة · المنستير · صفاقس · بنزرت",
    heroKicker: "استوديو مستقل — مواقع ويب وتجارب هاتف",
    heroTitleHtml: "مواقع <em>هادئة ودقيقة</em> للأنشطة التي تهتم بالتفاصيل.",
    heroSub: "أصمم مواقع سريعة متعددة اللغات (عربي · فرنسي · إنجليزي) لتحويل الزوار إلى حجوزات وطلبات مباشرة عبر واتساب في تونس.",
    heroBtn1: "استعراض دراسات الحالة",
    heroBtn2: "احسب تكلفة مشروعك",
    heroCapL: "ibrahim.dev — إصدار الاستوديو",
    heroCapR: "تونس · UTC+1",
    led1L: "مدة التنفيذ", led1V: "48–72 ساعة بعد استلام المعلومات",
    led2L: "اللغات", led2V: "العربية · Français · English",
    led3L: "الدفع", led3V: "D17 فقط (23 961 519)",
    led4L: "الاعتماد", led4V: "معاينة كاملة قبل التسليم النهائي",
    workKicker: "مختارات 2026",
    workTitleHtml: "ثلاث نماذج <em>جاهزة للتخصيص</em>",
    workSub: "كل قالب مصمم بعناية لتجربة الهاتف ويُسلَّم مع رابط معاينة تفاعلي قبل الإطلاق النهائي.",
    c1Meta: "طب وصحة · حجز واتساب",
    c1Title: "عيادة النور",
    c1Desc: "تصميم عيادة طبية وأسنان مع تبويبات الاختصاصات، مؤشر الفتح والإغلاق المباشر، وحجز موعد جاهز عبر واتساب.",
    c2Meta: "تجارة · كتالوج وسلة",
    c2Title: "دار سول",
    c2Desc: "متجر مفاهيمي مع ترتيب الأسعار، نافذة معاينة سريعة، شريط التوصيل المجاني وإرسال الطلب عبر واتساب.",
    c3Meta: "ضيافة · قائمة رقمية",
    c3Title: "دار كافيه",
    c3Desc: "قائمة رقمية لمقهى مختص مع تصفية فورية، سلة طلب خارجي وأوقات عمل واضحة.",
    openLive: "فتح الموقع",
    quickView: "تفاصيل المشروع",
    estKicker: "حاسبة تفاعلية",
    estTitleHtml: "قدّر ميزانيتك <em>بكل شفافية</em>",
    estSub: "تقدير فوري بالدينار التونسي مع تفصيل دفعة D17 (50% عند الانطلاق والباقي قبل النشر).",
    estBaseLabel: "1. نوع الموقع",
    estB1: "Starter", estB1Sub: "صفحة واحدة · أساسي",
    estB2: "Business", estB2Sub: "متكامل · تحويل عالٍ",
    estB3: "مخصص", estB3Sub: "متعدد الصفحات · موسع",
    estLangLabel: "2. اللغات المشمولة",
    estL1: "لغة واحدة", estL1Sub: "عربي أو فرنسي أو إنجليزي",
    estL3: "ثلاث لغات (AR/FR/EN)", estL3Sub: "مع دعم كامل لـ RTL",
    estAddLabel: "3. إضافات اختيارية",
    estA1: "تحسين محلي SEO وربط خرائط جوجل",
    estA2: "كتالوج موسع (+20 منتجاً أو خدمة)",
    estA3: "تعديلات ومتابعة لمدة 30 يوماً",
    estSumKicker: "تقدير مبدئي",
    estRowTotal: "المجموع التقديري",
    estRowDep: "دفعة D17 (50%)",
    estRowBal: "الباقي قبل النشر",
    estRowTime: "المدة (بعد استلام المحتوى)",
    estNote: "الدفع عبر D17 فقط على الرقم 23 961 519. اسم النطاق الاختياري (.tn أو .com) يكون مباشرة باسم العميل.",
    estCta: "إرسال هذا التقدير عبر واتساب",
    pkgKicker: "باقات ثابتة",
    pkgTitleHtml: "ثلاث باقات <em>واضحة بلا مفاجآت</em>",
    pkgSub: "بدون رسوم استضافة شهرية للمواقع التعريفية. تشمل كل باقة معاينة قبل التسليم النهائي.",
    pkg1Tag: "أساسي", pkg1Name: "Starter", pkg1Desc: "حضور رقمي هادئ وموثوق لعيادة فردية أو متجر صغير.",
    pkg1F1: "صفحة واحدة متوافقة مع الهاتف", pkg1F2: "الأوقات والعنوان والخريطة والتواصل", pkg1F3: "زر واتساب برسالة جاهزة", pkg1F4: "لغة واحدة (عربي، فرنسي أو إنجليزي)",
    pkg2Tag: "موصى به", pkg2Name: "Business", pkg2Desc: "موقع متكامل مصمم لزيادة الحجوزات والطلبات عبر واتساب.",
    pkg2F1: "هيكل كامل لعيادة أو متجر أو مقهى", pkg2F2: "نموذج حجز أو سلة طلب واتساب", pkg2F3: "حتى 3 لغات مع RTL كامل", pkg2F4: "استضافة مجانية وأساسيات SEO",
    pkg3Tag: "موسع", pkg3Name: "مخصص", pkg3Desc: "موقع متعدد الصفحات للعلامات المتنامية ذات الكتالوج الكبير.",
    pkg3F1: "بنية متعددة الصفحات مخصصة", pkg3F2: "كتالوج موسع (30+ عنصر)", pkg3F3: "إعداد إحصائيات الزيارات", pkg3F4: "30 يوماً من التعديلات المشمولة",
    pkgSelect: "اختيار الباقة",
    procKicker: "طريقة العمل",
    procTitleHtml: "أربع مراحل <em>بوضوح تام</em>",
    procSub: "يبدأ عداد 48–72 ساعة فقط بعد استلام جميع معلومات ومحتويات النشاط.",
    ph1T: "استلام المحتوى", ph1D: "ترسل الشعار والصور والأسعار وأوقات العمل والعنوان ورقم واتساب.",
    ph2T: "انطلاق العداد", ph2D: "بمجرد اكتمال العناصر يبدأ حساب 48–72 ساعة وينطلق التنفيذ الفعلي.",
    ph3T: "المعاينة والملاحظات", ph3D: "تستلم رابطاً تجريبياً قبل انتهاء المهلة لإبداء ملاحظاتك وطلب التعديلات.",
    ph4T: "الباقي D17 والنشر", ph4D: "بعد التعديلات النهائية وسداد الباقي عبر D17 (23 961 519) يُنشر الموقع.",
    faqKicker: "الأسئلة الشائعة",
    faqTitleHtml: "إجابات سريعة على <em>أهم الاستفسارات</em>",
    faq1Q: "متى يبدأ عداد 48–72 ساعة تحديداً؟",
    faq1A: "يبدأ فقط بعد استلام جميع معلوماتك المطلوبة: الشعار والصور والأسعار والأوقات والعنوان ورقم واتساب، لضمان التزام حقيقي بالموعد.",
    faq2Q: "كيف يتم الدفع عبر D17؟",
    faq2A: "الدفع عبر D17 فقط على الرقم 23 961 519: 50% عند بدء العمل، و50% بعد الموافقة على المعاينة وقبل النشر النهائي مباشرة.",
    faq3Q: "هل يمكنني طلب تعديلات قبل التسليم النهائي؟",
    faq3A: "نعم. أرسل لك رابط معاينة قبل انتهاء مهلة 48–72 ساعة لاختباره على الهاتف وإرسال ملاحظاتك قبل النسخة النهائية.",
    faq4Q: "هل توجد رسوم شهرية للاستضافة؟",
    faq4A: "لا للمواقع التعريفية والكتالوجات المرتبطة بواتساب — تُعد الاستضافة الثابتة مجاناً. أما اسم النطاق الاختياري (.tn أو .com) فيُشترى باسمك مباشرة.",
    faq5Q: "هل يدعم الموقع اللغة العربية (RTL) بشكل كامل؟",
    faq5A: "نعم. يتم عكس الاتجاه والقوائم والنوافذ الجانبية تلقائياً مع خط عربي واضح ومريح للقراءة.",
    inqKicker: "ابدأ المحادثة",
    inqTitleHtml: "أخبرني عن <em>نشاطك</em>",
    inqSub: "رد مباشر عبر واتساب خلال أوقات العمل (08:00–17:00 بتوقيت تونس).",
    inqM1L: "واتساب", inqM2L: "الدفع", inqM2V: "D17 فقط — 23 961 519",
    inqM3L: "المدن المخدومة", inqM3V: "تونس · سوسة · المنستير · صفاقس · بنزرت",
    inqM4L: "أوقات العمل", inqM4V: "08:00 – 17:00 (الإثنين–السبت)",
    fName: "الاسم / النشاط", fNamePh: "مثال: عيادة د. بن علي",
    fType: "القطاع", optClinic: "عيادة / طبيب", optShop: "متجر / بوتيك", optCafe: "مقهى / مطعم", optOther: "نشاط آخر",
    fCity: "المدينة", fCityPh: "تونس، سوسة، المنستير، صفاقس، بنزرت…",
    fMsg: "ملاحظات أو رابط إنستغرام (اختياري)", fMsgPh: "الصفحات المطلوبة، اللغات، التوقيت…",
    fSend: "إرسال عبر واتساب",
    footDesc: "استوديو مستقل لتصميم مواقع هادئة وسريعة للعيادات والمتاجر والمقاهي في تونس.",
    footCol1: "التصفح", footCol2: "النماذج", footCol3: "التواصل",
    footBottomR: "الدفع عبر D17: 23 961 519 · عربي / FR / EN"
  }
};

const caseDetails = {
  clinic: {
    img: "assets/img/clinic-hero.jpg",
    url: "demos/clinic/index.html",
    fr: { meta: "Santé · Étude 01", title: "Clinique El Nour", desc: "Pensé pour rassurer le patient dès la première seconde tout en supprimant les appels répétitifs pour les rendez-vous.", items: ["Onglets dynamiques par spécialité médicale", "Indicateur d'ouverture en direct (UTC+1)", "Profils praticiens sobres sans avatars génériques", "Formulaire WhatsApp pré-rempli par date et soin", "Support FR / EN / AR avec miroir RTL"] },
    en: { meta: "Healthcare · Study 01", title: "Clinique El Nour", desc: "Designed to build patient trust immediately while cutting repetitive phone calls for basic appointment requests.", items: ["Interactive specialty tabs & procedures", "Live open / closed clinic status (UTC+1)", "Restrained practitioner profiles", "Pre-filled WhatsApp booking by date & specialty", "Full FR / EN / AR with RTL mirroring"] },
    ar: { meta: "طب وصحة · دراسة 01", title: "عيادة النور", desc: "مصمم لمنح المريض الثقة منذ اللحظة الأولى مع تقليل المكالمات المتكررة لحجز المواعيد.", items: ["تبويبات تفاعلية لكل اختصاص طبي", "مؤشر مباشر لحالة الفتح والإغلاق", "عرض هادئ واحترافي للأطباء", "نموذج واتساب جاهز بالموعد والاختصاص", "دعم كامل للعربية RTL والفرنسية والإنجليزية"] }
  },
  shop: {
    img: "assets/img/shop-hero.jpg",
    url: "demos/shop/index.html",
    fr: { meta: "Commerce · Étude 02", title: "Maison Sol", desc: "Une boutique mobile rapide qui permet au client de parcourir, filtrer et commander en espèces à la livraison sans créer de compte.", items: ["Filtres par catégorie & tri par prix", "Fenêtre d'aperçu rapide produit", "Barre de progression livraison offerte (150 DT)", "Panier latéral avec calcul automatique en DT", "Commande instantanée transmise sur WhatsApp"] },
    en: { meta: "Retail · Study 02", title: "Maison Sol", desc: "A fast mobile storefront letting shoppers browse, sort, and place cash-on-delivery orders with zero account friction.", items: ["Category filtering & price sorting", "Product quick-view detail modal", "Free-shipping progress bar (150 DT)", "Slide-over bag with live TND total", "One-tap WhatsApp order summary"] },
    ar: { meta: "تجارة · دراسة 02", title: "دار سول", desc: "متجر سريع للهاتف يتيح التصفح والتصفية والطلب بالدفع عند الاستلام بدون إنشاء حساب.", items: ["تصفية حسب الفئة وترتيب حسب السعر", "نافذة معاينة سريعة لتفاصيل المنتج", "شريط التوصيل المجاني (150 د.ت)", "سلة جانبية تحسب الإجمالي تلقائياً", "إرسال تفاصيل الطلب مباشرة عبر واتساب"] }
  },
  cafe: {
    img: "assets/img/cafe-hero.jpg",
    url: "demos/cafe/index.html",
    fr: { meta: "Hospitalité · Étude 03", title: "Dar Café", desc: "Carte digitale élégante remplaçant les PDF lourds : lisible instantanément via QR code à table ou sur Instagram.", items: ["Menu filtrable (Espresso, Glacé, Viennoiserie, Bowls)", "Sélection à emporter avec panier en DT", "Envoi rapide de commande sur WhatsApp", "Horaires, localisation & ambiance éditoriale", "Trilingue FR / EN / AR (RTL)"] },
    en: { meta: "Hospitality · Study 03", title: "Dar Café", desc: "An editorial digital menu replacing clunky PDFs — instant load from table QR codes or Instagram bios.", items: ["Filterable menu (Espresso, Iced, Bakery, Bowls)", "Takeaway order tray with live TND total", "Instant WhatsApp order handoff", "Hours, address & calm editorial feel", "Trilingual FR / EN / AR (RTL)"] },
    ar: { meta: "ضيافة · دراسة 03", title: "دار كافيه", desc: "قائمة رقمية أنيقة بديلة لملفات PDF الثقيلة — سريعة الفتح عبر QR أو إنستغرام.", items: ["قائمة مصنفة (إسبريسو، بارد، مخبوزات، أطباق)", "سلة طلب خارجي مع حساب الإجمالي", "إرسال الطلب بسرعة عبر واتساب", "أوقات عمل وعنوان وتصميم هادئ", "ثلاث لغات مع RTL كامل"] }
  }
};

function getSavedLang(dict) {
  try {
    const saved = localStorage.getItem("ibrahim_v2_lang");
    if (saved && dict[saved]) return saved;
  } catch (_) {}
  return "fr";
}

function applyI18n(dict, lang) {
  const safe = dict[lang] ? lang : "fr";
  const s = dict[safe];
  document.documentElement.lang = safe;
  document.documentElement.dir = safe === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (s[k] !== undefined) el.textContent = s[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (s[k] !== undefined) el.innerHTML = s[k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const k = el.dataset.i18nPlaceholder;
    if (s[k] !== undefined) el.setAttribute("placeholder", s[k]);
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === safe);
  });
  try { localStorage.setItem("ibrahim_v2_lang", safe); } catch (_) {}
  return safe;
}

function setupLang(dict, onChange) {
  let lang = applyI18n(dict, getSavedLang(dict));
  if (onChange) onChange(lang);
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => {
      lang = applyI18n(dict, b.dataset.lang);
      if (onChange) onChange(lang);
    });
  });
}

function openWA(text) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

function initCommonChrome() {
  // Scroll progress hairline
  const bar = document.querySelector(".scroll-progress span");
  if (bar) {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal choreography
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // Active nav highlighting
  const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    sections.forEach((s) => navIo.observe(s));
  }

  // Mobile nav drawer
  const toggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const closeBtn = document.getElementById("mobileNavClose");
  if (toggle && mobileNav) {
    const setOpen = (v) => {
      mobileNav.classList.toggle("open", v);
      mobileNav.setAttribute("aria-hidden", String(!v));
      document.body.style.overflow = v ? "hidden" : "";
    };
    toggle.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  // Escape closes modals/drawers
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open, .drawer.open, .drawer-backdrop.open, .mobile-nav.open").forEach((el) => el.classList.remove("open"));
      document.body.style.overflow = "";
    }
  });
}

initCommonChrome();

// Portfolio-specific logic
if (document.body.dataset.page === "studio") {
  let currentLang = "fr";
  const estState = { base: 300, baseName: "Business", langExtra: 0, addons: new Set() };

  function updateEstimator() {
    const total = estState.base + estState.langExtra + [...estState.addons].reduce((a, b) => a + b.price, 0);
    const deposit = Math.round(total / 2);
    const balance = total - deposit;
    const totalEl = document.getElementById("estTotal");
    const depEl = document.getElementById("estDeposit");
    const balEl = document.getElementById("estBalance");
    const timeEl = document.getElementById("estTime");
    if (totalEl) totalEl.innerHTML = `${total}<small>DT</small>`;
    if (depEl) depEl.textContent = `${deposit} DT`;
    if (balEl) balEl.textContent = `${balance} DT`;
    if (timeEl) {
      timeEl.textContent = estState.base >= 500
        ? (currentLang === "ar" ? "4–5 أيام" : currentLang === "en" ? "4–5 days" : "4–5 jours")
        : (currentLang === "ar" ? "48–72 ساعة" : "48–72h");
    }
  }

  setupLang(studioI18n, (lang) => {
    currentLang = lang;
    updateEstimator();
  });

  // Estimator base buttons
  document.querySelectorAll("[data-est-base]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-est-base]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      estState.base = Number(btn.dataset.estBase);
      estState.baseName = btn.dataset.name;
      updateEstimator();
    });
  });

  // Estimator lang buttons
  document.querySelectorAll("[data-est-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-est-lang]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      estState.langExtra = Number(btn.dataset.estLang);
      updateEstimator();
    });
  });

  // Add-on checkboxes
  const addonItems = new Map();
  document.querySelectorAll("[data-addon-price]").forEach((cb) => {
    const obj = { price: Number(cb.dataset.addonPrice), label: cb.dataset.addonLabel };
    addonItems.set(cb, obj);
    cb.addEventListener("change", () => {
      if (cb.checked) estState.addons.add(obj);
      else estState.addons.delete(obj);
      updateEstimator();
    });
  });

  const estSendBtn = document.getElementById("estSendBtn");
  if (estSendBtn) {
    estSendBtn.addEventListener("click", () => {
      const total = estState.base + estState.langExtra + [...estState.addons].reduce((a, b) => a + b.price, 0);
      const dep = Math.round(total / 2);
      const extras = [...estState.addons].map((x) => x.label).join(", ") || "Aucune";
      const langMode = estState.langExtra > 0 ? "FR / EN / AR (RTL)" : "1 langue";
      const baseLabel = document.querySelector("[data-est-base].active strong")?.textContent || estState.baseName;
      openWA(`Bonjour ibrahim.dev,\nEstimation depuis le site :\n- Formule : ${baseLabel}\n- Langues : ${langMode}\n- Options : ${extras}\n- Total estimé : ${total} DT (Acompte D17 : ${dep} DT)\nJe souhaite discuter de mon projet.`);
    });
  }

  // Case study quick-view modal
  const modal = document.getElementById("caseModal");
  const closeModal = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };
  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = caseDetails[btn.dataset.openCase];
      if (!c) return;
      const t = c[currentLang] || c.fr;
      document.getElementById("cmImg").src = c.img;
      document.getElementById("cmImg").alt = t.title;
      document.getElementById("cmMeta").textContent = t.meta;
      document.getElementById("cmTitle").textContent = t.title;
      document.getElementById("cmDesc").textContent = t.desc;
      document.getElementById("cmList").innerHTML = t.items.map((x) => `<li>${x}</li>`).join("");
      document.getElementById("cmLink").href = c.url;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
  document.getElementById("cmClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((o) => {
        o.classList.remove("open");
        o.querySelector(".faq-panel").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // Inquiry form
  document.getElementById("inquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    openWA(`Bonjour ibrahim.dev,\nNouvelle demande de projet :\n- Activité : ${d.get("name")}\n- Secteur : ${d.get("type")}\n- Ville : ${d.get("city")}\n- Notes : ${d.get("notes") || "—"}\n(Paiement D17 : ${D17_DISPLAY})`);
  });
}
