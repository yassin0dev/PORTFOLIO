// ==========================================================
// YASSINE WEDERNI PORTFOLIO - script.js
// Contents:
//   1. Loading screen
//   2. Mobile menu (hamburger)
//   3. Reveal animations on scroll
//   4. Card glow that follows the mouse
//   5. Contact form validation
//   6. Theme and language (FR / EN / AR)
// ==========================================================

// Tell the CSS that JavaScript works (class "js" on <html>)
document.documentElement.classList.add('js');

// All the code below waits until the HTML page has been read
document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. LOADING SCREEN ----------
  // The screen disappears when two conditions are met:
  // - the minimum delay has passed (so the animation can be seen)
  // - the page is completely loaded

  const loader = document.querySelector('#loader');
  let delayFinished = false;
  let pageLoaded = false;

  function hideLoader() {
    if (delayFinished && pageLoaded) {
      loader.classList.add('done');
      startRevealAnimations(); // animations start when the screen disappears
    }
  }

  setTimeout(function () {
    delayFinished = true;
    hideLoader();
  }, 1300);

  if (document.readyState === 'complete') {
    pageLoaded = true;
    hideLoader();
  } else {
    window.addEventListener('load', function () {
      pageLoaded = true;
      hideLoader();
    });
  }


  // ---------- 2. MOBILE MENU ----------
  // On small screens the menu is hidden. The button opens and closes it.

  const menuButton = document.querySelector('#menu-button');
  const menu = document.querySelector('#menu');

  // Opens (true) or closes (false) the menu
  function setMenuOpen(isOpen) {
    menu.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', window.i18n.ui(isOpen ? 'menuClose' : 'menuOpen'));
  }

  // Click on the button: switch the state of the menu
  menuButton.addEventListener('click', function () {
    setMenuOpen(!menu.classList.contains('open'));
  });

  // Click on a menu link: close the menu
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  // Escape key: close the menu
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setMenuOpen(false);
    }
  });


  // ---------- 3. REVEAL ANIMATIONS ----------
  // Each element with the class "reveal" receives the class "visible"
  // when it enters the screen. The CSS then plays the animation.

  function startRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');

    // Very old browser: show everything immediately
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (element) {
        element.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // only once per element
        }
      });
    }, { threshold: 0.15 });

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }


  // ---------- 4. CARD GLOW ----------
  // The mouse position is stored in the CSS variables --x and --y

  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('mousemove', function (event) {
      const area = card.getBoundingClientRect();
      card.style.setProperty('--x', (event.clientX - area.left) + 'px');
      card.style.setProperty('--y', (event.clientY - area.top) + 'px');
    });
  });


  // ---------- 5. CONTACT FORM VALIDATION ----------
  // This code does nothing on pages without a form.

  const form = document.querySelector('#contact-form');

  if (form) {
    const successMessage = document.querySelector('#success-message');
    const fields = form.querySelectorAll('input, select, textarea');

    // Email format: text@text.text
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Shows (or clears) the error message under a field.
    // The message key is stored so the message can be translated again
    // if the language changes.
    function showError(field, errorKey) {
      const errorZone = document.querySelector('#error-' + field.id);
      errorZone.dataset.errorKey = errorKey;
      errorZone.textContent = errorKey ? window.i18n.msg(errorKey) : '';
      // The class "invalid" turns the border red
      field.parentElement.classList.toggle('invalid', errorKey !== '');
    }

    // Checks one field. Returns true if the field is correct.
    function validateField(field) {
      const value = field.value.trim();
      let errorKey = '';

      if (value === '') {
        errorKey = 'required';
      } else if (field.id === 'email' && !emailPattern.test(value)) {
        errorKey = 'email';
      } else if (field.id === 'message' && value.length < 20) {
        errorKey = 'short';
      }

      showError(field, errorKey);
      return errorKey === '';
    }

    // When a field in error is corrected, check it again right away
    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.parentElement.classList.contains('invalid')) {
          validateField(field);
        }
      });
    });

    // Form submission
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // stop the real page submission

      let isFormValid = true;

      // Check every field so all errors are shown at once
      fields.forEach(function (field) {
        if (!validateField(field)) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        successMessage.hidden = false; // show the confirmation
        form.reset();                  // empty the form
      } else {
        successMessage.hidden = true;
      }
    });
  }

});


