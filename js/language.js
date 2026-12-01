

document.addEventListener("DOMContentLoaded", () => {

    const languageButton = document.getElementById("language-switch");

    let currentLanguage = localStorage.getItem("portfolioLanguage") || "es";

    const translations = {

        es: {
            nav: [
                "Sobre mí",
                "Servicios",
                "Portfolio",
                "Contacto"
            ],

            hero: {
                tag: "Traductora EN–ES",
                title: "Traducciones profesionales que conectan ideas, culturas y audiencias.",
                description: "Estudiante de Traducción Pública y egresada de Traducción Audiovisual en la Universidad del Museo Social Argentino. Ayudo a transformar contenidos en textos naturales, claros y culturalmente relevantes para nuevas audiencias.",
                buttons: ["Ver portfolio", "Contacto"]
            },

            about: {
                title: "Sobre mí",
                description: "Mi nombre es Katharina Tomasello. Soy estudiante de Traducción Pública de Inglés y egresada de la tecnicatura de Traducción Audiovisual en la Universidad del Museo Social Argentino. Poseo experiencia en diversas áreas de traducción, sin embargo, me interesa especialmente la traducción de contenidos audiovisuales, digitales y de entretenimiento. Sostengo el objetivo de crear textos naturales que conecten con nuevas audiencias sin perder la intención del mensaje original."
            },

            services: {
                title: "Servicios",
                cards: [
                    {
                        title: "Traducción audiovisual",
                        description: "Subtitulado y adaptación de contenidos audiovisuales."
                    },
                    {
                        title: "Traducción de contenidos digitales",
                        description: "Marketing, comunicación y materiales multimedia."
                    },
                    {
                        title: "Localización de videojuegos",
                        description: "Traducción de contenidos orientados al sector gaming."
                    },
                    {
                        title: "Traducción técnico-científica",
                        description: "Traducción de textos de ciencia aplicada, tecnología, industria e investigación académica."
                    },
                    {
                        title: "Revisión Lingüística",
                        description: "Corrección y edición de textos en español."
                    }
                ]
            },

            portfolio: {
                title: "Portfolio",
                cards: [
                    "Traducción Audiovisual",
                    "Marketing y Comunicación",
                    "Localización de videojuegos",
                    "Técnico-científica"
                ],
                link: "Ver proyectos"
            },

            tools: {
                title: "Herramientas"
            },

            contact: {
                title: "Contacto",
                buttons: [
                    "Email",
                    "WhatsApp",
                    "LinkedIn",
                    "Instagram"
                ]
            },

            footer: {
                brand: {
                    subtitle: "Traductora EN–ES",
                    description: "Traducción y adaptación de contenidos para conectar idiomas, culturas y audiencias."
                },

                services: [
                    "Servicios",
                    "Traducción audiovisual",
                    "Contenidos digitales",
                    "Localización de videojuegos",
                    "Revisión lingüística",
                    "Traducción técnico-científica"
                ],

                portfolio: [
                    "Portfolio",
                    "Sobre mí",
                    "Proyectos",
                    "Contacto"
                ],

                contact: {
                    title: "Contacto",
                    email: "✉ tomasellokatharina@gmail.com",
                    whatsapp: "☏ WhatsApp",
                    location: "Buenos Aires, Argentina. Ofreciendo traducciones para todo el mundo."
                },

                bottom: [
                    "© 2026 Katharina Gala Tomasello",
                    "Traductora English-Español · Buenos Aires, Argentina"
                ]
            }
        },

        en: {
            nav: [
                "About",
                "Services",
                "Portfolio",
                "Contact"
            ],

            hero: {
                tag: "English–Spanish Translator",
                title: "Professional translations that connect ideas, cultures and audiences.",
                description: "Public Translation student and graduate of the Audiovisual Translation program at Universidad del Museo Social Argentino. I help transform content into natural, clear and culturally relevant texts for new audiences.",
                buttons: ["View portfolio", "Contact me"]
            },

            about: {
                title: "About me",
                description: "My name is Katharina Tomasello. I am currently pursuing a degree in Public Translation (English) and hold a technical degree in Audiovisual Translation from Universidad del Museo Social Argentino. I have experience across different areas of translation, with a particular interest in audiovisual, digital and entertainment content. My goal is to create natural-sounding texts that connect with new audiences while preserving the original message and intent."
            },

            services: {
                title: "Services",
                cards: [
                    {
                        title: "Audiovisual Translation",
                        description: "Subtitling and adaptation of audiovisual content."
                    },
                    {
                        title: "Digital Content Translation",
                        description: "Marketing, communications and multimedia materials."
                    },
                    {
                        title: "Video Game Localization",
                        description: "Translation and adaptation of content for the gaming industry."
                    },
                    {
                        title: "Technical and Scientific Translation",
                        description: "Translation of texts related to applied science, technology, industry and academic research."
                    },
                    {
                        title: "Proofreading and Editing",
                        description: "Spanish-language proofreading, editing and revision."
                    }
                ]
            },

            portfolio: {
                title: "Portfolio",
                cards: [
                    "Audiovisual Translation",
                    "Marketing and Communications",
                    "Video Game Localization",
                    "Technical and Scientific Translation"
                ],
                link: "View projects"
            },

            tools: {
                title: "Tools"
            },

            contact: {
                title: "Get in touch",
                buttons: [
                    "Email",
                    "WhatsApp",
                    "LinkedIn",
                    "Instagram"
                ]
            },

            footer: {
                brand: {
                    subtitle: "English–Spanish Translator",
                    description: "Translation and content adaptation to connect languages, cultures and audiences."
                },

                services: [
                    "Services",
                    "Audiovisual Translation",
                    "Digital Content Translation",
                    "Video Game Localization",
                    "Proofreading and Editing",
                    "Technical and Scientific Translation"
                ],

                portfolio: [
                    "Portfolio",
                    "About me",
                    "Projects",
                    "Contact"
                ],

                contact: {
                    title: "Contact",
                    email: "✉ tomasellokatharina@gmail.com",
                    whatsapp: "☏ WhatsApp",
                    location: "Buenos Aires, Argentina. Providing translation services worldwide."
                },

                bottom: [
                    "© 2026 Katharina Gala Tomasello",
                    "English–Spanish Translator · Buenos Aires, Argentina"
                ]
            }
        }
    };


    function setText(selector, text) {
        const element = document.querySelector(selector);
        if (element) element.textContent = text;
    }

    function setList(selector, values) {
        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {
            if (values[index] !== undefined) {
                element.textContent = values[index];
            }
        });
    }


    function updateLanguage(language) {

        const t = translations[language];

        // DOCUMENT
        document.documentElement.lang = language;

        // HEADER
        setList(".header nav a", t.nav);

        // HERO
        setText(".hero-tag", t.hero.tag);
        setText(".hero h1", t.hero.title);
        setText(".hero-content > p", t.hero.description);
        setList(".hero-buttons a", t.hero.buttons);

        // ABOUT
        setText("#about h2", t.about.title);
        setText("#about p", t.about.description);

        // SERVICES
        setText("#services h2", t.services.title);

        const serviceCards = document.querySelectorAll("#services .card");

        serviceCards.forEach((card, index) => {
            const data = t.services.cards[index];
            if (!data) return;

            setTextFromElement(card, "h3", data.title);
            setTextFromElement(card, "p", data.description);
        });

        // PORTFOLIO
        setText("#portfolio h2", t.portfolio.title);

        const portfolioCards = document.querySelectorAll("#portfolio .card");

        portfolioCards.forEach((card, index) => {
            if (!t.portfolio.cards[index]) return;

            setTextFromElement(card, "h3", t.portfolio.cards[index]);
            setTextFromElement(card, "p", t.portfolio.link);
        });

        // TOOLS
        const sections = document.querySelectorAll("body > section.section");
        if (sections[3]) {
            setTextFromElement(sections[3], "h2", t.tools.title);
        }

        // CONTACT
        setText("#contact h2", t.contact.title);
        setList("#contact .contact-buttons a", t.contact.buttons);

        // FOOTER - BRAND
        setText(".footer-brand span", t.footer.brand.subtitle);
        setText(".footer-brand p", t.footer.brand.description);

        // FOOTER - SERVICES
        const footerServiceLinks = document.querySelectorAll(
            ".footer-content > .footer-column:nth-child(2) a"
        );

        const serviceFooterTexts = t.footer.services.slice(1);

        footerServiceLinks.forEach((link, index) => {
            if (serviceFooterTexts[index]) {
                link.textContent = serviceFooterTexts[index];
            }
        });

        setText(
            ".footer-content > .footer-column:nth-child(2) h3",
            t.footer.services[0]
        );

        // FOOTER - PORTFOLIO
        const footerPortfolioLinks = document.querySelectorAll(
            ".footer-content > .footer-column:nth-child(3) a"
        );

        footerPortfolioLinks.forEach((link, index) => {
            if (t.footer.portfolio[index + 1]) {
                link.textContent = t.footer.portfolio[index + 1];
            }
        });

        setText(
            ".footer-content > .footer-column:nth-child(3) h3",
            t.footer.portfolio[0]
        );

        // FOOTER - CONTACT
        setText(".footer-contact h3", t.footer.contact.title);

        const footerContactLinks = document.querySelectorAll(
            ".footer-contact > a:not(.footer-instagram)"
        );

        if (footerContactLinks[0]) {
            footerContactLinks[0].textContent = t.footer.contact.email;
        }

        if (footerContactLinks[1]) {
            footerContactLinks[1].textContent = t.footer.contact.whatsapp;
        }

        setText(".footer-contact p", t.footer.contact.location);

        // FOOTER - COPYRIGHT
        setList(".footer-bottom span", t.footer.bottom);

        // LANGUAGE BUTTON
        if (languageButton) {
            languageButton.setAttribute(
                "aria-label",
                language === "es" ? "Switch to English" : "Cambiar a español"
            );
        }

        localStorage.setItem("portfolioLanguage", language);

        currentLanguage = language;
    }


    function setTextFromElement(parent, selector, text) {
        const element = parent.querySelector(selector);
        if (element) element.textContent = text;
    }


    // LANGUAGE SWITCH
    if (languageButton) {
        languageButton.addEventListener("click", () => {
            const newLanguage = currentLanguage === "es" ? "en" : "es";
            updateLanguage(newLanguage);
        });
    }

    // INITIAL LANGUAGE
    updateLanguage(currentLanguage);

});
