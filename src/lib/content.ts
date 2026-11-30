export type Lang = "FR" | "EN" | "RU";
export const LANGS: Lang[] = ["FR", "EN", "RU"];

const fr = {
  ui: { chapter: "Chapitre", theme: "Changer de thème", status: "En cours", visit: "Voir le site", soon: "En développement", video: "Animation Blender à venir" },
  nav: { home: "Accueil", roots: "Racines", learning: "Formation", skills: "Compétences", projects: "Projets", future: "Demain", contact: "Contact" },
  hero: {
    name: "Joyce Clay Amagnon",
    role: "Développeur fullstack, analyste-programmeur, futur ingénieur LLM.",
    line1: "Je construis des logiciels qui servent vraiment à ceux qui les utilisent.",
    line2: "Laisse-moi te raconter comment j'en suis arrivé là.",
    cta: "Commencer l'histoire",
    scroll: "Fais défiler",
  },
  roots: {
    title: "D'où je viens",
    intro: "Tout commence à Parakou, au Bénin.",
    p: [
      "Mon père et plusieurs de mes aînés travaillaient dans la tech. J'ai grandi avec une idée simple : un ordinateur sert d'abord à construire.",
      "Après un bac scientifique au collège Les Hibiscus, j'ai choisi l'informatique : trois ans de systèmes informatiques et logiciels, des sites web, des applications mobiles, du montage vidéo. Le web est vite devenu mon terrain de jeu.",
      "Dès la deuxième année, je livrais des sites complets. Depuis, je cherche une seule chose : des outils qui marchent pour les gens.",
    ],
    facts: [
      { k: "Origine", v: "Bénin (+229)" },
      { k: "Route", v: "Parakou, Cotonou, puis Voronezh" },
      { k: "Aujourd'hui", v: "Voronezh, Russie" },
    ],
  },
  learning: {
    title: "Apprendre, puis livrer",
    intro: "Les études m'ont donné les bases. Les premiers clients m'ont donné le métier.",
    studies: "Études",
    missions: "Premières missions",
    study: [
      { when: "2021 – 2024", title: "Licence en systèmes informatiques et logiciels", place: "Les Cours Sonou, Parakou", text: "Mention Bien (14,92/20). Mémoire sur un système d'accréditation des observateurs électoraux." },
      { when: "2021 – 2024", title: "Licence en sociologie-anthropologie", place: "Université de Parakou", text: "Comprendre les gens avant de coder pour eux." },
      { when: "2025 – aujourd'hui", title: "Master en informatique appliquée", place: "VGUIT, Voronezh", text: "Analyse de données et conception de systèmes d'information." },
    ],
    mission: [
      { when: "2021", title: "Stage WordPress", place: "Etrilabs Bénin", text: "Premiers sites clients et premières méthodes de travail." },
      { when: "2022", title: "Développeur fullstack freelance", place: "DKC Group SARL", text: "Plateforme interne Laravel et MySQL : environ 40 % de temps de traitement en moins, fin du papier." },
      { when: "2022 – aujourd'hui", title: "Transformation numérique d'une paroisse", place: "Marie Auxiliatrice, Parakou", text: "Site, base de données et application mobile Oxilia, publiée sur Google Play." },
      { when: "2023 – aujourd'hui", title: "Freelance sur ComeUp", place: "En ligne", text: "Sites WordPress, apps mobiles issues de sites web, correctifs. 3 avis positifs, 0 négatif." },
      { when: "2024", title: "Stage de développement", place: "CENA Bénin, Cotonou", text: "Système d'accréditation des observateurs, sous fortes contraintes de sécurité et de délais." },
    ],
  },
  skills: {
    title: "Ce que je sais faire",
    intro: "Trois ans de cursus, des projets réels et du freelance : voici ce que je maîtrise, domaine par domaine.",
    cursus: {
      "title": "Un cursus de trois ans",
      "stats": [
            {
                  "v": "180",
                  "l": "crédits ECTS validés"
            },
            {
                  "v": "14,92/20",
                  "l": "moyenne de la dernière année"
            },
            {
                  "v": "B+",
                  "l": "niveau ECTS final"
            }
      ],
      "years": [
            {
                  "y": "2021-22",
                  "avg": 12.81
            },
            {
                  "y": "2022-23",
                  "avg": 13.76
            },
            {
                  "y": "2023-24",
                  "avg": 14.92
            }
      ],
      "note": "Une moyenne en hausse chaque année."
},
    labels: {
      "does": "Ce que je fais concrètement",
      "tools": "Outils",
      "course": "Vu en cours"
},
    domains: [
      {
            "name": "Analyse et modélisation de systèmes",
            "summary": "Transformer un besoin flou en un système clair, avant la première ligne de code.",
            "does": [
                  "Recueillir et reformuler le besoin avec les utilisateurs",
                  "Modéliser en UML (cas d'utilisation, classes, séquences) et en Merise (MCD, MLD)",
                  "Concevoir la base de données et les flux de l'application",
                  "Documenter pour que l'équipe et le client comprennent"
            ],
            "tools": [
                  "UML",
                  "Merise",
                  "Balsamiq"
            ],
            "course": [
                  "Analyse et conception de systèmes d'information",
                  "Modélisation d'objets (UML)",
                  "Projet informatique 1 et 2",
                  "Recherche opérationnelle"
            ]
      },
      {
            "name": "Conception d'interfaces",
            "summary": "Dessiner l'écran avant de le coder : maquettes, parcours, lisibilité.",
            "does": [
                  "Wireframes et maquettes d'écrans, comme le plan de ce portfolio",
                  "Parcours utilisateur simples et interfaces responsives",
                  "Mini design system : couleurs, typographie, composants",
                  "Animations Blender intégrées aux pages web"
            ],
            "tools": [
                  "Balsamiq",
                  "Tailwind CSS",
                  "Bootstrap",
                  "Blender",
                  "Montage vidéo"
            ],
            "course": [
                  "Multimédia : traitement du signal",
                  "Création d'éléments multimédias",
                  "Vidéo et audio numériques",
                  "HTML et CSS"
            ]
      },
      {
            "name": "Développement web",
            "summary": "De la base de données à l'interface : des applications complètes, pas seulement des pages.",
            "does": [
                  "Applications Laravel : authentification, rôles, back-office",
                  "Interfaces Vue.js avec Inertia et API REST",
                  "SaaS et logiciels métiers sur mesure",
                  "Sites WordPress rapides et sécurisés"
            ],
            "tools": [
                  "PHP",
                  "Laravel",
                  "Vue.js",
                  "Inertia",
                  "JavaScript",
                  "Next.js",
                  "WordPress",
                  "Git"
            ],
            "course": [
                  "PHP et MySQL",
                  "HTML, CSS, PHP",
                  "Initiation aux frameworks",
                  "Évolution du web",
                  "Technologies de l'internet"
            ]
      },
      {
            "name": "Développement mobile",
            "summary": "Une idée devenue une application qu'on peut télécharger.",
            "does": [
                  "Applications Flutter publiées sur Google Play (Oxilia)",
                  "Conversion de sites web en applications mobiles",
                  "Actualités, horaires et communauté dans une seule appli"
            ],
            "tools": [
                  "Flutter",
                  "Dart",
                  "Android",
                  "Java"
            ],
            "course": [
                  "Programmation sous Android",
                  "Langage Java",
                  "Réseaux mobiles"
            ]
      },
      {
            "name": "Bases de données",
            "summary": "Des données qui restent justes, lisibles et rapides.",
            "does": [
                  "Modélisation relationnelle et optimisation des requêtes",
                  "MySQL au quotidien, SQL Server et Oracle étudiés",
                  "Migrations et intégrité des données avec Laravel"
            ],
            "tools": [
                  "MySQL",
                  "SQL Server",
                  "Oracle",
                  "SQL"
            ],
            "course": [
                  "Bases de données relationnelles et conception",
                  "Administration de bases de données",
                  "Préparation à la certification Oracle",
                  "Préparation à la certification SQL Server"
            ]
      },
      {
            "name": "Systèmes, réseaux et programmation",
            "summary": "Comprendre ce qui se passe sous le capot.",
            "does": [
                  "Windows et Linux : installation, serveurs, administration",
                  "Réseaux informatiques et d'entreprise",
                  "Algorithmique et programmation objet en C, C++ et Java"
            ],
            "tools": [
                  "Windows Server",
                  "Linux",
                  "C",
                  "C++",
                  "Java",
                  "Visual Basic"
            ],
            "course": [
                  "Systèmes d'exploitation",
                  "Installation de serveurs",
                  "Serveurs Microsoft Windows",
                  "Gestion des réseaux sous Windows",
                  "Réseaux de télécommunication",
                  "Architecture des ordinateurs",
                  "Algorithmes et structures de données"
            ]
      },
      {
            "name": "Projets et entrepreneuriat",
            "summary": "Ne pas seulement coder, mais mener un projet jusqu'au bout.",
            "does": [
                  "Cadrer, chiffrer, planifier, livrer",
                  "Rédiger rapports et mémoire, mise en page en LaTeX",
                  "Notions d'entrepreneuriat et de droit du travail",
                  "Travailler en trois langues"
            ],
            "tools": [
                  "Git",
                  "LaTeX"
            ],
            "course": [
                  "Management de projets d'information",
                  "Création d'entreprise",
                  "Droit du travail",
                  "Méthodologie de rédaction de projets",
                  "Anglais professionnel"
            ]
      }
],
    top: {
      "title": "Mes meilleures notes",
      "items": [
            {
                  "n": "PHP et MySQL",
                  "g": "18/20"
            },
            {
                  "n": "Anglais professionnel",
                  "g": "18/20"
            },
            {
                  "n": "Projet informatique 2",
                  "g": "17,5/20"
            },
            {
                  "n": "Algèbre linéaire",
                  "g": "17,2/20"
            },
            {
                  "n": "Rédaction et soutenance du mémoire",
                  "g": "17/20"
            }
      ]
},
  },
  projects: {
    title: "Ce que j'ai construit",
    intro: "Des projets livrés, et d'autres en chantier.",
    items: [
      { name: "Aquazen", kind: "Gestion interne", text: "Outil sur mesure pour une entreprise qui fabrique et vend des eaux minérales.", url: "https://aquazen.name/", wip: false },
      { name: "DaveXpress", kind: "Import-export", text: "Plateforme sur mesure pour une entreprise d'import-export depuis l'Asie.", url: "", wip: false },
      { name: "AlloBooking", kind: "Affiliation", text: "Site de réservation de vols, taxis, hôtels, trains et covoiturage.", url: "", wip: false },
      { name: "Oxilia", kind: "Application mobile", text: "Services de la paroisse dans la poche : actualités, horaires, communauté. Flutter, Google Play.", url: "", wip: false },
      { name: "Accréditation CENA", kind: "Application web", text: "Gestion des observateurs nationaux et internationaux d'une élection.", url: "", wip: false },
      { name: "DKC Group", kind: "Plateforme d'entreprise", text: "Du recueil du besoin au déploiement.", url: "https://dkcgroupbenin.com/", wip: false },
      { name: "MayaMissa", kind: "SaaS", text: "Gestion de paroisse en Laravel, Inertia et Vue 3.", url: "", wip: true },
      { name: "Vitchday", kind: "Comparateur", text: "Comparateur de SaaS et d'outils IA, financé par l'affiliation.", url: "https://vitchday.com", wip: true },
    ],
  },
  future: {
    title: "Le prochain chapitre",
    intro: "Je me forme au LLM Engineering : 24 semaines, 15 à 20 heures par semaine, un livrable exécutable chaque semaine.",
    phases: [
      { weeks: "Semaines 1 – 4", name: "Fondations", text: "Architecture, maths pour le deep learning, Python avancé." },
      { weeks: "Semaines 5 – 8", name: "LLM Core", text: "Transformers, prompt engineering, RAG." },
      { weeks: "Semaines 9 – 12", name: "Systèmes agentiques", text: "Agents, tool calling, fine-tuning." },
      { weeks: "Semaines 13 – 16", name: "MLOps et déploiement", text: "Serving, observabilité, sécurité." },
      { weeks: "Semaines 17 – 24", name: "Projet capstone", text: "Un système LLM complet, prêt pour la production." },
    ],
    goal: "À l'arrivée : 8 projets exécutables, dont un assistant juridique RAG et un agent de support multi-outils.",
    claylab: { name: "Claylab Corporation", tag: "Building intelligent solutions", text: "L'entreprise que je construis : des idées d'aujourd'hui, des solutions de demain.", motto: "Discipline + Apprentissage = Liberté" },
  },
  contact: {
    title: "Écrivons la suite ensemble",
    text: "Envoie-moi ton brief, même imparfait. Je réponds en quelques heures avec une solution claire et un devis précis.",
    wa: "Écrire sur WhatsApp", mail: "Envoyer un e-mail", comeup: "Voir mon profil ComeUp",
    waText: "Bonjour Joyce, j'aimerais discuter d'un projet.",
  },
};

