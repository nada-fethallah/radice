/**
 * RADICE PROMOTION IMMOBILIÈRE - INTERACTIVE CONTROLLER
 * Inspiré du design & interactions de https://binaaeaglehills.com/
 * Gestion du Slider Hero, Sélecteur FR/AR RTL, Sticky Header, Formulaire de Leads & Modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. DICTIONNAIRE MULTILINGUE (FR / AR) - Conforme CDC
  // =========================================================================
  const translations = {
    fr: {
      // Navigation
      navHome: "Accueil",
      navAbout: "À Propos",
      navResidences: "Nos Résidences",
      navCareer: "Carrière",
      navContact: "Contact",
      navCta: "Prendre Rendez-vous",
      
      // Dropdown residences
      dropLiberteTitle: "Résidence Liberté",
      dropLiberteSub: "Belgaïd – Bir El Djir • F3 à F6",
      dropRenaissanceTitle: "Résidence Renaissance",
      dropRenaissanceSub: "Belgaïd – Oran • F3 à F6 Prestige",
      dropExplore: "Découvrir",

      // Hero Slide 1 (RADICE)
      hero1Eyebrow: "Promotion Immobilière d'Exception • Oran",
      hero1Title: "L'architecture qui revient à l'essentiel.",
      hero1Subtitle: "Des résidences pensées pour bien vivre, façonnées avec rigueur et élégance au cœur des emplacements les plus recherchés d'Oran.",
      hero1Cta1: "Découvrir Nos Résidences",
      hero1Cta2: "Enregistrer Votre Intérêt",

      // Hero Slide 2 (Liberté)
      hero2Eyebrow: "Belgaïd – Bir El Djir, Oran",
      hero2Title: "Résidence Liberté",
      hero2Subtitle: "« Vivez à votre rythme » — Une harmonie architecturale exceptionnelle alliant sérénité, sécurité renforcée et confort contemporain.",
      hero2Spec1: "3 Blocs Résidentiels",
      hero2Spec2: "Typologies F3 à F6 (71 à 144 m²)",
      hero2Spec3: "Emplacement Privilégié",
      hero2Cta1: "Explorer la Résidence",
      hero2Cta2: "Télécharger la Brochure",

      // Hero Slide 3 (Renaissance)
      hero3Eyebrow: "Belgaïd – Oran",
      hero3Title: "Résidence Renaissance",
      hero3Subtitle: "« Construire votre quotidien » — L'alliance magistrale d'espaces généreux, d'attiques avec terrasses et d'une conception familiale tournée vers l'avenir.",
      hero3Spec1: "Typologies F3 à F6 (67 à 192 m²)",
      hero3Spec2: "Espaces Attiques & Terrasses",
      hero3Spec3: "Finitions Haut Standing",
      hero3Cta1: "Explorer la Résidence",
      hero3Cta2: "Demander les Plans",

      // Section À Propos
      aboutTag: "Présentation RADICE",
      aboutTitle: "Créateur de résidences d'exception à Oran",
      aboutLead: "RADICE Promotion Immobilière réinvente les standards de l'habitat de standing à Oran à travers des réalisations emblématiques.",
      aboutText: "Fondée sur une exigence intransigeante de qualité, notre démarche privilégie la pérennité architecturale, la noblesse des matériaux et le bien-être absolu des résidents. À Belgaïd, nous façonnons des cadres de vie d'une élégance rare.",
      aboutQuote: "« L'architecture qui revient à l'essentiel. Des résidences pensées pour bien vivre. »",
      aboutStat1Number: "100%",
      aboutStat1Label: "Matériaux Nobles",
      aboutStat2Number: "2",
      aboutStat2Label: "Projets d'Envergure",
      aboutStat3Number: "24/7",
      aboutStat3Label: "Sécurité & Services",
      aboutCta: "En Savoir Plus",
      floatingTitle: "Belgaïd, Oran",
      floatingDesc: "Une signature architecturale moderne dans le secteur le plus dynamique.",

      // Section Résidences Phares
      residencesEyebrow: "Nos Réalisations Emblématiques",
      residencesTitle: "Des Adresses Rares, Pensées pour Vous",
      residencesDesc: "Découvrez nos résidences de haut standing situées au cœur de Belgaïd à Oran, alliant agencements intelligents et finitions soignées.",
      statusLiberte: "Commercialisation",
      liberteTagline: "« Vivez à votre rythme »",
      liberteName: "Résidence Liberté",
      liberteDesc: "Composée de 3 blocs élégants, la Résidence Liberté offre des appartements lumineux aux finitions soignées, pensés pour apporter un confort quotidien absolu dans un havre de tranquillité.",
      specLibBlocks: "3 Blocs Indépendants",
      specLibTypes: "F3, F4, F5, F6",
      specLibSurfaces: "De 71 à 144 m²",
      specLibSec: "Contrôle d'Accès 24/7",
      perk1: "Cuisine Équipée",
      perk2: "Balcons & Loggias",
      perk3: "Parking Sécurisé",
      perk4: "Ascenseurs Haute Vitesse",
      btnDetails: "Fiche Détaillée",
      btnBrochure: "Brochure PDF",

      statusRenaissance: "En Lancement",
      renaissanceTagline: "« Construire votre quotidien »",
      renaissanceName: "Résidence Renaissance",
      renaissanceDesc: "Une signature contemporaine offrant des appartements d'exception du F3 au F6, avec de spacieux attiques et des terrasses ouvertes sur des horizons dégagés à Belgaïd.",
      specRenTypes: "F3, F4, F5, F6",
      specRenSurfaces: "De 67 à 192 m²",
      specRenTerraces: "Attiques & Grandes Terrasses",
      specRenDesign: "Design Contemporain Épuré",
      perk5: "Attiques Panoramiques",
      perk6: "Isolation Thermo-Acoustique",
      perk7: "Domotique Intégrée",
      perk8: "Espaces Résidentiels Calmes",

      // Section Réassurance
      reassurEyebrow: "Les Piliers de l'Excellence",
      reassurTitle: "Pourquoi Choisir RADICE ?",
      reassurDesc: "Chaque détail de nos résidences fait l'objet d'une sélection rigoureuse pour garantir valorisation patrimoniale et confort de vie supérieur.",
      pillar1Title: "Emplacement Stratégique",
      pillar1Text: "Idéalement situées à Belgaïd (Bir El Djir), nos résidences bénéficient d'un accès immédiat aux commodités, universités et axes majeurs d'Oran.",
      pillar2Title: "Architecture Intemporelle",
      pillar2Text: "Des lignes contemporaines épurées conçues par des architectes de renom, alliant élégance visuelle et optimisation parfaite des volumes.",
      pillar3Title: "Sécurité & Sérénité 24/7",
      pillar3Text: "Vidéosurveillance haute définition, contrôle d'accès électronique, conciergerie et clôtures périphériques sécurisées pour votre tranquillité d'esprit.",
      pillar4Title: "Standing & Matériaux Nobles",
      pillar4Text: "Menuiseries d'importation, isolation thermique et acoustique renforcée, boiseries nobles et équipements sanitaires de marques internationales.",

      // Section Enregistrez Votre Intérêt (Binaa Eagle Hills style)
      regEyebrow: "Accompagnement Sur-Mesure",
      regTitle: "Enregistrez Votre Intérêt",
      regSubtext: "Nos conseillers dédiés vous répondent sous 24h pour vous faire découvrir nos plans d'appartements, grilles de prix et modalités de réservation.",
      directPhone: "0660 67 39 38 / 0658 03 08 20",
      directEmail: "info@radicepromotion.com",
      directAddress: "311 Chemin de wilaya 75, Belgaïd, Oran",

      labelFirstName: "Prénom",
      labelLastName: "Nom",
      labelEmail: "Adresse Email",
      labelPhone: "Numéro de Téléphone",
      labelResidence: "Résidence Souhaitée",
      labelTypology: "Typologie Envisagée",
      labelMessage: "Votre Message (Optionnel)",
      optResidencePlaceholder: "Sélectionnez une résidence",
      optResidenceBoth: "Résidence Liberté & Renaissance",
      optTypoPlaceholder: "Sélectionnez une typologie",
      checkUpdates: "Je souhaite recevoir les actualités et offres exclusives de RADICE",
      checkWhatsapp: "J'accepte d'être contacté(e) via WhatsApp pour un suivi direct",
      checkPrivacy: "J'ai lu et j'accepte la",
      privacyPolicy: "Politique de Confidentialité",
      btnSubmitLead: "Enregistrer Mon Intérêt",
      msgSuccess: "Merci pour votre intérêt ! Notre conseiller RADICE vous recontactera sous 24h.",

      // Footer
      footerSlogan: "L'architecture qui revient à l'essentiel. Des résidences pensées pour bien vivre, à Oran.",
      footerColNav: "Navigation",
      footerColRes: "Nos Résidences",
      footerColContact: "Coordonnées",
      footerRights: "Tous droits réservés. Conception & Développement par Tirra Agency.",
      footerMentions: "Mentions Légales",
      footerPrivacy: "Politique de Confidentialité",
      whatsappBtnText: "Conseiller WhatsApp"
    },

    ar: {
      // Navigation
      navHome: "الرئيسية",
      navAbout: "من نحن",
      navResidences: "مشاريعنا السكنية",
      navCareer: "الوظائف",
      navContact: "اتصل بنا",
      navCta: "حجز موعد",

      // Dropdown residences
      dropLiberteTitle: "إقامة الحرية (Liberté)",
      dropLiberteSub: "بلقايد – بئر الجير • من F3 إلى F6",
      dropRenaissanceTitle: "إقامة النهضة (Renaissance)",
      dropRenaissanceSub: "بلقايد – وهران • شقق راقية وأتيك",
      dropExplore: "اكتشف المشروع",

      // Hero Slide 1
      hero1Eyebrow: "ترقية عقارية استثنائية • وهران",
      hero1Title: "الهندسة المعمارية التي تعود إلى الجوهر.",
      hero1Subtitle: "إقامات صممت لتمنحكم أسلوب حياة استثنائي، بأعلى معايير الإتقان والفخامة في أرقى مواقع وهران.",
      hero1Cta1: "اكتشف إقاماتنا",
      hero1Cta2: "سجّل اهتمامك الآن",

      // Hero Slide 2 (Liberté)
      hero2Eyebrow: "بلقايد – بئر الجير، وهران",
      hero2Title: "إقامة الحرية (Liberté)",
      hero2Subtitle: "«عيشوا على وتيرتكم الخاصة» — تناغم معماري فريد يجمع بين الهدوء، الأمان المتكامل، والراحة العصرية المطلقة.",
      hero2Spec1: "3 عمارات سكنية",
      hero2Spec2: "شقق من F3 إلى F6 (71 حتى 144 م²)",
      hero2Spec3: "موقع استراتيجي مميز",
      hero2Cta1: "استكشف الإقامة",
      hero2Cta2: "تحميل الكتيب الترويجي",

      // Hero Slide 3 (Renaissance)
      hero3Eyebrow: "بلقايد – وهران",
      hero3Title: "إقامة النهضة (Renaissance)",
      hero3Subtitle: "«نبني تفاصيل يومكم» — مزيج رائع بين المساحات الفسيحة، شقق الأتيك مع شرفات رحبة، وبيئة عائلية صممت للمستقبل.",
      hero3Spec1: "شقق من F3 إلى F6 (67 حتى 192 م²)",
      hero3Spec2: "شقق أتيك وشرفات واسعة",
      hero3Spec3: "تشطيبات فاخرة من الدرجة الأولى",
      hero3Cta1: "استكشف الإقامة",
      hero3Cta2: "طلب المخططات",

      // Section À Propos
      aboutTag: "نبذة عن راديس",
      aboutTitle: "رائد الإقامات السكنية الفاخرة في وهران",
      aboutLead: "تعيد شركة راديس للترقية العقارية تعريف معايير السكن الراقي في وهران من خلال مشاريع معمارية رائدة.",
      aboutText: "انطلاقاً من التزام صارم بالجودة، تضع رؤيتنا الاستدامة المعمارية والمواد النبيلة وراحة السكان في صميم كل تفصيل. في بلقايد، نصنع بيئات حياة بالغة الأناقة والتميز.",
      aboutQuote: "« الهندسة المعمارية التي تعود إلى الجوهر. إقامات صممت لحياة كريمة وراقية. »",
      aboutStat1Number: "100%",
      aboutStat1Label: "مواد نبيلة وفاخرة",
      aboutStat2Number: "2",
      aboutStat2Label: "مشاريع استراتيجية",
      aboutStat3Number: "24/7",
      aboutStat3Label: "أمن وخدمات متواصلة",
      aboutCta: "تعرف علينا أكثر",
      floatingTitle: "بلقايد، وهران",
      floatingDesc: "بصمة معمارية عصرية في أكثر أحياء وهران حيوية ورُقياً.",

      // Section Résidences Phares
      residencesEyebrow: "مشاريعنا السكنية الرائدة",
      residencesTitle: "عناوين نادرة، صممت خصيصاً لكم",
      residencesDesc: "اكتشفوا إقاماتنا الفاخرة في قلب بلقايد بوهران، التي تجمع بين التصميم المبتكر والتشطيبات فائقة الجودة.",
      statusLiberte: "التسويق جارٍ",
      liberteTagline: "« عيشوا على وتيرتكم الخاصة »",
      liberteName: "إقامة الحرية (Liberté)",
      liberteDesc: "تتألف إقامة الحرية من 3 عمارات راقية، وتوفر شققاً مفعمة بالضوء الطبيعي بتشطيبات رفيعة تحقق أقصى درجات الرفاهية في بيئة هادئة ومحمية.",
      specLibBlocks: "3 عمارات مستقلة",
      specLibTypes: "F3, F4, F5, F6",
      specLibSurfaces: "من 71 إلى 144 م²",
      specLibSec: "نظام أمني ومراقبة 24/7",
      perk1: "مطبخ مجهز بالكامل",
      perk2: "شرفات وإطلالات مفتوحة",
      perk3: "موقف سيارات محروس",
      perk4: "مصاعد فائقة السرعة",
      btnDetails: "تفاصيل المشروع",
      btnBrochure: "كتيب PDF",

      statusRenaissance: "إطلاق المبيعات",
      renaissanceTagline: "« نبني تفاصيل يومكم »",
      renaissanceName: "إقامة النهضة (Renaissance)",
      renaissanceDesc: "تحفة معمارية عصرية تمنحكم شققاً فسيحة من F3 إلى F6 مع شقق أتيك حصرية وشرفات تطل على أجمل آفاق بلقايد.",
      specRenTypes: "F3, F4, F5, F6",
      specRenSurfaces: "من 67 إلى 192 م²",
      specRenTerraces: "أتيك وشرفات بانورامية",
      specRenDesign: "تصميم هندسي متناغم",
      perk5: "شقق أتيك فاخرة",
      perk6: "عزل حراري وصوتي تام",
      perk7: "أنظمة منزلية ذكية",
      perk8: "بيئة سكنية عائلية هادئة",

      // Section Réassurance
      reassurEyebrow: "ركائز التميز",
      reassurTitle: "لماذا تختارون إقامات راديس؟",
      reassurDesc: "نولي كل عنصر عناية دقيقة لضمان استثمار عقاري مستدام وأسلوب عيش لا يضاهى.",
      pillar1Title: "موقع استراتيجي متميز",
      pillar1Text: "في قلب بلقايد (بئر الجير)، بالقرب من الجامعات والمراكز الحيوية وشبكة الطرق الرئيسية لوهران.",
      pillar2Title: "تصميم معماري خالد",
      pillar2Text: "خطوط عصرية نقية أبدعها مهندسون معماريون مرموقون، تجمع بين الجمالية والاستغلال الذكي للمساحات.",
      pillar3Title: "أمان وطمأنينة على مدار الساعة",
      pillar3Text: "كاميرات مراقبة متطورة، نظام تحكم بالدخول، حراسة دائمة 24/7 وأسوار محكمة لضمان سكينة عائلتكم.",
      pillar4Title: "تشطيبات فاخرة ومواد أصلية",
      pillar4Text: "نجارة مستوردة، عزل صوتي وحراري فائق، تجهيزات صحية من علامات عالمية رائدة.",

      // Section Register
      regEyebrow: "مرافقة عقارية مخصصة",
      regTitle: "سجّل اهتمامك بالمشروع",
      regSubtext: "فريق مستشارينا على أتم الاستعداد لموافاتكم بالمخططات، الأسعار وتفاصيل الحجز في غضون 24 ساعة.",
      directPhone: "0660 67 39 38 / 0658 03 08 20",
      directEmail: "info@radicepromotion.com",
      directAddress: "311 طريق الولاية 75، بلقايد، وهران",

      labelFirstName: "الاسم",
      labelLastName: "اللقب",
      labelEmail: "البريد الإلكتروني",
      labelPhone: "رقم الهاتف",
      labelResidence: "الإقامة المطلوبة",
      labelTypology: "نوع الشقة المرغوبة",
      labelMessage: "رسالتكم (اختياري)",
      optResidencePlaceholder: "اختر الإقامة",
      optResidenceBoth: "إقامة الحرية والنهضة معاً",
      optTypoPlaceholder: "اختر نوع الشقة",
      checkUpdates: "أرغب في استلام جديد العروض الحصرية من راديس",
      checkWhatsapp: "أوافق على التواصل معي عبر تطبيق واتساب",
      checkPrivacy: "قرأت ووافقت على",
      privacyPolicy: "سياسة الخصوصية",
      btnSubmitLead: "تأكيد تسجيل الاهتمام",
      msgSuccess: "شكراً لاهتمامكم! سيتواصل معكم مستشار راديس خلال 24 ساعة.",

      // Footer
      footerSlogan: "الهندسة المعمارية التي تعود إلى الجوهر. إقامات صممت لحياة راقية في وهران.",
      footerColNav: "روابط سريعة",
      footerColRes: "إقاماتنا",
      footerColContact: "معلومات التواصل",
      footerRights: "جميع الحقوق محفوظة. تصميم وتطوير وكالة تيرا (Tirra Agency).",
      footerMentions: "الشروط القانونية",
      footerPrivacy: "سياسة الخصوصية",
      whatsappBtnText: "مستشار واتساب"
    }
  };

  let currentLang = 'fr';

  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    // Mettre à jour les boutons de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Mettre à jour les éléments texte avec data-i18n
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Mettre à jour les placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });
  }

  // Écouteurs pour le switch de langue
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      applyLanguage(targetLang);
    });
  });

  // =========================================================================
  // 2. HEADER SCROLL EFFECT (Style Binaa Eagle Hills)
  // =========================================================================
  const siteHeader = document.querySelector('.site-header');
  function handleScroll() {
    if (window.scrollY > 40) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 3. HERO SLIDER ENGINE (Auto-slide, Videos, Touch & Timer)
  // =========================================================================
  const slides = document.querySelectorAll('.slide');
  const paginationItems = document.querySelectorAll('.pagination-item');
  const counterCurrent = document.querySelector('.counter-current');
  const btnPrev = document.querySelector('.arrow-btn-prev');
  const btnNext = document.querySelector('.arrow-btn-next');
  let currentSlideIndex = 0;
  const slideDuration = 6500;
  let slideTimer = null;

  function setSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach((slide, idx) => {
      const isActive = idx === index;
      slide.classList.toggle('is-active', isActive);

      // Gestion des vidéos dans les slides
      const video = slide.querySelector('video');
      if (video) {
        if (isActive) {
          video.currentTime = 0;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    });

    paginationItems.forEach((item, idx) => {
      item.classList.toggle('is-active', idx === index);
      item.classList.toggle('is-animating', idx === index);
    });

    if (counterCurrent) {
      counterCurrent.textContent = `0${index + 1}`;
    }

    currentSlideIndex = index;
    resetSlideTimer();
  }

  function resetSlideTimer() {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      setSlide(currentSlideIndex + 1);
    }, slideDuration);
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => setSlide(currentSlideIndex + 1));
  }
  if (btnPrev) {
    btnPrev.addEventListener('click', () => setSlide(currentSlideIndex - 1));
  }

  paginationItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetIdx = parseInt(item.getAttribute('data-slide-index'), 10);
      setSlide(targetIdx);
    });
  });

  // Touch Swipe pour Mobile
  let touchStartX = 0;
  let touchEndX = 0;
  const heroSection = document.querySelector('.hero-slider-section');

  if (heroSection) {
    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSection.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  function handleSwipe() {
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) {
        // Swipe Left
        setSlide(currentSlideIndex + 1);
      } else {
        // Swipe Right
        setSlide(currentSlideIndex - 1);
      }
    }
  }

  // Démarrer le slider
  setSlide(0);

  // =========================================================================
  // 4. MENU MOBILE DRAWER (Off-Canvas Haute Couture)
  // =========================================================================
  const burgerBtn = document.querySelector('.burger-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const drawerResidenceCards = document.querySelectorAll('.drawer-residence-card');
  const accordionHeader = document.querySelector('.drawer-accordion-header');
  const accordionParent = document.querySelector('.drawer-accordion');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    if (burgerBtn) {
      burgerBtn.classList.add('is-active');
      burgerBtn.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    if (burgerBtn) {
      burgerBtn.classList.remove('is-active');
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  drawerResidenceCards.forEach(card => {
    card.addEventListener('click', closeDrawer);
  });

  if (accordionHeader && accordionParent) {
    accordionHeader.addEventListener('click', () => {
      const isExpanded = accordionParent.classList.toggle('is-expanded');
      accordionHeader.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });
  }

  // =========================================================================
  // 5. MODAL DE RENDEZ-VOUS / BROCHURE
  // =========================================================================
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const modalTriggers = document.querySelectorAll('[data-open-modal]');

  function openModal(defaultResidence = '') {
    if (modalOverlay) {
      modalOverlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      const modalSelect = modalOverlay.querySelector('#modalResidenceSelect');
      if (modalSelect && defaultResidence) {
        modalSelect.value = defaultResidence;
      }
    }
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const res = btn.getAttribute('data-residence') || '';
      openModal(res);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDrawer();
    }
  });

  // =========================================================================
  // 6. GESTION DU FORMULAIRE "REGISTER YOUR INTEREST" (Binaa Eagle Hills)
  // =========================================================================
  const leadForm = document.getElementById('binaaLeadForm');
  const leadSuccessMsg = document.getElementById('leadSuccessMsg');

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validation rapide
      const firstName = leadForm.querySelector('#leadFirstName').value.trim();
      const lastName = leadForm.querySelector('#leadLastName').value.trim();
      const email = leadForm.querySelector('#leadEmail').value.trim();
      const phone = leadForm.querySelector('#leadPhone').value.trim();
      const residence = leadForm.querySelector('#leadResidence').value;

      if (!firstName || !lastName || !email || !phone || !residence) {
        alert(currentLang === 'ar' ? 'يرجى ملء جميع الحقول الإلزامية.' : 'Veuillez renseigner tous les champs obligatoires.');
        return;
      }

      const submitBtn = leadForm.querySelector('.btn-submit-lead');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Traitement en cours...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        leadForm.reset();
        if (leadSuccessMsg) {
          leadSuccessMsg.classList.add('is-success');
          leadSuccessMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => {
            leadSuccessMsg.classList.remove('is-success');
          }, 8000);
        }
      }, 900);
    });
  }

  // Formulaire dans le Modal
  const modalForm = document.getElementById('modalContactForm');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert(currentLang === 'ar' ? 'شكراً لكم! تم تسجيل طلبكم بنجاح.' : 'Merci ! Votre demande a été enregistrée avec succès.');
      closeModal();
      modalForm.reset();
    });
  }

  // =========================================================================
  // 7. SMOOTH SCROLL ANCHORS
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
