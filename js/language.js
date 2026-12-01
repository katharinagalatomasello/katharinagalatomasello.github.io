

const translations = {
  es: {
    heroTag: "Traductora EN–ES",
    heroTitle: "Traducciones que conectan ideas, culturas y audiencias.",
    heroText: "Estudiante de Traducción Pública y egresada de Traducción Audiovisual. Ayudo a transformar contenidos en textos naturales, claros y culturalmente relevantes para nuevas audiencias.",
    portfolioButton: "Ver portfolio",
    contactButton: "Contacto",

    aboutTitle: "Sobre mí",
    aboutText: "Soy estudiante de Traducción Pública de Inglés y egresada de la tecnicatura de Traducción Audiovisual. Me interesa especialmente la traducción de contenidos audiovisuales, digitales y de entretenimiento, con el objetivo de crear textos naturales que conecten con nuevas audiencias sin perder la intención del mensaje original.",

    servicesTitle: "Servicios",
    serviceTitles: [
      "Traducción Audiovisual",
      "Contenidos Digitales",
      "Videojuegos",
      "Revisión Lingüística"
    ],
    serviceTexts: [
      "Subtitulado y adaptación de contenidos audiovisuales.",
      "Marketing, comunicación y materiales multimedia.",
      "Traducción de contenidos orientados al sector gaming.",
      "Corrección y edición de textos en español."
    ],

    portfolioTitle: "Portfolio",
    portfolioTitles: [
      "Traducción Audiovisual",
      "Marketing y Comunicación",
      "Videojuegos"
    ],
    portfolioLinks: [
      "Ver proyectos",
      "Ver proyectos",
      "Ver proyectos"
    ],

    toolsTitle: "Herramientas",

    contactTitle: "Contacto",
    contactButtons: [
      "Email",
      "WhatsApp",
      "LinkedIn",
      "Instagram"
    ],

    footerTagline: "Traductora EN–ES",
    footerDescription: "Traducción y adaptación de contenidos para conectar idiomas, culturas y audiencias.",
    footerHeadings: [
      "Servicios",
      "Portfolio",
      "Contacto"
    ],
    footerServices: [
      "Traducción audiovisual",
      "Contenidos digitales",
      "Videojuegos y entretenimiento",
      "Revisión lingüística"
    ],
    footerPortfolio: [
      "Sobre mí",
      "Proyectos",
      "Contacto"
    ],
    footerEmail: "✉ tomasellokatharina@gmail.com",
    footerWhatsApp: "☏ WhatsApp",
    footerLocation: "Buenos Aires, Argentina",
    copyright: "© 2026 Katharina Gala Tomasello",
    footerBottom: "Traductora EN–ES · Buenos Aires, Argentina"
  },

  en: {
    heroTag: "EN–ES Translator",
    heroTitle: "Translations that connect ideas, cultures and audiences.",
    heroText: "Public Translation student and Audiovisual Translation graduate. I help transform content into natural, clear and culturally relevant texts for new audiences.",
    portfolioButton: "View portfolio",
    contactButton: "Contact me",

    aboutTitle: "About me",
    aboutText: "I am currently studying for a degree in Public Translation (English) and have graduated from a technical program in Audiovisual Translation. I am particularly interested in translating audiovisual, digital and entertainment content, creating natural-sounding texts that connect with new audiences while preserving the original message and intent.",

    servicesTitle: "Services",
    serviceTitles: [
      "Audiovisual Translation",
      "Digital Content",
      "Video Games",
      "Proofreading & Editing"
    ],
    serviceTexts: [
      "Subtitling and adaptation of audiovisual content.",
      "Marketing, communications and multimedia materials.",
      "Translation of content for the gaming industry.",
      "Proofreading and editing of Spanish texts."
    ],

    portfolioTitle: "Portfolio",
    portfolioTitles: [
      "Audiovisual Translation",
      "Marketing & Communications",
      "Video Games"
    ],
    portfolioLinks: [
      "View projects",
      "View projects",
      "View projects"
    ],

    toolsTitle: "Tools",

    contactTitle: "Get in touch",
    contactButtons: [
      "Email",
      "WhatsApp",
      "LinkedIn",
      "Instagram"
    ],

    footerTagline: "EN–ES Translator",
    footerDescription: "Translation and content adaptation to connect languages, cultures and audiences.",
    footerHeadings: [
      "Services",
      "Portfolio",
      "Contact"
    ],
    footerServices: [
      "Audiovisual translation",
      "Digital content",
      "Video games & entertainment",
      "Proofreading & editing"
    ],
    footerPortfolio: [
      "About me",
      "Projects",
      "Contact"
    ],
    footerEmail: "✉ tomasellokatharina@gmail.com",
    footerWhatsApp: "☏ WhatsApp",
    footerLocation: "Buenos Aires, Argentina",
    copyright: "© 2026 Katharina Gala Tomasello",
    footerBottom: "EN–ES Translator · Buenos Aires, Argentina"
  }
};

let currentLanguage = "es";

function setTexts(selector, values) {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element, index) => {
    if (values[index] !== undefined) {
      element.textContent = values[index];
    }
  });
}

function changeLanguage() {
  currentLanguage = currentLanguage === "es" ? "en" : "es";

  const t = translations[currentLanguage];

  // HERO
  setTexts(".hero-tag", [t.heroTag]);
  setTexts(".hero h1", [t.heroTitle]);
  setTexts(".hero p", [t.heroText]);
  setTexts(".hero-buttons .btn-primary", [t.portfolioButton]);
  setTexts(".hero-buttons .btn-secondary", [t.contactButton]);

  // ABOUT
  setTexts("#about h2", [t.aboutTitle]);
  setTexts("#about p", [t.aboutText]);

  // SERVICES
  setTexts("#services h2", [t.servicesTitle]);
  setTexts("#services .card h3", t.serviceTitles);
  setTexts("#services .card p", t.serviceTexts);

  // PORTFOLIO
  setTexts("#portfolio h2", [t.portfolioTitle]);
  setTexts("#portfolio .card h3", t.portfolioTitles);
  setTexts("#portfolio .card p", t.portfolioLinks);

  // TOOLS
  setTexts("body > .section:not(#about):not(#services):not(#portfolio):not(#contact) h2", [t.toolsTitle]);

  // CONTACT
  setTexts("#contact h2", [t.contactTitle]);
  setTexts("#contact .contact-buttons a", t.contactButtons);

  // FOOTER
  setTexts(".footer-brand span", [t.footerTagline]);
  setTexts(".footer-brand p", [t.footerDescription]);

  setTexts(".footer-column h3", t.footerHeadings);

  setTexts(".footer-column:nth-child(2) a", t.footerServices);
  setTexts(".footer-column:nth-child(3) a", t.footerPortfolio);

  setTexts(".footer-contact a:not(.footer-instagram)", [
    t.footerEmail,
    t.footerWhatsApp
  ]);

  setTexts(".footer-contact p", [t.footerLocation]);

  setTexts(".footer-bottom span", [
    t.copyright,
    t.footerBottom
  ]);

  // PAGE LANGUAGE
  document.documentElement.lang = currentLanguage;

  // BUTTON
  document.getElementById("language-switch").textContent =
    currentLanguage === "es" ? "ES | EN" : "EN | ES";
}

// Connect the button
document
  .getElementById("language-switch")
  .addEventListener("click", changeLanguage);