// ==========================================================
// 6. THEME AND LANGUAGE (FR / EN / AR)
// Every text of the site is written in French in the HTML.
// The ENTRIES table below holds [French, English, Arabic].
// The script remembers the original text of each element,
// so the language can be switched as many times as needed.
// ==========================================================
(function () {

  const ENTRIES = [
    // --- Navigation and shared elements ---
    ['Accueil', 'Home', 'الرئيسية'],
    ['Compétences', 'Skills', 'المهارات'],
    ['Réalisations', 'Projects', 'المشاريع'],
    ['Contact', 'Contact', 'اتصل بي'],
    ['Chargement', 'Loading', 'جارٍ التحميل'],
    ['Yassine', 'Yassine', 'ياسين '],
    ['Web', 'Web', 'ويب'],
    ['© 2026 Yassine Wederni', '© 2026 Yassine Wederni', '© 2026 ياسين ودرني'],
    ['Retour en haut', 'Back to top', 'العودة إلى الأعلى'],
    ['Me contacter', 'Contact me', 'تواصل معي'],
    ['Voir mes projets', 'View my projects', 'استعرض مشاريعي'],
    ['Voir le projet', 'View project', 'عرض المشروع'],
    ['Navigation principale', 'Main navigation', 'التنقل الرئيسي'],

    // --- Home ---
    ['Disponible pour des projets et des stages', 'Available for projects and internships', 'متاح للمشاريع والتدريب'],
    ['Yassine Wederni', 'Yassine Wederni', 'ياسين ودرني'],
    ['Étudiant en informatique, développeur front-end passionné.', 'Computer science student and passionate front-end developer.', 'طالب علوم حاسوب ومطوّر واجهات أمامية شغوف.'],
    ["Je suis Yassine, étudiant en informatique en Tunisie. Je me suis formé seul au développement web avec HTML, CSS, JavaScript et React. J'aime créer des interfaces claires, rapides et élégantes. Je cherche des projets et un stage pour continuer à progresser.",
     'I am Yassine, a computer science student in Tunisia. I taught myself web development with HTML, CSS, JavaScript and React. I enjoy creating clear, fast and elegant interfaces. I am looking for projects and an internship to keep improving.',
     'أنا ياسين، طالب علوم حاسوب في تونس. تعلّمت تطوير الويب بنفسي باستخدام HTML وCSS وJavaScript وReact. أحب تصميم واجهات واضحة وسريعة وأنيقة. أبحث عن مشاريع وتدريب لمواصلة التطور.'],
    ['Médenine, Tunisie', 'Medenine, Tunisia', 'مدنين، تونس'],
    ['Dernières réalisations', 'Latest projects', 'أحدث المشاريع'],
    ["Un aperçu de ce que j'ai construit ces derniers mois.", 'A look at what I have built over the past few months.', 'نظرة على ما أنجزته خلال الأشهر الماضية.'],
    ['Portfolio personnel', 'Personal portfolio', 'معرض أعمالي الشخصي'],
    ['Mon site vitrine, conçu en HTML, CSS et JavaScript.', 'My personal website, built with HTML, CSS and JavaScript.', 'موقعي الشخصي، مبني بلغات HTML وCSS وJavaScript.'],
    ['Boutique e-commerce', 'E-commerce store', 'متجر إلكتروني'],
    ['Une boutique en ligne avec un catalogue de produits.', 'An online store with a product catalog.', 'متجر إلكتروني يضم كتالوجاً للمنتجات.'],
    ['To Do List', 'To Do List', 'قائمة المهام'],
    ["Une application qui permet d'organiser les tâches et de suivre les objectifs quotidiens.", 'An application to organize tasks and track daily goals.', 'تطبيق يساعد على تنظيم المهام ومتابعة الأهداف اليومية.'],
    ['Un projet en tête ?', 'Have a project in mind?', 'هل لديك مشروع في بالك؟'],
    ['Parlons-en. Je réponds à tous les messages.', 'Let’s talk. I reply to every message.', 'لنتحدث عنه. أرد على جميع الرسائل.'],

    // --- Skills ---
    ['Compétences & Parcours', 'Skills & Background', 'المهارات والمسار'],
    ["Ce que je sais faire, les langues que je parle et le chemin que j'ai suivi.", 'What I can do, the languages I speak and the path I have followed.', 'ما أستطيع فعله، واللغات التي أتحدثها، والمسار الذي سلكته.'],
    ['Compétences techniques', 'Technical skills', 'المهارات التقنية'],
    ['Compétences transversales', 'Soft skills', 'المهارات الشخصية'],
    ['Autonomie : je me suis formé seul', 'Autonomy: I taught myself', 'الاستقلالية: تعلّمت بنفسي'],
    ['Travail en équipe', 'Teamwork', 'العمل الجماعي'],
    ['Résolution de problèmes', 'Problem solving', 'حل المشكلات'],
    ['Créativité', 'Creativity', 'الإبداع'],
    ['Langues parlées', 'Languages', 'اللغات'],
    ['Français (B1)', 'French (B1)', 'الفرنسية (B1)'],
    ['Anglais (B1)', 'English (B1)', 'الإنجليزية (B1)'],
    ['Espagnol (A1)', 'Spanish (A1)', 'الإسبانية (A1)'],
    ['Parcours', 'Education & Experience', 'التعليم والخبرة'],
    ['Baccalauréat, section informatique', 'Baccalaureate, Computer Science', 'شهادة الباكالوريا، شعبة الإعلامية'],
    ["Mathématiques, algorithmique et sciences et technologies de l'informatique.", 'Mathematics, algorithms, and computer science and technology.', 'الرياضيات والخوارزميات وعلوم وتكنولوجيات الإعلامية.'],
    ['Licence en informatique, ISIMA', 'Bachelor’s Degree in Computer Science, ISIMA', 'إجازة في الإعلامية، المعهد العالي للإعلامية والرياضيات بالمنستير (ISIMA)'],
    ["Première année : développement web, algorithmique et bases de l'informatique.", 'First year: web development, algorithms and computer science fundamentals.', 'السنة الأولى: تطوير الويب والخوارزميات وأساسيات الإعلامية.'],
    ['Autoformation', 'Self-learning', 'التعلم الذاتي'],
    ['Développeur front-end autodidacte', 'Self-taught Front-End Developer', 'مطوّر واجهات أمامية بالتعلم الذاتي'],
    ['Cours vidéo sur HTML, CSS, JavaScript, Tailwind et React, puis premiers projets personnels.', 'Video courses on HTML, CSS, JavaScript, Tailwind and React, followed by first personal projects.', 'دورات مصوّرة في HTML وCSS وJavaScript وTailwind وReact، ثم أولى مشاريعي الشخصية.'],
    ["Centres d'intérêt", 'Interests', 'الاهتمامات'],
    ['Développement web', 'Web development', 'تطوير الويب'],
    ["Design d'interfaces", 'Interface design', 'تصميم الواجهات'],
    ['Robotique', 'Robotics', 'الروبوتات'],
    ['Intelligence artificielle', 'Artificial intelligence', 'الذكاء الاصطناعي'],

    // --- Projects ---
    ["Mes projets : ce que j'ai construit, pourquoi et avec quels outils.", 'My projects: what I built, why I built them and which tools I used.', 'مشاريعي: ما بنيته، ولماذا بنيته، وبأي أدوات.'],
    ['Application CRUD', 'CRUD application', 'تطبيق CRUD لإدارة البيانات'],
    ['Contexte :', 'Context:', 'السياق:'],
    ['Objectif :', 'Objective:', 'الهدف:'],
    ['Mon rôle :', 'My role:', 'دوري:'],
    ['Projet de cours de développement web.', 'Web development course project.', 'مشروع ضمن دورة تطوير الويب.'],
    ['Présenter mon profil, mes compétences et mes projets.', 'Present my profile, skills and projects.', 'تقديم ملفي الشخصي ومهاراتي ومشاريعي.'],
    ['Conception, design et code en entier.', 'Full design and development.', 'التصميم والبرمجة بالكامل.'],
    ['Projet personnel pour apprendre.', 'Personal learning project.', 'مشروع شخصي بهدف التعلّم.'],
    ['Créer une boutique en ligne avec un catalogue de produits.', 'Build an online store with a product catalog.', 'إنشاء متجر إلكتروني يضم كتالوجاً للمنتجات.'],
    ["Conception de l'interface et développement.", 'Interface design and development.', 'تصميم الواجهة والتطوير.'],
    ["Besoin d'une application simple pour organiser les tâches quotidiennes.", 'A need for a simple application to organize daily tasks.', 'الحاجة إلى تطبيق بسيط لتنظيم المهام اليومية.'],
    ['Faciliter la gestion des tâches, suivre leur progression et améliorer la productivité.', 'Make it easier to manage tasks, track progress and improve productivity.', 'تسهيل إدارة المهام ومتابعة تقدّمها وتحسين الإنتاجية.'],
    ["Concevoir et développer une interface web intuitive permettant d'ajouter, modifier, supprimer et marquer les tâches comme terminées.", 'Design and develop an intuitive web interface to add, edit, delete and mark tasks as completed.', 'تصميم وتطوير واجهة ويب سهلة الاستخدام تتيح إضافة المهام وتعديلها وحذفها ووضع علامة عليها كمكتملة.'],
    ['Projet pour apprendre la gestion de données.', 'A project to learn data management.', 'مشروع لتعلّم إدارة البيانات.'],
    ['Créer, lire, modifier et supprimer des éléments dans une liste.', 'Create, read, update and delete items in a list.', 'إنشاء عناصر القائمة وقراءتها وتعديلها وحذفها.'],
    ['Conception et développement.', 'Design and development.', 'التصميم والتطوير.'],
    ['Date : 2026', 'Date: 2026', 'التاريخ: 2026'],

    // --- Contact ---
    ['Une question, un projet ou une proposition de stage ? Écris-moi.', 'A question, a project or an internship opportunity? Get in touch.', 'هل لديك سؤال أو مشروع أو عرض تدريب؟ راسلني.'],
    ['Écris-moi', 'Get in touch', 'راسلني'],
    ['Nom', 'Last name', 'اللقب'],
    ['Prénom', 'First name', 'الاسم'],
    ['Email', 'Email', 'البريد الإلكتروني'],
    ['Objet', 'Subject', 'الموضوع'],
    ['Choisis un objet', 'Choose a subject', 'اختر موضوعاً'],
    ['Proposition de stage', 'Internship opportunity', 'عرض تدريب'],
    ['Proposition de projet', 'Project proposal', 'اقتراح مشروع'],
    ['Question', 'Question', 'سؤال'],
    ['Autre', 'Other', 'أخرى'],
    ['Message', 'Message', 'الرسالة'],
    ['Envoyer', 'Send', 'إرسال'],
    ['Message envoyé ! Merci, je te réponds bientôt.', 'Message sent! Thank you, I will get back to you soon.', 'تم إرسال الرسالة! شكراً لك، سأردّ عليك قريباً.'],
    ['Coordonnées', 'Contact details', 'معلومات التواصل'],
    ['Ville', 'City', 'المدينة'],
    ['Réseaux', 'Social media', 'مواقع التواصل']
  ];

  // Page titles and descriptions (<title> and <meta description> tags)
  const TITLES = [
    ['Yassine Wederni - Portfolio', 'Yassine Wederni - Portfolio', 'ياسين ودرني - معرض الأعمال'],
    ['Compétences et parcours - Yassine Wederni', 'Skills and Background - Yassine Wederni', 'المهارات والمسار - ياسين ودرني'],
    ['Réalisations - Yassine Wederni', 'Projects - Yassine Wederni', 'المشاريع - ياسين ودرني'],
    ['Contact - Yassine Wederni', 'Contact - Yassine Wederni', 'اتصل بي - ياسين ودرني']
  ];
  const DESCRIPTIONS = [
    ['Portfolio de Yassine Wederni, étudiant en informatique et développeur front-end.', 'Portfolio of Yassine Wederni, computer science student and front-end developer.', 'معرض أعمال ياسين ودرني، طالب علوم حاسوب ومطوّر واجهات أمامية.'],
    ["Compétences techniques, langues, parcours et centres d'intérêt de Yassine Wederni.", 'Technical skills, languages, background and interests of Yassine Wederni.', 'المهارات التقنية واللغات والمسار الدراسي واهتمامات ياسين ودرني.'],
    ["Les projets réalisés par Yassine Wederni : portfolio, boutique, appli d'étude IA et application CRUD.", 'Projects by Yassine Wederni: portfolio, online store, AI study app and CRUD application.', 'المشاريع التي أنجزها ياسين ودرني: معرض أعمال، متجر إلكتروني، تطبيق دراسة بالذكاء الاصطناعي وتطبيق CRUD.'],
    ['Contacter Yassine Wederni : formulaire, email et ville.', 'Contact Yassine Wederni: form, email and city.', 'تواصل مع ياسين ودرني: نموذج مراسلة، بريد إلكتروني ومدينة.']
  ];

  // Alternative texts of the images
  const ALTS = [
    ['Portrait de Yassine Wederni, lunettes rondes, cheveux bouclés', 'Portrait of Yassine Wederni, round glasses, curly hair', 'صورة شخصية لياسين ودرني بنظارات دائرية وشعر مجعّد'],
    ["Illustration d'une fenêtre de site web avec titre, texte et trois blocs colorés", 'Illustration of a website window with a title, text and three colored blocks', 'رسم توضيحي لنافذة موقع ويب فيها عنوان ونص وثلاث كتل ملوّنة'],
    ["Illustration d'une boutique en ligne avec trois produits et boutons", 'Illustration of an online store with three products and buttons', 'رسم توضيحي لمتجر إلكتروني فيه ثلاثة منتجات وأزرار'],
    ["Illustration d'une conversation avec une intelligence artificielle", 'Illustration of a conversation with an artificial intelligence', 'رسم توضيحي لمحادثة مع الذكاء الاصطناعي'],
    ["Illustration d'un tableau de données avec boutons pour modifier et supprimer", 'Illustration of a data table with edit and delete buttons', 'رسم توضيحي لجدول بيانات فيه أزرار للتعديل والحذف']
  ];

  // Interface texts generated by the script
  const UI = {
    menuOpen:   ['Ouvrir le menu', 'Open menu', 'فتح القائمة'],
    menuClose:  ['Fermer le menu', 'Close menu', 'إغلاق القائمة'],
    toLight:    ['Passer en mode clair', 'Switch to light mode', 'التبديل إلى الوضع الفاتح'],
    toDark:     ['Passer en mode sombre', 'Switch to dark mode', 'التبديل إلى الوضع الداكن'],
    langLabel:  ['Choisir la langue', 'Select language', 'اختيار اللغة'],
    required:   ['Ce champ est obligatoire.', 'This field is required.', 'هذا الحقل مطلوب.'],
    email:      ['Email invalide (exemple : nom@domaine.com).', 'Invalid email (example: name@domain.com).', 'البريد الإلكتروني غير صالح (مثال: name@domain.com).'],
    short:      ['Le message doit contenir au moins 20 caractères.', 'The message must contain at least 20 characters.', 'يجب أن تتكون الرسالة من 20 حرفاً على الأقل.']
  };

  const LANGS = ['fr', 'en', 'ar'];
  const IDX = { fr: 0, en: 1, ar: 2 };

  // Lookup key: simplified spaces, straight apostrophes
  function norm(text) {
    return text.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  }

  function table(list) {
    const map = {};
    list.forEach(function (row) { map[norm(row[0])] = row; });
    return map;
  }
  const textMap = table(ENTRIES);
  const titleMap = table(TITLES);
  const descMap = table(DESCRIPTIONS);
  const altMap = table(ALTS);

  let currentLang = 'fr';
  const originals = new WeakMap(); // node or element -> original (French) text

  window.i18n = {
    ui: function (key) { return UI[key][IDX[currentLang]]; },
    msg: function (key) { return UI[key][IDX[currentLang]]; }
  };

  function translateTextNodes(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script, style, .error')) continue;
      if (!originals.has(node)) {
        if (!node.nodeValue.trim()) continue;
        originals.set(node, node.nodeValue);
      }
      const original = originals.get(node);
      const row = textMap[norm(original)];
      if (!row) continue;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      node.nodeValue = leading + row[IDX[lang]] + trailing;
    }
  }

  function translateAttribute(element, attr, map, lang) {
    const key = attr + ':' + (element.tagName || 'meta');
    let stored = originals.get(element);
    if (!stored) { stored = {}; originals.set(element, stored); }
    if (stored[key] === undefined) stored[key] = element.getAttribute(attr) || '';
    const row = map[norm(stored[key])];
    if (row) element.setAttribute(attr, row[IDX[lang]]);
  }

  function translateHead(lang) {
    // Page title
    if (originals.get(document) === undefined) originals.set(document, document.title);
    const titleRow = titleMap[norm(originals.get(document))];
    if (titleRow) document.title = titleRow[IDX[lang]];

    // Meta description
    const meta = document.querySelector('meta[name="description"]');
    if (meta) translateAttribute(meta, 'content', descMap, lang);
  }

  function renderInterface(lang) {
    // Images
    document.querySelectorAll('img[alt]').forEach(function (img) {
      translateAttribute(img, 'alt', altMap, lang);
    });

    // Navigation
    const nav = document.querySelector('nav[aria-label]');
    if (nav) translateAttribute(nav, 'aria-label', textMap, lang);

    // Menu button
    const menuButton = document.querySelector('#menu-button');
    if (menuButton) {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-label', UI[open ? 'menuClose' : 'menuOpen'][IDX[lang]]);
    }

    // Language select
    const select = document.querySelector('#language-select');
    if (select) select.setAttribute('aria-label', UI.langLabel[IDX[lang]]);

    // Form error messages already on screen
    document.querySelectorAll('.error').forEach(function (zone) {
      if (zone.dataset.errorKey) zone.textContent = UI[zone.dataset.errorKey][IDX[lang]];
    });
  }

  function applyTheme(theme) {
    const themeButton = document.querySelector('#theme-toggle');
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) {}
    if (themeButton) {
      const label = UI[theme === 'dark' ? 'toLight' : 'toDark'][IDX[currentLang]];
      themeButton.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
      themeButton.setAttribute('aria-label', label);
      themeButton.setAttribute('title', label);
    }
  }

  function applyLanguage(language) {
    const lang = LANGS.includes(language) ? language : 'en';
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const select = document.querySelector('#language-select');
    if (select) select.value = lang;

    translateTextNodes(lang);
    translateHead(lang);
    renderInterface(lang);
    applyTheme(document.documentElement.dataset.theme || 'dark');

    try { localStorage.setItem('portfolio-language', lang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    let savedTheme = 'dark';
    let savedLanguage = 'en';
    try {
      savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
      savedLanguage = localStorage.getItem('portfolio-language') || 'en';
    } catch (e) {}

    // The HTML is in French: applyLanguage remembers this original text
    document.documentElement.dataset.theme = savedTheme;
    applyLanguage(savedLanguage);

    const themeButton = document.querySelector('#theme-toggle');
    const languageSelect = document.querySelector('#language-select');

    if (themeButton) {
      themeButton.addEventListener('click', function () {
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      });
    }
    if (languageSelect) {
      languageSelect.addEventListener('change', function () {
        applyLanguage(languageSelect.value);
      });
    }
  });
})();
