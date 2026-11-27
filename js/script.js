// ==========================================================
// PORTFOLIO DE YASSINE WEDERNI - script.js
// Contenu :
//   1. Écran de chargement
//   2. Menu hamburger (interaction personnalisée)
//   3. Animations d'apparition au défilement
//   4. Lueur qui suit la souris sur les cartes
//   5. Validation du formulaire de contact
// ==========================================================

// On prévient le CSS que le JavaScript fonctionne (classe "js" sur <html>)
document.documentElement.classList.add('js');

// Tout le code attend que la page HTML soit lue
document.addEventListener('DOMContentLoaded', function () {


  // ---------- 1. ÉCRAN DE CHARGEMENT ----------
  // L'écran disparaît quand deux conditions sont remplies :
  // - le délai minimum est passé (pour voir l'animation)
  // - la page est complètement chargée

  const ecranChargement = document.querySelector('#chargement');
  let delaiTermine = false;
  let pageChargee = false;

  function masquerChargement() {
    if (delaiTermine && pageChargee) {
      ecranChargement.classList.add('termine');
      lancerApparitions(); // les animations démarrent quand l'écran disparaît
    }
  }

  setTimeout(function () {
    delaiTermine = true;
    masquerChargement();
  }, 1300);

  if (document.readyState === 'complete') {
    pageChargee = true;
    masquerChargement();
  } else {
    window.addEventListener('load', function () {
      pageChargee = true;
      masquerChargement();
    });
  }


  // ---------- 2. MENU HAMBURGER ----------
  // Sur mobile, le menu est caché. Le bouton l'ouvre et le ferme.

  const boutonMenu = document.querySelector('#menu-bouton');
  const menu = document.querySelector('#menu');

  // Ouvre (true) ou ferme (false) le menu
  function changerMenu(ouvrir) {
    menu.classList.toggle('ouvert', ouvrir);
    boutonMenu.setAttribute('aria-expanded', ouvrir);
    boutonMenu.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  // Clic sur le bouton : on inverse l'état du menu
  boutonMenu.addEventListener('click', function () {
    const estOuvert = menu.classList.contains('ouvert');
    changerMenu(!estOuvert);
  });

  // Clic sur un lien du menu : on referme le menu
  menu.querySelectorAll('a').forEach(function (lien) {
    lien.addEventListener('click', function () {
      changerMenu(false);
    });
  });

  // Touche Échap : on referme le menu
  document.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'Escape') {
      changerMenu(false);
    }
  });


  // ---------- 3. ANIMATIONS D'APPARITION ----------
  // Chaque élément avec la classe "apparait" reçoit la classe "visible"
  // quand il entre dans l'écran. Le CSS fait ensuite l'animation.

  function lancerApparitions() {
    const elements = document.querySelectorAll('.apparait');

    // Si le navigateur est trop ancien : on affiche tout directement
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (element) {
        element.classList.add('visible');
      });
      return;
    }

    const observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add('visible');
          observateur.unobserve(entree.target); // une seule fois par élément
        }
      });
    }, { threshold: 0.15 });

    elements.forEach(function (element) {
      observateur.observe(element);
    });
  }


  // ---------- 4. LUEUR SUR LES CARTES ----------
  // On enregistre la position de la souris dans les variables CSS --x et --y

  document.querySelectorAll('.carte').forEach(function (carte) {
    carte.addEventListener('mousemove', function (evenement) {
      const zone = carte.getBoundingClientRect();
      carte.style.setProperty('--x', (evenement.clientX - zone.left) + 'px');
      carte.style.setProperty('--y', (evenement.clientY - zone.top) + 'px');
    });
  });


  // ---------- 5. VALIDATION DU FORMULAIRE DE CONTACT ----------
  // Ce code ne fait rien sur les pages qui n'ont pas de formulaire.

  const formulaire = document.querySelector('#formulaire-contact');

  if (formulaire) {
    const messageSucces = document.querySelector('#message-succes');
    const champs = formulaire.querySelectorAll('input, select, textarea');

    // Format d'email : texte@texte.texte
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Affiche (ou efface) le message d'erreur sous un champ
    function afficherErreur(champ, message) {
      const zoneErreur = document.querySelector('#erreur-' + champ.id);
      zoneErreur.textContent = message;
      // La classe "invalide" colore la bordure en rouge
      champ.parentElement.classList.toggle('invalide', message !== '');
    }

    // Vérifie un champ. Renvoie true si le champ est correct.
    function verifierChamp(champ) {
      const valeur = champ.value.trim();
      let message = '';

      if (valeur === '') {
        message = document.documentElement.lang === 'en' ? 'This field is required.' : 'Ce champ est obligatoire.';
      } else if (champ.id === 'email' && !formatEmail.test(valeur)) {
        message = document.documentElement.lang === 'en' ? 'Invalid email (example: name@domain.com).' : 'Email invalide (exemple : nom@domaine.com).';
      } else if (champ.id === 'message' && valeur.length < 20) {
        message = document.documentElement.lang === 'en' ? 'The message must contain at least 20 characters.' : 'Le message doit contenir au moins 20 caractères.';
      }

      afficherErreur(champ, message);
      return message === '';
    }

    // Quand on corrige un champ en erreur, on le revérifie tout de suite
    champs.forEach(function (champ) {
      champ.addEventListener('input', function () {
        if (champ.parentElement.classList.contains('invalide')) {
          verifierChamp(champ);
        }
      });
    });

    // Envoi du formulaire
    formulaire.addEventListener('submit', function (evenement) {
      evenement.preventDefault(); // on empêche l'envoi réel de la page

      let toutEstValide = true;

      // On vérifie tous les champs pour afficher toutes les erreurs d'un coup
      champs.forEach(function (champ) {
        if (!verifierChamp(champ)) {
          toutEstValide = false;
        }
      });

      if (toutEstValide) {
        messageSucces.hidden = false; // affiche la confirmation
        formulaire.reset();           // vide le formulaire
      } else {
        messageSucces.hidden = true;
      }
    });
  }

});