export type Copy = typeof fr;

const en: Copy = {
  ui: { chapter: "Chapter", theme: "Switch theme", status: "In progress", visit: "Visit site", soon: "In development", video: "Blender animation coming soon" },
  nav: { home: "Home", roots: "Roots", learning: "Training", skills: "Skills", projects: "Projects", future: "Tomorrow", contact: "Contact" },
  hero: {
    name: "Joyce Clay Amagnon",
    role: "Fullstack developer, systems analyst, future LLM engineer.",
    line1: "I build software that genuinely works for the people who use it.",
    line2: "Let me tell you how I got here.",
    cta: "Start the story",
    scroll: "Scroll down",
  },
  roots: {
    title: "Where I come from",
    intro: "It all starts in Parakou, Benin.",
    p: [
      "My father and several of my elders worked in tech. I grew up with a simple idea: a computer is first of all a tool for building things.",
      "After a science baccalaureate at Les Hibiscus school, I chose computing: three years of information systems and software, websites, mobile apps, video editing. The web quickly became my playground.",
      "By my second year I was delivering complete websites. Ever since, I've chased one thing: tools that work for people.",
    ],
    facts: [
      { k: "Origin", v: "Benin (+229)" },
      { k: "Route", v: "Parakou, Cotonou, then Voronezh" },
      { k: "Today", v: "Voronezh, Russia" },
    ],
  },
  learning: {
    title: "Learn, then deliver",
    intro: "School gave me the foundations. My first clients gave me the craft.",
    studies: "Studies",
    missions: "First missions",
    study: [
      { when: "2021 – 2024", title: "Bachelor's in information systems and software", place: "Les Cours Sonou, Parakou", text: "Graded 14.92/20. Thesis on an accreditation system for election observers." },
      { when: "2021 – 2024", title: "Bachelor's in sociology and anthropology", place: "University of Parakou", text: "Understand people before coding for them." },
      { when: "2025 – today", title: "Master's in applied informatics", place: "VGUIT, Voronezh", text: "Data analysis and information systems design." },
    ],
    mission: [
      { when: "2021", title: "WordPress internship", place: "Etrilabs Benin", text: "First client sites and first working methods." },
      { when: "2022", title: "Freelance fullstack developer", place: "DKC Group SARL", text: "Internal Laravel and MySQL platform: about 40% less processing time, no more paperwork." },
      { when: "2022 – today", title: "Digital transformation of a parish", place: "Marie Auxiliatrice, Parakou", text: "Website, database and the Oxilia mobile app, published on Google Play." },
      { when: "2023 – today", title: "Freelancing on ComeUp", place: "Online", text: "WordPress sites, web-to-app conversions, bug fixes. 3 positive reviews, 0 negative." },
      { when: "2024", title: "Development internship", place: "CENA Benin, Cotonou", text: "Observer accreditation system, under tight security and deadline constraints." },
    ],
  },
  skills: {
    title: "What I can do",
    intro: "Three years of study, real projects and freelancing: here is what I master, domain by domain.",
    cursus: {
      "title": "A three-year degree",
      "stats": [
            {
                  "v": "180",
                  "l": "ECTS credits earned"
            },
            {
                  "v": "14.92/20",
                  "l": "final-year average"
            },
            {
                  "v": "B+",
                  "l": "final ECTS grade"
            }
      ],
      "years": [
            {
                  "y": "2021-22",
                  "avg": 12.81
            },
            {
                  "y": "2022-23",
                  "avg": 13.76
            },
            {
                  "y": "2023-24",
                  "avg": 14.92
            }
      ],
      "note": "A higher average every year."
},
    labels: {
      "does": "What I actually do",
      "tools": "Tools",
      "course": "Covered in class"
},
    domains: [
      {
            "name": "Systems analysis and modelling",
            "summary": "Turn a vague need into a clear system before writing the first line of code.",
            "does": [
                  "Gather and reframe needs with the users",
                  "Model in UML (use cases, classes, sequences) and Merise (conceptual and logical data models)",
                  "Design the database and the application's data flows",
                  "Document so the team and the client both understand"
            ],
            "tools": [
                  "UML",
                  "Merise",
                  "Balsamiq"
            ],
            "course": [
                  "Information systems analysis and design",
                  "Object modelling (UML)",
                  "IT project 1 and 2",
                  "Operations research"
            ]
      },
      {
            "name": "Interface design",
            "summary": "Draw the screen before coding it: mock-ups, user journeys, readability.",
            "does": [
                  "Wireframes and screen mock-ups, like this portfolio's plan",
                  "Simple user journeys and responsive interfaces",
                  "A light design system: colours, typography, components",
                  "Blender animations embedded in web pages"
            ],
            "tools": [
                  "Balsamiq",
                  "Tailwind CSS",
                  "Bootstrap",
                  "Blender",
                  "Video editing"
            ],
            "course": [
                  "Multimedia: signal processing",
                  "Building multimedia elements",
                  "Digital video and audio",
                  "HTML and CSS"
            ]
      },
      {
            "name": "Web development",
            "summary": "From the database to the interface: complete applications, not just pages.",
            "does": [
                  "Laravel apps: authentication, roles, back office",
                  "Vue.js interfaces with Inertia and REST APIs",
                  "SaaS and custom business software",
                  "Fast, secure WordPress sites"
            ],
            "tools": [
                  "PHP",
                  "Laravel",
                  "Vue.js",
                  "Inertia",
                  "JavaScript",
                  "Next.js",
                  "WordPress",
                  "Git"
            ],
            "course": [
                  "PHP and MySQL",
                  "HTML, CSS, PHP",
                  "Introduction to frameworks",
                  "Evolution of the web",
                  "Internet technologies"
            ]
      },
      {
            "name": "Mobile development",
            "summary": "An idea turned into an app you can download.",
            "does": [
                  "Flutter apps published on Google Play (Oxilia)",
                  "Converting websites into mobile apps",
                  "News, schedules and community in a single app"
            ],
            "tools": [
                  "Flutter",
                  "Dart",
                  "Android",
                  "Java"
            ],
            "course": [
                  "Android programming",
                  "Java language",
                  "Mobile networks"
            ]
      },
      {
            "name": "Databases",
            "summary": "Data that stays correct, readable and fast.",
            "does": [
                  "Relational modelling and query optimization",
                  "MySQL daily, SQL Server and Oracle studied",
                  "Migrations and data integrity with Laravel"
            ],
            "tools": [
                  "MySQL",
                  "SQL Server",
                  "Oracle",
                  "SQL"
            ],
            "course": [
                  "Relational databases and design",
                  "Database administration",
                  "Oracle certification preparation",
                  "SQL Server certification preparation"
            ]
      },
      {
            "name": "Systems, networks and programming",
            "summary": "Understand what happens under the hood.",
            "does": [
                  "Windows and Linux: installation, servers, administration",
                  "Computer and enterprise networks",
                  "Algorithms and object-oriented programming in C, C++ and Java"
            ],
            "tools": [
                  "Windows Server",
                  "Linux",
                  "C",
                  "C++",
                  "Java",
                  "Visual Basic"
            ],
            "course": [
                  "Operating systems",
                  "Server installation",
                  "Microsoft Windows servers",
                  "Network management under Windows",
                  "Telecommunication networks",
                  "Computer architecture",
                  "Algorithms and data structures"
            ]
      },
      {
            "name": "Projects and entrepreneurship",
            "summary": "Not just coding, but carrying a project all the way through.",
            "does": [
                  "Scope, estimate, plan, deliver",
                  "Write reports and a thesis, typeset in LaTeX",
                  "Entrepreneurship and employment law basics",
                  "Work in three languages"
            ],
            "tools": [
                  "Git",
                  "LaTeX"
            ],
            "course": [
                  "Information project management",
                  "Business creation",
                  "Employment law",
                  "Project writing methodology",
                  "Professional English"
            ]
      }
],
    top: {
      "title": "My best grades",
      "items": [
            {
                  "n": "PHP and MySQL",
                  "g": "18/20"
            },
            {
                  "n": "Professional English",
                  "g": "18/20"
            },
            {
                  "n": "IT project 2",
                  "g": "17.5/20"
            },
            {
                  "n": "Linear algebra",
                  "g": "17.2/20"
            },
            {
                  "n": "Thesis writing and defence",
                  "g": "17/20"
            }
      ]
},
  },
  projects: {
    title: "What I've built",
    intro: "Delivered projects, and others under construction.",
    items: [
      { name: "Aquazen", kind: "Internal management", text: "Custom tool for a company that makes and sells mineral water.", url: "https://aquazen.name/", wip: false },
      { name: "DaveXpress", kind: "Import-export", text: "Custom platform for an import-export company sourcing from Asia.", url: "", wip: false },
      { name: "AlloBooking", kind: "Affiliate", text: "Booking site for flights, taxis, hotels, trains and carpooling.", url: "", wip: false },
      { name: "Oxilia", kind: "Mobile app", text: "Parish services in your pocket: news, schedules, community. Flutter, Google Play.", url: "", wip: false },
      { name: "CENA accreditation", kind: "Web app", text: "Management of national and international election observers.", url: "", wip: false },
      { name: "DKC Group", kind: "Company platform", text: "From requirements to deployment.", url: "https://dkcgroupbenin.com/", wip: false },
      { name: "MayaMissa", kind: "SaaS", text: "Parish management built with Laravel, Inertia and Vue 3.", url: "", wip: true },
      { name: "Vitchday", kind: "Comparison site", text: "SaaS and AI tools comparator funded by affiliate links.", url: "https://vitchday.com", wip: true },
    ],
  },
  future: {
    title: "The next chapter",
    intro: "I'm training in LLM Engineering: 24 weeks, 15 to 20 hours a week, one runnable deliverable every week.",
    phases: [
      { weeks: "Weeks 1 – 4", name: "Foundations", text: "Architecture, maths for deep learning, advanced Python." },
      { weeks: "Weeks 5 – 8", name: "LLM Core", text: "Transformers, prompt engineering, RAG." },
      { weeks: "Weeks 9 – 12", name: "Agentic systems", text: "Agents, tool calling, fine-tuning." },
      { weeks: "Weeks 13 – 16", name: "MLOps and deployment", text: "Serving, observability, security." },
      { weeks: "Weeks 17 – 24", name: "Capstone project", text: "A complete, production-ready LLM system." },
    ],
    goal: "By the end: 8 runnable projects, including a RAG legal assistant and a multi-tool support agent.",
    claylab: { name: "Claylab Corporation", tag: "Building intelligent solutions", text: "The company I'm building: ideas of today, solutions of tomorrow.", motto: "Discipline + Learning = Freedom" },
  },
  contact: {
    title: "Let's write the next part together",
    text: "Send me your brief, even a rough one. I reply within hours with a clear solution and a precise quote.",
    wa: "Message on WhatsApp", mail: "Send an email", comeup: "See my ComeUp profile",
    waText: "Hello Joyce, I'd like to discuss a project.",
  },
};

