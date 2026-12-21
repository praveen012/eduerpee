// Per-language overrides for static-page SEO title/description, keyed by
// language then page key (see seo.ts for the English base and the full key
// list). A language or key missing here silently falls back to English via
// useLocalizedSeo.ts — same overlay pattern as contentTranslations.ts.
import type { SeoEntry, SeoPageKey } from "./seo";

export const seoTranslations: Partial<Record<string, Partial<Record<SeoPageKey, SeoEntry>>>> = {
  hi: {
    home: {
      title: "AI डेवलपमेंट, Azure क्लाउड और IT स्टाफ ऑगमेंटेशन",
      description:
        "EduErpee Technology Private Limited का मुख्यालय आज़मगढ़ (पूर्वांचल, उत्तर प्रदेश) में है — यह स्कूलों, हेल्थकेयर, रिटेल और एंटरप्राइज़ बिज़नेस के लिए AI डेवलपमेंट, Microsoft Azure क्लाउड सॉल्यूशंस, कस्टम ERP सिस्टम्स और IT स्टाफ ऑगमेंटेशन प्रदान करता है — भारत, USA और EU में।",
    },
    about: {
      title: "हमारे बारे में",
      description:
        "EduErpee Technology Private Limited — एक दशक पुराना IT पार्टनर, USA, EU और भारत में 100+ बिज़नेस के लिए ERP, सॉफ्टवेयर, क्लाउड और AI सॉल्यूशंस देता है।",
    },
    solutions: {
      title: "ERP और सॉफ्टवेयर सॉल्यूशंस",
      description:
        "EduErpee के रेडी-टू-डिप्लॉय सॉफ्टवेयर: स्कूल, इंस्टीट्यूट, HRMS, CMS, इन्वेंटरी, लाइब्रेरी, ट्रांसपोर्ट, पैथोलॉजी लैब, हॉस्पिटल और क्लिनिक सिस्टम्स, साथ ही कस्टम ERP/CRM।",
    },
    services: {
      title: "IT सेवाएं",
      description:
        "EduErpee Technology: वेब और मोबाइल डेवलपमेंट, UI/UX, Claude और OpenAI के साथ AI डेवलपमेंट, क्लाउड और DevOps (Azure), डिजिटल मार्केटिंग और IT कंसल्टिंग।",
    },
    industries: {
      title: "हमारी सेवा वाले उद्योग",
      description:
        "EduErpee एजुकेशन, हेल्थकेयर, रिटेल, मैन्युफैक्चरिंग, रियल एस्टेट, लॉजिस्टिक्स और भी कई क्षेत्रों के लिए टेक्नोलॉजी बनाता है।",
    },
    technologies: {
      title: "टेक्नोलॉजी स्टैक",
      description: "फ्रंटएंड, बैकएंड, डेटाबेस, क्लाउड और AI टेक्नोलॉजीज़ जिनके साथ EduErpee Technology काम करता है।",
    },
    team: {
      title: "हमारी टीम",
      description: "EduErpee Technology Private Limited की लीडरशिप टीम से मिलें।",
    },
    careers: {
      title: "करियर",
      description: "EduErpee Technology Private Limited में करियर अवसर।",
    },
    contact: {
      title: "संपर्क करें",
      description:
        "EduErpee Technology Private Limited से संपर्क करें — फ्री डेमो बुक करें या कंसल्टेशन रिक्वेस्ट करें। हम 24 घंटे में जवाब देते हैं।",
    },
    caseStudies: {
      title: "केस स्टडीज़ और क्लाइंट सक्सेस स्टोरीज़",
      description:
        "ई-कॉमर्स, रियल एस्टेट, होलसेल, इंटीरियर डिज़ाइन और एजुकेशन में EduErpee क्लाइंट्स के असली नतीजे।",
    },
    locations: {
      title: "हमारी सेवा वाले क्षेत्र: पूर्वांचल, दिल्ली NCR और इंटरनेशनल क्लाइंट्स",
      description:
        "EduErpee Technology आज़मगढ़, वाराणसी, गोरखपुर, लखनऊ, जौनपुर, मऊ और दिल्ली NCR में ऑन-साइट सपोर्ट देता है, साथ ही USA, EU, UAE और गल्फ के क्लाइंट्स को रिमोट डिलीवरी।",
    },
    blog: {
      title: "ब्लॉग",
      description: "EduErpee Technology से ERP, AI, क्लाउड, साइबर सिक्योरिटी और डिजिटल ट्रांसफ़ॉर्मेशन पर इनसाइट्स।",
    },
    notFound: {
      title: "पेज नहीं मिला",
      description: "आप जिस पेज को खोज रहे हैं वह मौजूद नहीं है।",
    },
  },
  es: {
    home: {
      title: "Desarrollo de IA, Nube Azure y Aumento de Personal de TI",
      description:
        "EduErpee Technology Private Limited ofrece desarrollo de IA, soluciones en la nube de Microsoft Azure, sistemas ERP a medida y aumento de personal de TI para colegios, salud, retail y empresas en EE. UU., la UE e India.",
    },
    about: {
      title: "Sobre Nosotros",
      description:
        "EduErpee Technology Private Limited — un socio tecnológico con una década de experiencia, entregando ERP, software, nube e IA a más de 100 empresas en EE. UU., la UE e India.",
    },
    solutions: {
      title: "Soluciones ERP y de Software",
      description:
        "Software listo para implementar de EduErpee: sistemas para colegios, institutos, HRMS, CMS, inventario, biblioteca, transporte, laboratorio de patología, hospitales y clínicas, además de ERP/CRM a medida.",
    },
    services: {
      title: "Servicios de TI",
      description:
        "EduErpee Technology: desarrollo web y móvil, UI/UX, desarrollo de IA con Claude y OpenAI, nube y DevOps (Azure), marketing digital y consultoría de TI.",
    },
    industries: {
      title: "Industrias a las que Servimos",
      description:
        "EduErpee desarrolla tecnología para educación, salud, retail, manufactura, bienes raíces, logística y más.",
    },
    technologies: {
      title: "Stack Tecnológico",
      description: "Las tecnologías de frontend, backend, bases de datos, nube e IA con las que trabaja EduErpee Technology.",
    },
    team: {
      title: "Nuestro Equipo",
      description: "Conoce al equipo de liderazgo de EduErpee Technology Private Limited.",
    },
    careers: {
      title: "Empleo",
      description: "Oportunidades de empleo en EduErpee Technology Private Limited.",
    },
    contact: {
      title: "Contáctanos",
      description:
        "Ponte en contacto con EduErpee Technology Private Limited — reserva una demo gratuita o solicita una consultoría. Respondemos en 24 horas.",
    },
    caseStudies: {
      title: "Casos de Éxito y Testimonios de Clientes",
      description:
        "Resultados reales de clientes de EduErpee en e-commerce, bienes raíces, mayoristas, diseño de interiores y educación.",
    },
    locations: {
      title: "Zonas donde Operamos: Purvanchal, Delhi NCR y Clientes Internacionales",
      description:
        "EduErpee Technology atiende Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau y Delhi NCR con soporte presencial, además de entrega remota para clientes en EE. UU., la UE, los EAU y el Golfo.",
    },
    blog: {
      title: "Blog",
      description: "Perspectivas sobre ERP, IA, nube, ciberseguridad y transformación digital de EduErpee Technology.",
    },
    notFound: {
      title: "Página No Encontrada",
      description: "La página que buscas no existe.",
    },
  },
  ar: {
    home: {
      title: "تطوير الذكاء الاصطناعي، سحابة Azure وتعزيز موظفي تقنية المعلومات",
      description:
        "تقدم EduErpee Technology Private Limited تطوير الذكاء الاصطناعي، وحلول سحابة Microsoft Azure، وأنظمة ERP مخصصة، وتعزيز موظفي تقنية المعلومات للمدارس والرعاية الصحية والتجزئة والشركات في الولايات المتحدة والاتحاد الأوروبي والهند.",
    },
    about: {
      title: "من نحن",
      description:
        "EduErpee Technology Private Limited — شريك تقني منذ عقد من الزمن، يقدم حلول ERP والبرمجيات والسحابة والذكاء الاصطناعي لأكثر من 100 شركة في الولايات المتحدة والاتحاد الأوروبي والهند.",
    },
    solutions: {
      title: "حلول ERP والبرمجيات",
      description:
        "برمجيات جاهزة للنشر من EduErpee: أنظمة للمدارس والمعاهد وHRMS وCMS والمخزون والمكتبات والنقل ومختبرات الباثولوجي والمستشفيات والعيادات، بالإضافة إلى ERP/CRM مخصص.",
    },
    services: {
      title: "خدمات تقنية المعلومات",
      description:
        "EduErpee Technology: تطوير الويب والجوال، تصميم UI/UX، تطوير الذكاء الاصطناعي باستخدام Claude وOpenAI، السحابة وDevOps (Azure)، التسويق الرقمي واستشارات تقنية المعلومات.",
    },
    industries: {
      title: "القطاعات التي نخدمها",
      description: "تبني EduErpee تقنيات للتعليم والرعاية الصحية والتجزئة والتصنيع والعقارات واللوجستيات وأكثر.",
    },
    technologies: {
      title: "المكدس التقني",
      description: "تقنيات الواجهة الأمامية والخلفية وقواعد البيانات والسحابة والذكاء الاصطناعي التي تبني بها EduErpee Technology.",
    },
    team: {
      title: "فريقنا",
      description: "تعرف على فريق القيادة في EduErpee Technology Private Limited.",
    },
    careers: {
      title: "الوظائف",
      description: "فرص العمل في EduErpee Technology Private Limited.",
    },
    contact: {
      title: "اتصل بنا",
      description:
        "تواصل مع EduErpee Technology Private Limited — احجز عرضًا تجريبيًا مجانيًا أو اطلب استشارة. نرد خلال 24 ساعة.",
    },
    caseStudies: {
      title: "دراسات الحالة وقصص نجاح العملاء",
      description:
        "نتائج حقيقية لعملاء EduErpee في التجارة الإلكترونية والعقارات وتجارة الجملة وتصميم الديكور الداخلي والتعليم.",
    },
    locations: {
      title: "المناطق التي نخدمها: بورفانشال ودلهي العاصمة والعملاء الدوليون",
      description:
        "تخدم EduErpee Technology مناطق أعظم غاره وفاراناسي وغوراخبور ولكناو وجونبور وماو ودلهي العاصمة بدعم ميداني، بالإضافة إلى التسليم عن بُعد لعملاء في الولايات المتحدة والاتحاد الأوروبي والإمارات ودول الخليج.",
    },
    blog: {
      title: "المدونة",
      description: "رؤى حول ERP والذكاء الاصطناعي والسحابة والأمن السيبراني والتحول الرقمي من EduErpee Technology.",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      description: "الصفحة التي تبحث عنها غير موجودة.",
    },
  },
  fr: {
    home: {
      title: "Développement IA, Cloud Azure et Renfort de Personnel IT",
      description:
        "EduErpee Technology Private Limited propose le développement IA, des solutions cloud Microsoft Azure, des systèmes ERP sur mesure et du renfort de personnel IT pour les écoles, la santé, le commerce de détail et les entreprises aux États-Unis, dans l'UE et en Inde.",
    },
    about: {
      title: "À Propos de Nous",
      description:
        "EduErpee Technology Private Limited — un partenaire IT depuis une décennie, livrant ERP, logiciels, cloud et solutions IA à plus de 100 entreprises aux États-Unis, dans l'UE et en Inde.",
    },
    solutions: {
      title: "Solutions ERP et Logicielles",
      description:
        "Logiciels prêts à déployer d'EduErpee : systèmes pour écoles, instituts, HRMS, CMS, inventaire, bibliothèque, transport, laboratoire de pathologie, hôpitaux et cliniques, ainsi qu'ERP/CRM sur mesure.",
    },
    services: {
      title: "Services IT",
      description:
        "EduErpee Technology : développement web et mobile, UI/UX, développement IA avec Claude et OpenAI, cloud et DevOps (Azure), marketing digital et conseil IT.",
    },
    industries: {
      title: "Secteurs que Nous Servons",
      description:
        "EduErpee développe des technologies pour l'éducation, la santé, le commerce de détail, l'industrie, l'immobilier, la logistique et plus encore.",
    },
    technologies: {
      title: "Stack Technologique",
      description: "Les technologies frontend, backend, bases de données, cloud et IA avec lesquelles EduErpee Technology travaille.",
    },
    team: {
      title: "Notre Équipe",
      description: "Rencontrez l'équipe de direction d'EduErpee Technology Private Limited.",
    },
    careers: {
      title: "Carrières",
      description: "Opportunités de carrière chez EduErpee Technology Private Limited.",
    },
    contact: {
      title: "Contactez-Nous",
      description:
        "Contactez EduErpee Technology Private Limited — réservez une démo gratuite ou demandez une consultation. Nous répondons sous 24 heures.",
    },
    caseStudies: {
      title: "Études de Cas et Témoignages Clients",
      description:
        "Résultats concrets de clients d'EduErpee dans l'e-commerce, l'immobilier, la vente en gros, la décoration d'intérieur et l'éducation.",
    },
    locations: {
      title: "Zones Desservies : Purvanchal, Delhi NCR et Clients Internationaux",
      description:
        "EduErpee Technology dessert Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau et Delhi NCR avec un support sur site, ainsi qu'une livraison à distance pour les clients aux États-Unis, dans l'UE, aux Émirats et dans le Golfe.",
    },
    blog: {
      title: "Blog",
      description: "Analyses sur l'ERP, l'IA, le cloud, la cybersécurité et la transformation digitale par EduErpee Technology.",
    },
    notFound: {
      title: "Page Introuvable",
      description: "La page que vous recherchez n'existe pas.",
    },
  },
  de: {
    home: {
      title: "KI-Entwicklung, Azure Cloud und IT-Personalaufstockung",
      description:
        "EduErpee Technology Private Limited bietet KI-Entwicklung, Microsoft Azure Cloud-Lösungen, individuelle ERP-Systeme und IT-Personalaufstockung für Schulen, Gesundheitswesen, Einzelhandel und Unternehmen in den USA, der EU und Indien.",
    },
    about: {
      title: "Über Uns",
      description:
        "EduErpee Technology Private Limited — ein seit einem Jahrzehnt bestehender IT-Partner, der ERP-, Software-, Cloud- und KI-Lösungen für über 100 Unternehmen in den USA, der EU und Indien liefert.",
    },
    solutions: {
      title: "ERP- und Softwarelösungen",
      description:
        "Einsatzbereite Software von EduErpee: Systeme für Schulen, Institute, HRMS, CMS, Inventar, Bibliothek, Transport, Pathologielabor, Krankenhäuser und Kliniken sowie individuelles ERP/CRM.",
    },
    services: {
      title: "IT-Dienstleistungen",
      description:
        "EduErpee Technology: Web- und Mobile-Entwicklung, UI/UX, KI-Entwicklung mit Claude und OpenAI, Cloud und DevOps (Azure), digitales Marketing und IT-Beratung.",
    },
    industries: {
      title: "Branchen, die Wir Bedienen",
      description:
        "EduErpee entwickelt Technologie für Bildung, Gesundheitswesen, Einzelhandel, Fertigung, Immobilien, Logistik und mehr.",
    },
    technologies: {
      title: "Technologie-Stack",
      description: "Die Frontend-, Backend-, Datenbank-, Cloud- und KI-Technologien, mit denen EduErpee Technology arbeitet.",
    },
    team: {
      title: "Unser Team",
      description: "Lernen Sie das Führungsteam von EduErpee Technology Private Limited kennen.",
    },
    careers: {
      title: "Karriere",
      description: "Karrieremöglichkeiten bei EduErpee Technology Private Limited.",
    },
    contact: {
      title: "Kontaktieren Sie Uns",
      description:
        "Kontaktieren Sie EduErpee Technology Private Limited — buchen Sie eine kostenlose Demo oder fordern Sie eine Beratung an. Wir antworten innerhalb von 24 Stunden.",
    },
    caseStudies: {
      title: "Fallstudien und Erfolgsgeschichten",
      description:
        "Reale Ergebnisse von EduErpee-Kunden aus E-Commerce, Immobilien, Großhandel, Innenarchitektur und Bildung.",
    },
    locations: {
      title: "Einsatzgebiete: Purvanchal, Delhi NCR und Internationale Kunden",
      description:
        "EduErpee Technology bedient Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau und Delhi NCR mit Vor-Ort-Support sowie Remote-Lieferung für Kunden in den USA, der EU, den VAE und am Golf.",
    },
    blog: {
      title: "Blog",
      description: "Einblicke in ERP, KI, Cloud, Cybersicherheit und digitale Transformation von EduErpee Technology.",
    },
    notFound: {
      title: "Seite Nicht Gefunden",
      description: "Die gesuchte Seite existiert nicht.",
    },
  },
  pt: {
    home: {
      title: "Desenvolvimento de IA, Nuvem Azure e Aumento de Equipe de TI",
      description:
        "A EduErpee Technology Private Limited oferece desenvolvimento de IA, soluções em nuvem da Microsoft Azure, sistemas ERP personalizados e aumento de equipe de TI para escolas, saúde, varejo e empresas nos EUA, UE e Índia.",
    },
    about: {
      title: "Sobre Nós",
      description:
        "EduErpee Technology Private Limited — um parceiro de TI com uma década de experiência, entregando ERP, software, nuvem e soluções de IA para mais de 100 empresas nos EUA, UE e Índia.",
    },
    solutions: {
      title: "Soluções ERP e de Software",
      description:
        "Software pronto para implantação da EduErpee: sistemas para escolas, institutos, HRMS, CMS, inventário, biblioteca, transporte, laboratório de patologia, hospitais e clínicas, além de ERP/CRM personalizado.",
    },
    services: {
      title: "Serviços de TI",
      description:
        "EduErpee Technology: desenvolvimento web e mobile, UI/UX, desenvolvimento de IA com Claude e OpenAI, nuvem e DevOps (Azure), marketing digital e consultoria de TI.",
    },
    industries: {
      title: "Setores que Atendemos",
      description:
        "A EduErpee desenvolve tecnologia para educação, saúde, varejo, manufatura, imóveis, logística e muito mais.",
    },
    technologies: {
      title: "Stack Tecnológico",
      description: "As tecnologias de frontend, backend, banco de dados, nuvem e IA com as quais a EduErpee Technology trabalha.",
    },
    team: {
      title: "Nossa Equipe",
      description: "Conheça a equipe de liderança da EduErpee Technology Private Limited.",
    },
    careers: {
      title: "Carreiras",
      description: "Oportunidades de carreira na EduErpee Technology Private Limited.",
    },
    contact: {
      title: "Fale Conosco",
      description:
        "Entre em contato com a EduErpee Technology Private Limited — agende uma demonstração gratuita ou solicite uma consultoria. Respondemos em 24 horas.",
    },
    caseStudies: {
      title: "Estudos de Caso e Histórias de Sucesso",
      description:
        "Resultados reais de clientes da EduErpee em e-commerce, imóveis, atacado, design de interiores e educação.",
    },
    locations: {
      title: "Áreas que Atendemos: Purvanchal, Delhi NCR e Clientes Internacionais",
      description:
        "A EduErpee Technology atende Azamgarh, Varanasi, Gorakhpur, Lucknow, Jaunpur, Mau e Delhi NCR com suporte presencial, além de entrega remota para clientes nos EUA, UE, EAU e Golfo.",
    },
    blog: {
      title: "Blog",
      description: "Perspectivas sobre ERP, IA, nuvem, cibersegurança e transformação digital da EduErpee Technology.",
    },
    notFound: {
      title: "Página Não Encontrada",
      description: "A página que você procura não existe.",
    },
  },
};

/** Per-language translation of the legal-page SEO description template
 *  (LegalPage.tsx builds `${title} ${suffix}`). Falls back to English. */
export const legalSuffixTranslations: Partial<Record<string, string>> = {
  hi: "— EduErpee Technology Private Limited के लिए।",
  es: "de EduErpee Technology Private Limited.",
  ar: "الخاصة بـ EduErpee Technology Private Limited.",
  fr: "d'EduErpee Technology Private Limited.",
  de: "von EduErpee Technology Private Limited.",
  pt: "da EduErpee Technology Private Limited.",
};