document.addEventListener('DOMContentLoaded', function () {
  const themeButton = document.querySelector('#theme-toggle');
  const languageSelect = document.querySelector('#language-select');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  const savedLanguage = localStorage.getItem('portfolio-language') || 'en';

  const translations = {
    'Accueil':'Home','Compétences':'Skills','Réalisations':'Projects','Contact':'Contact',
    'Disponible pour des projets et des stages':'Available for projects and internships',
    'Étudiant en informatique, développeur front-end passionné.':'Computer science student and passionate front-end developer.',
    "Je suis Yassine, étudiant en informatique en Tunisie. Je me suis formé seul au développement web avec HTML, CSS, JavaScript et React. J'aime créer des interfaces claires, rapides et élégantes. Je cherche des projets et un stage pour continuer à progresser.":'I am Yassine, a computer science student in Tunisia. I taught myself web development with HTML, CSS, JavaScript and React. I enjoy creating clear, fast and elegant interfaces. I am looking for projects and an internship to keep improving.',
    'Voir mes projets':'View my projects','Dernières réalisations':'Latest projects',
    "Un aperçu de ce que j'ai construit ces derniers mois.":'A look at what I have built over the past few months.',
    'Mon site vitrine, conçu en HTML, CSS et JavaScript.':'My personal website, built with HTML, CSS and JavaScript.',
    'Une boutique en ligne avec un catalogue de produits.':'An online store with a product catalog.',
    'Une application qui permet d’organiser les tâches et de suivre les objectifs quotidiens.':'An application to organize tasks and track daily goals.',
    "Une application qui permet d'organiser les tâches et de suivre les objectifs quotidiens.":'An application to organize tasks and track daily goals.',
    'Disponible pour des projets et des stages':'Available for projects and internships',
    'Médenine, Tunisie':'Medenine, Tunisia',
    'Chargement':'Loading','Compétences & Parcours':'Skills & Background',
    "Ce que je sais faire, les langues que je parle et le chemin que j'ai suivi.":'What I can do, the languages I speak and the path I have followed.',
    'Compétences techniques':'Technical skills','Compétences transversales':'Soft skills',
    'Langues parlées':'Languages','Parcours':'Education & Experience','Centres d’intérêt':'Interests',
    'Centres d\'intérêt':'Interests','Autonomie : je me suis formé seul':'Self-learning',
    'Travail en équipe':'Teamwork','Résolution de problèmes':'Problem solving','Créativité':'Creativity',
    'Français (B1)':'French (B1)','Anglais (B1)':'English (B1)','Espagnol (A1)':'Spanish (A1)',
    'Baccalauréat, section informatique':'High School Diploma, Computer Science',
    'Mathématiques, algorithmique et sciences et technologies de l’informatique.':'Mathematics, algorithms, and computer science and technology.',
    "Mathématiques, algorithmique et sciences et technologies de l'informatique.":'Mathematics, algorithms, and computer science and technology.',
    'Licence en informatique, ISIMA':'Bachelor’s Degree in Computer Science, ISIMA',
    'Première année : développement web, algorithmique et bases de l’informatique.':'First year: web development, algorithms and computer science fundamentals.',
    'Première année : développement web, algorithmique et bases de l\'informatique.':'First year: web development, algorithms and computer science fundamentals.',
    'Autoformation':'Self-learning','Développeur front-end autodidacte':'Self-taught Front-End Developer',
    'Cours vidéo sur HTML, CSS, JavaScript, Tailwind et React, puis premiers projets personnels.':'Video courses on HTML, CSS, JavaScript, Tailwind and React, followed by first personal projects.',
    'Développement web':'Web development','Design d’interfaces':'Interface design','Design d\'interfaces':'Interface design',
    'Robotique':'Robotics','Intelligence artificielle':'Artificial intelligence',
    'Réalisations':'Projects','Mes projets : ce que j’ai construit, pourquoi et avec quels outils.':'My projects: what I built, why I built them and which tools I used.',
    "Mes projets : ce que j'ai construit, pourquoi et avec quels outils.":'My projects: what I built, why I built them and which tools I used.',
    'Portfolio personnel':'Personal portfolio','Boutique e-commerce':'E-commerce store','Application CRUD':'CRUD application',
    'Contexte :':'Context:','Objectif :':'Objective:','Mon rôle :':'My role:',
    'Projet de cours de développement web.':'Web development course project.',
    'Présenter mon profil, mes compétences et mes projets.':'Present my profile, skills and projects.',
    'Conception, design et code en entier.':'Full design and development.',
    'Projet personnel pour apprendre.':'Personal learning project.',
    'Créer une boutique en ligne avec un catalogue de produits.':'Build an online store with a product catalog.',
    'Conception de l’interface et développement.':'Interface design and development.',
    'Conception de l\'interface et développement.':'Interface design and development.',
    'Besoin d’une application simple pour organiser les tâches quotidiennes.':'A need for a simple application to organize daily tasks.',
    'Besoin d\'une application simple pour organiser les tâches quotidiennes.':'A need for a simple application to organize daily tasks.',
    'Faciliter la gestion des tâches, suivre leur progression et améliorer la productivité.':'Make it easier to manage tasks, track progress and improve productivity.',
    'Concevoir et développer une interface web intuitive permettant d’ajouter, modifier, supprimer et marquer les tâches comme terminées.':'Design and develop an intuitive web interface to add, edit, delete and mark tasks as completed.',
    'Concevoir et développer une interface web intuitive permettant d\'ajouter, modifier, supprimer et marquer les tâches comme terminées.':'Design and develop an intuitive web interface to add, edit, delete and mark tasks as completed.',
    'Projet pour apprendre la gestion de données.':'A project to learn data management.',
    'Créer, lire, modifier et supprimer des éléments dans une liste.':'Create, read, update and delete items in a list.',
    'Conception et développement.':'Design and development.',
    'Date : ':'Date: ',
    'Une question, un projet ou une proposition de stage ? Écris-moi.':'A question, a project or an internship opportunity? Get in touch.',
    'Écris-moi':'Get in touch','Nom':'Last name','Prénom':'First name','Objet':'Subject',
    'Choisis un objet':'Choose a subject','Proposition de stage':'Internship opportunity',
    'Proposition de projet':'Project proposal','Question':'Question','Autre':'Other',
    'Message':'Message','Envoyer':'Send','Message envoyé ! Merci, je te réponds bientôt.':'Message sent! Thank you, I will get back to you soon.',
    'Coordonnées':'Contact details','Ville':'City','Réseaux':'Social media',
    'Médenine, Tunisie':'Medenine, Tunisia','Retour en haut':'Back to top',
    'Un projet en tête ?':'Have a project in mind?','Parlons-en. Je réponds à tous les messages.':'Let’s talk. I reply to every message.',
    'Me contacter':'Contact me','Voir le projet':'View project',
    'Développeur front-end':'Front-End Developer',
    'Ce champ est obligatoire.':'This field is required.',
    'Email invalide (exemple : nom@domaine.com).':'Invalid email (example: name@domain.com).',
    'Le message doit contenir au moins 20 caractères.':'The message must contain at least 20 characters.'
  };

  const arabicTranslations = {
    'Accueil':'الرئيسية','Compétences':'المهارات','Réalisations':'المشاريع','Contact':'اتصل بي',
    'Disponible pour des projets et des stages':'متاح للمشاريع والتدريب',
    'Étudiant en informatique, développeur front-end passionné.':'طالب علوم حاسوب ومطوّر واجهات أمامية شغوف.',
    'Voir mes projets':'استعرض مشاريعي','Dernières réalisations':'أحدث المشاريع',
    'Compétences & Parcours':'المهارات والمسار','Compétences techniques':'المهارات التقنية',
    'Compétences transversales':'المهارات الشخصية','Langues parlées':'اللغات',
    'Parcours':'التعليم والخبرة','Centres d’intérêt':'الاهتمامات',"Centres d'intérêt":'الاهتمامات',
    'Travail en équipe':'العمل الجماعي','Résolution de problèmes':'حل المشكلات','Créativité':'الإبداع',
    'Autoformation':'التعلم الذاتي','Développeur front-end autodidacte':'مطوّر واجهات أمامية بالتعلم الذاتي',
    'Développement web':'تطوير الويب','Design d’interfaces':'تصميم الواجهات',"Design d'interfaces":'تصميم الواجهات',
    'Robotique':'الروبوتات','Intelligence artificielle':'الذكاء الاصطناعي',
    'Réalisations':'المشاريع','Portfolio personnel':'معرض أعمال شخصي',
    'Boutique e-commerce':'متجر إلكتروني','Application CRUD':'تطبيق إدارة البيانات',
    'Contexte :':'السياق:','Objectif :':'الهدف:','Mon rôle :':'دوري:',
    'Me contacter':'تواصل معي','Voir le projet':'عرض المشروع',
    'Développeur front-end':'مطوّر واجهات أمامية',
    'Nom':'اللقب','Prénom':'الاسم','Objet':'الموضوع','Choisis un objet':'اختر موضوعاً',
    'Proposition de stage':'فرصة تدريب','Proposition de projet':'اقتراح مشروع',
    'Question':'سؤال','Autre':'أخرى','Message':'الرسالة','Envoyer':'إرسال',
    'Message envoyé ! Merci, je te réponds bientôt.':'تم إرسال الرسالة! شكراً، سأرد عليك قريباً.',
    'Coordonnées':'معلومات التواصل','Ville':'المدينة','Réseaux':'وسائل التواصل',
    'Médenine, Tunisie':'مدنين، تونس','Retour en haut':'العودة إلى الأعلى',
    'Un projet en tête ?':'هل لديك مشروع؟','Écris-moi':'راسلني',
    'Une question, un projet ou une proposition de stage ? Écris-moi.':'هل لديك سؤال أو مشروع أو فرصة تدريب؟ راسلني.',
    'Chargement':'جارٍ التحميل','Date : ':'التاريخ: ',
    'Ce champ est obligatoire.':'هذا الحقل مطلوب.',
    'Email invalide (exemple : nom@domaine.com).':'البريد الإلكتروني غير صالح (مثال: name@domain.com).',
    'Le message doit contenir au moins 20 caractères.':'يجب أن تتكون الرسالة من 20 حرفاً على الأقل.'
  };

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    if (themeButton) {
      themeButton.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
      themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      themeButton.setAttribute('title', theme === 'dark' ? 'Light mode' : 'Dark mode');
    }
  }

  function applyLanguage(language) {
    const lang = ['en', 'fr', 'ar'].includes(language) ? language : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (languageSelect) languageSelect.value = lang;

    const englishToFrench = Object.fromEntries(Object.entries(translations).map(([fr, en]) => [en, fr]));
    const englishToArabic = Object.fromEntries(
      Object.entries(translations).map(([fr, en]) => [en, arabicTranslations[fr] || en])
    );

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const original = node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed) continue;
      const normalized = trimmed.replace(/\s+/g, ' ');

      let frenchKey = translations[trimmed] !== undefined ? trimmed
        : translations[normalized] !== undefined ? normalized
        : englishToFrench[trimmed] || englishToFrench[normalized]
        || Object.keys(arabicTranslations).find(key => arabicTranslations[key] === trimmed || arabicTranslations[key] === normalized);

      let translated = trimmed;
      if (lang === 'fr') {
        translated = frenchKey || trimmed;
      } else if (lang === 'en') {
        translated = frenchKey ? (translations[frenchKey] || frenchKey) : trimmed;
      } else if (lang === 'ar') {
        translated = frenchKey ? (arabicTranslations[frenchKey] || translations[frenchKey] || frenchKey) : trimmed;
      }

      if (translated !== trimmed) {
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translated + trailing;
      }
    }

    const titleMap = {
      'Yassine Wederni - Portfolio': 'Yassine Wederni - Portfolio',
      'Compétences et parcours - Yassine Wederni': 'Skills and Background - Yassine Wederni',
      'Réalisations - Yassine Wederni': 'Projects - Yassine Wederni',
      'Contact - Yassine Wederni': 'Contact - Yassine Wederni'
    };
    const englishTitle = titleMap[document.title] || document.title;
    if (lang === 'en') {
      document.title = englishTitle;
    } else if (lang === 'fr') {
      const frenchTitle = Object.keys(titleMap).find(key => titleMap[key] === englishTitle);
      if (frenchTitle) document.title = frenchTitle;
    } else {
      document.title = ({
        'Yassine Wederni - Portfolio': 'ياسين ودرني - معرض الأعمال',
        'Skills and Background - Yassine Wederni': 'المهارات والمسار - ياسين ودرني',
        'Projects - Yassine Wederni': 'المشاريع - ياسين ودرني',
        'Contact - Yassine Wederni': 'اتصل بي - ياسين ودرني'
      })[englishTitle] || englishTitle;
    }

    const firstOption = document.querySelector('#objet option');
    if (firstOption) {
      firstOption.textContent = lang === 'en' ? 'Choose a subject' : lang === 'ar' ? 'اختر موضوعاً' : 'Choisis un objet';
    }

    localStorage.setItem('portfolio-language', lang);
  }

  applyTheme(savedTheme);
  applyLanguage(savedLanguage);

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