const ru: Copy = {
  ui: { chapter: "Глава", theme: "Сменить тему", status: "В процессе", visit: "Открыть сайт", soon: "В разработке", video: "Blender-анимация скоро" },
  nav: { home: "Главная", roots: "Корни", learning: "Обучение", skills: "Навыки", projects: "Проекты", future: "Завтра", contact: "Контакты" },
  hero: {
    name: "Жойс Клай Амагнон",
    role: "Full-stack разработчик, аналитик-программист, будущий LLM-инженер.",
    line1: "Я создаю программы, которые действительно помогают людям.",
    line2: "Позволь рассказать, как я к этому пришёл.",
    cta: "Начать историю",
    scroll: "Листай вниз",
  },
  roots: {
    title: "Откуда я родом",
    intro: "Всё начинается в Паракуу, в Бенине.",
    p: [
      "Мой отец и несколько старших родственников работали в IT. Я вырос с простой мыслью: компьютер нужен прежде всего для того, чтобы создавать.",
      "После научного бакалавриата в колледже «Лез Ибискюс» я выбрал информатику: три года информационных систем и ПО, сайты, мобильные приложения, видеомонтаж. Веб быстро стал моей стихией.",
      "Уже на втором курсе я сдавал клиентам готовые сайты. С тех пор я ищу одно: инструменты, которые работают для людей.",
    ],
    facts: [
      { k: "Родина", v: "Бенин (+229)" },
      { k: "Путь", v: "Паракуу, Котону, затем Воронеж" },
      { k: "Сейчас", v: "Воронеж, Россия" },
    ],
  },
  learning: {
    title: "Учиться и делать",
    intro: "Учёба дала основу. Первые клиенты дали ремесло.",
    studies: "Образование",
    missions: "Первые задачи",
    study: [
      { when: "2021 – 2024", title: "Лиценциат: информационные системы и ПО", place: "Les Cours Sonou, Паракуу", text: "Оценка 14,92/20. Диплом о системе аккредитации наблюдателей на выборах." },
      { when: "2021 – 2024", title: "Лиценциат: социология и антропология", place: "Университет Паракуу", text: "Понять людей, прежде чем писать для них код." },
      { when: "2025 – наст. время", title: "Магистратура: прикладная информатика", place: "ВГУИТ, Воронеж", text: "Анализ данных и проектирование информационных систем." },
    ],
    mission: [
      { when: "2021", title: "Стажировка WordPress", place: "Etrilabs Бенин", text: "Первые клиентские сайты и рабочие методики." },
      { when: "2022", title: "Full-stack разработчик (фриланс)", place: "DKC Group SARL", text: "Внутренняя платформа на Laravel и MySQL: обработка быстрее примерно на 40%, без бумаги." },
      { when: "2022 – наст. время", title: "Цифровизация прихода", place: "Мари Оксилиатрис, Паракуу", text: "Сайт, база данных и мобильное приложение Oxilia в Google Play." },
      { when: "2023 – наст. время", title: "Фриланс на ComeUp", place: "Онлайн", text: "Сайты WordPress, превращение сайтов в приложения, исправление ошибок. 3 положительных отзыва, 0 отрицательных." },
      { when: "2024", title: "Стажировка по разработке", place: "ЦЕНА Бенин, Котону", text: "Система аккредитации наблюдателей при жёстких требованиях к безопасности и срокам." },
    ],
  },
  skills: {
    title: "Что я умею",
    intro: "Три года учёбы, реальные проекты и фриланс: вот что я освоил, по направлениям.",
    cursus: {
      "title": "Три года обучения",
      "stats": [
            {
                  "v": "180",
                  "l": "кредитов ECTS набрано"
            },
            {
                  "v": "14,92/20",
                  "l": "средний балл последнего года"
            },
            {
                  "v": "B+",
                  "l": "итоговый уровень ECTS"
            }
      ],
      "years": [
            {
                  "y": "2021-22",
                  "avg": 12.81
            },
            {
                  "y": "2022-23",
                  "avg": 13.76
            },
            {
                  "y": "2023-24",
                  "avg": 14.92
            }
      ],
      "note": "Средний балл растёт каждый год."
},
    labels: {
      "does": "Чем я занимаюсь на практике",
      "tools": "Инструменты",
      "course": "Изучено в курсе"
},
    domains: [
      {
            "name": "Анализ и моделирование систем",
            "summary": "Превращаю расплывчатую задачу в понятную систему ещё до первой строки кода.",
            "does": [
                  "Собираю и уточняю требования вместе с пользователями",
                  "Моделирую в UML (варианты использования, классы, последовательности) и Merise (MCD, MLD)",
                  "Проектирую базу данных и потоки данных приложения",
                  "Документирую так, чтобы поняли и команда, и клиент"
            ],
            "tools": [
                  "UML",
                  "Merise",
                  "Balsamiq"
            ],
            "course": [
                  "Анализ и разработка информационных систем",
                  "Моделирование объектов (UML)",
                  "Информационный проект 1 и 2",
                  "Исследование операций"
            ]
      },
      {
            "name": "Дизайн интерфейсов",
            "summary": "Сначала рисую экран, потом пишу код: макеты, сценарии, читаемость.",
            "does": [
                  "Вайрфреймы и макеты экранов, как схема этого портфолио",
                  "Простые пользовательские сценарии и адаптивные интерфейсы",
                  "Лёгкая дизайн-система: цвета, шрифты, компоненты",
                  "Blender-анимации, встроенные в веб-страницы"
            ],
            "tools": [
                  "Balsamiq",
                  "Tailwind CSS",
                  "Bootstrap",
                  "Blender",
                  "Видеомонтаж"
            ],
            "course": [
                  "Мультимедиа: обработка сигналов",
                  "Разработка мультимедиа-элементов",
                  "Цифровое видео и аудио",
                  "HTML и CSS"
            ]
      },
      {
            "name": "Веб-разработка",
            "summary": "От базы данных до интерфейса: полноценные приложения, а не только страницы.",
            "does": [
                  "Приложения на Laravel: аутентификация, роли, админка",
                  "Интерфейсы на Vue.js с Inertia и REST API",
                  "SaaS и ПО на заказ",
                  "Быстрые и безопасные сайты на WordPress"
            ],
            "tools": [
                  "PHP",
                  "Laravel",
                  "Vue.js",
                  "Inertia",
                  "JavaScript",
                  "Next.js",
                  "WordPress",
                  "Git"
            ],
            "course": [
                  "PHP и MySQL",
                  "HTML, CSS, PHP",
                  "Начала работы с фреймворками",
                  "Развитие мировой сети",
                  "Технологии сети Интернет"
            ]
      },
      {
            "name": "Мобильная разработка",
            "summary": "Идея, ставшая приложением, которое можно скачать.",
            "does": [
                  "Приложения на Flutter в Google Play (Oxilia)",
                  "Превращение сайтов в мобильные приложения",
                  "Новости, расписание и сообщество в одном приложении"
            ],
            "tools": [
                  "Flutter",
                  "Dart",
                  "Android",
                  "Java"
            ],
            "course": [
                  "Программирование в ОС Android",
                  "Язык Java",
                  "Мобильная связь"
            ]
      },
      {
            "name": "Базы данных",
            "summary": "Данные, которые остаются верными, понятными и быстрыми.",
            "does": [
                  "Реляционное моделирование и оптимизация запросов",
                  "MySQL ежедневно, SQL Server и Oracle изучены",
                  "Миграции и целостность данных в Laravel"
            ],
            "tools": [
                  "MySQL",
                  "SQL Server",
                  "Oracle",
                  "SQL"
            ],
            "course": [
                  "Реляционные БД и их разработка",
                  "Администрирование баз данных",
                  "Подготовка к сертификации Oracle",
                  "Подготовка к сертификации SQL Server"
            ]
      },
      {
            "name": "Системы, сети и программирование",
            "summary": "Понимать, что происходит под капотом.",
            "does": [
                  "Windows и Linux: установка, серверы, администрирование",
                  "Компьютерные и корпоративные сети",
                  "Алгоритмы и ООП на C, C++ и Java"
            ],
            "tools": [
                  "Windows Server",
                  "Linux",
                  "C",
                  "C++",
                  "Java",
                  "Visual Basic"
            ],
            "course": [
                  "Операционные системы",
                  "Инсталлирование серверов",
                  "Серверы Microsoft Windows",
                  "Управление сетями в ОС Windows",
                  "Телекоммуникационные сети",
                  "Архитектура компьютеров",
                  "Алгоритмы и структуры данных"
            ]
      },
      {
            "name": "Проекты и предпринимательство",
            "summary": "Не просто писать код, а доводить проект до конца.",
            "does": [
                  "Формулировать, оценивать, планировать, сдавать",
                  "Писать отчёты и диплом, вёрстка в LaTeX",
                  "Основы предпринимательства и трудового права",
                  "Работать на трёх языках"
            ],
            "tools": [
                  "Git",
                  "LaTeX"
            ],
            "course": [
                  "Управление информационными проектами",
                  "Создание предприятия",
                  "Трудовое право",
                  "Методика написания проектов",
                  "Профессиональный английский язык"
            ]
      }
],
    top: {
      "title": "Лучшие оценки",
      "items": [
            {
                  "n": "PHP и MySQL",
                  "g": "18/20"
            },
            {
                  "n": "Профессиональный английский",
                  "g": "18/20"
            },
            {
                  "n": "Информационный проект 2",
                  "g": "17,5/20"
            },
            {
                  "n": "Линейная алгебра",
                  "g": "17,2/20"
            },
            {
                  "n": "Написание и защита диплома",
                  "g": "17/20"
            }
      ]
},
  },
  projects: {
    title: "Что я построил",
    intro: "Сданные проекты и те, что ещё в работе.",
    items: [
      { name: "Aquazen", kind: "Внутреннее управление", text: "Инструмент на заказ для компании по производству и продаже минеральной воды.", url: "https://aquazen.name/", wip: false },
      { name: "DaveXpress", kind: "Импорт-экспорт", text: "Платформа на заказ для компании, импортирующей товары из Азии.", url: "", wip: false },
      { name: "AlloBooking", kind: "Партнёрский сайт", text: "Бронирование авиабилетов, такси, отелей, поездов и совместных поездок.", url: "", wip: false },
      { name: "Oxilia", kind: "Мобильное приложение", text: "Услуги прихода в кармане: новости, расписание, сообщество. Flutter, Google Play.", url: "", wip: false },
      { name: "Аккредитация ЦЕНА", kind: "Веб-приложение", text: "Управление национальными и международными наблюдателями на выборах.", url: "", wip: false },
      { name: "DKC Group", kind: "Корпоративная платформа", text: "От анализа требований до развёртывания.", url: "https://dkcgroupbenin.com/", wip: false },
      { name: "MayaMissa", kind: "SaaS", text: "Управление приходом на Laravel, Inertia и Vue 3.", url: "", wip: true },
      { name: "Vitchday", kind: "Сайт-сравнение", text: "Сравнение SaaS и ИИ-инструментов с партнёрской монетизацией.", url: "https://vitchday.com", wip: true },
    ],
  },
  future: {
    title: "Следующая глава",
    intro: "Сейчас я учусь LLM Engineering: 24 недели, 15–20 часов в неделю, рабочий результат каждую неделю.",
    phases: [
      { weeks: "Недели 1 – 4", name: "Основы", text: "Архитектура, математика для глубокого обучения, продвинутый Python." },
      { weeks: "Недели 5 – 8", name: "LLM Core", text: "Трансформеры, промпт-инжиниринг, RAG." },
      { weeks: "Недели 9 – 12", name: "Агентные системы", text: "Агенты, вызов инструментов, дообучение." },
      { weeks: "Недели 13 – 16", name: "MLOps и развёртывание", text: "Serving, наблюдаемость, безопасность." },
      { weeks: "Недели 17 – 24", name: "Итоговый проект", text: "Полная LLM-система, готовая к продакшену." },
    ],
    goal: "К концу: 8 рабочих проектов, включая юридического RAG-ассистента и мультиинструментального агента поддержки.",
    claylab: { name: "Claylab Corporation", tag: "Building intelligent solutions", text: "Компания, которую я строю: идеи сегодняшнего дня, решения завтрашнего.", motto: "Дисциплина + Обучение = Свобода" },
  },
  contact: {
    title: "Напишем продолжение вместе",
    text: "Пришли мне задачу, даже сырую. Отвечу в течение нескольких часов с понятным решением и точной сметой.",
    wa: "Написать в WhatsApp", mail: "Отправить письмо", comeup: "Профиль на ComeUp",
    waText: "Здравствуйте, Жойс! Хочу обсудить проект.",
  },
};

export const copy: Record<Lang, Copy> = { FR: fr, EN: en, RU: ru };

export const LINKS = {
  email: "joyceamagnon@gmail.com",
  whatsapp: "22956669800",
  comeup: "https://comeup.com/fr/@joyce-amagnon",
};
