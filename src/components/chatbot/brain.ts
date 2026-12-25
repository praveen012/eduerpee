// Rule-based assistant "brain" — no network, no paid API. Every answer is
// assembled from EduErpee's own site data (solutions, services, FAQs,
// offices, hours), so it can never invent a price, client or feature.
//
// Matching: the visitor's text is normalised (lower-case, punctuation
// stripped, Devanagari kept) and scored against keyword lists written in
// English, Hinglish and Hindi. Single words tolerate one typo.

import type { Solution, Service, Industry } from "@/types/content";
import type { SolutionDetail } from "@/data/solutionDetails";

export type Lang = "en" | "hi";

export interface Reply {
  text: string;
  links?: { label: string; href: string }[];
  chips?: string[];
  /** Tells the UI to start the enquiry flow or open WhatsApp. */
  action?: "lead" | "whatsapp";
}

export interface Knowledge {
  lang: Lang;
  solutions: Solution[];
  services: Service[];
  industries: Industry[];
  details: Record<string, SolutionDetail>;
  contact: {
    phone: string;
    email: string;
    hours: string;
    azamgarh: string;
    noida: string;
    mau: string;
  };
  /** `/en` or `/hi`-style prefix for internal links. */
  base: string;
}

// ---------- text helpers ----------

export function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance1(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/** Score how well `text` matches a list of keyword phrases. */
export function score(text: string, keys: string[]): number {
  const padded = ` ${text} `;
  const tokens = text.split(" ").filter(Boolean);
  let total = 0;
  for (const raw of keys) {
    const k = normalise(raw);
    if (!k) continue;
    if (k.includes(" ")) {
      if (padded.includes(` ${k} `)) total += 4 + k.split(" ").length;
      continue;
    }
    if (padded.includes(` ${k} `)) {
      total += 3;
      continue;
    }
    if (k.length >= 5 && tokens.some((t) => t.length >= 5 && editDistance1(t, k))) total += 2;
  }
  return total;
}

// ---------- keyword tables ----------

const solutionKeys: Record<string, string[]> = {
  "school-erp": ["school", "skool", "school erp", "school management", "vidyalaya", "student", "students", "fees", "fee", "attendance", "report card", "result", "admission", "parent app", "स्कूल", "विद्यालय", "फीस", "छात्र", "एडमिशन"],
  "inventory-management": ["inventory", "stock", "godown", "warehouse", "store", "purchase order", "vendor", "इन्वेंटरी", "स्टॉक", "गोदाम", "सामान"],
  "library-management": ["library", "book", "books", "barcode", "librarian", "लाइब्रेरी", "पुस्तकालय", "किताब", "किताबें"],
  "transport-management": ["transport", "transportation", "bus", "gps", "route", "vehicle", "fleet", "driver", "ट्रांसपोर्ट", "बस", "गाड़ी", "वाहन"],
  "clinic-software": ["clinic", "doctor", "opd", "prescription", "patient", "emr", "क्लिनिक", "डॉक्टर", "मरीज"],
  "custom-erp": ["custom erp", "custom", "cloud erp", "crm", "erp", "saas", "कस्टम", "क्लाउड erp"],
  hrms: ["hrms", "hr", "payroll", "salary", "leave", "employee", "staff attendance", "पेरोल", "सैलरी", "कर्मचारी"],
  "institute-management": ["institute", "coaching", "batch", "tuition", "college", "कोचिंग", "इंस्टीट्यूट", "कॉलेज", "बैच"],
  cms: ["cms", "content management", "admin panel", "page builder", "blog panel", "कंटेंट"],
  "pathology-lab-management": ["pathology", "lab", "diagnostic", "sample", "test report", "लैब", "पैथोलॉजी", "जांच"],
  "hospital-management": ["hospital", "ipd", "bed", "pharmacy", "ward", "अस्पताल", "हॉस्पिटल", "बेड"],
};

const serviceKeys: Record<string, string[]> = {
  "web-dev": ["website", "web development", "web design", "web site", "site banwana", "वेबसाइट", "वेब"],
  "mobile-apps": ["mobile app", "android app", "ios app", "app development", "app", "ऐप", "मोबाइल ऐप"],
  "ui-ux": ["ui", "ux", "ui ux", "design", "figma", "डिज़ाइन"],
  "cloud-devops": ["cloud", "azure", "devops", "aws", "hosting", "migration", "क्लाउड"],
  "digital-marketing": ["marketing", "seo", "digital marketing", "ads", "social media", "मार्केटिंग"],
  "ai-chatbot": ["ai", "artificial intelligence", "chatbot", "automation", "machine learning", "एआई", "ऑटोमेशन", "चैटबॉट"],
  "staff-augmentation": ["staff augmentation", "hire developer", "hire developers", "outsourcing", "dedicated developer", "developer", "developers", "resource", "डेवलपर"],
  branding: ["branding", "logo", "brand", "ब्रांडिंग", "लोगो"],
  support: ["maintenance", "it support", "amc", "सपोर्ट"],
  "software-consulting": ["consulting", "consultant", "it consulting", "कंसल्टिंग", "सलाह"],
};

const CITY_NAMES = ["azamgarh", "mau", "varanasi", "gorakhpur", "lucknow", "jaunpur", "noida", "greater noida", "delhi", "आज़मगढ़", "आजमगढ़", "मऊ", "वाराणसी", "गोरखपुर", "लखनऊ", "जौनपुर", "नोएडा", "दिल्ली"];

const intents: { id: string; keys: string[]; min?: number }[] = [
  { id: "greeting", keys: ["hi", "hii", "hello", "hey", "namaste", "namaskar", "good morning", "good afternoon", "good evening", "नमस्ते", "नमस्कार", "हेलो", "हाय"], min: 3 },
  { id: "thanks", keys: ["thanks", "thank you", "thankyou", "shukriya", "dhanyavad", "धन्यवाद", "शुक्रिया", "थैंक्स"] },
  { id: "bye", keys: ["bye", "goodbye", "see you", "ok bye", "alvida", "अलविदा", "बाय"] },
  { id: "price", keys: ["price", "pricing", "cost", "charges", "charge", "rate", "rates", "fees kitni", "kitna lagega", "kitne ka", "kitne me", "kitne mein", "kitne rupee", "kitna paisa", "kimat", "kharcha", "budget", "quote", "quotation", "package", "plan", "plans", "कीमत", "कितना लगेगा", "कितने का", "कितने में", "कितने रुपये", "खर्च", "रेट", "भाव", "प्राइस", "बजट"] },
  { id: "demo", keys: ["demo", "trial", "free demo", "show me", "dikhao", "demonstration", "डेमो", "दिखाओ", "दिखाइए"] },
  { id: "contact", keys: ["contact", "phone", "call", "number", "mobile number", "email", "mail", "whatsapp", "reach", "talk", "baat", "sampark", "फोन", "नंबर", "कॉल", "संपर्क", "ईमेल", "व्हाट्सऐप", "व्हाट्सएप", "बात"] },
  { id: "address", keys: ["address", "location", "office", "where", "kahan", "kaha", "map", "visit", "branch", "पता", "ऑफिस", "कहाँ", "कहां", "लोकेशन", "ब्रांच"] },
  { id: "hours", keys: ["timing", "timings", "hours", "open", "close", "working hours", "kab", "samay", "समय", "टाइमिंग", "खुला"] },
  { id: "about", keys: ["about", "company", "who are you", "who is eduerpee", "eduerpee", "kaun", "aap kaun", "कंपनी", "कौन", "बारे"] },
  { id: "solutions", keys: ["solutions", "products", "software list", "what software", "which software", "all software", "सॉफ्टवेयर", "प्रोडक्ट", "समाधान"] },
  { id: "services", keys: ["services", "what do you do", "what you do", "kya karte", "सेवाएं", "सर्विस", "क्या करते"] },
  { id: "industries", keys: ["industries", "industry", "sectors", "sector", "उद्योग"] },
  { id: "timeline", keys: ["how long", "time lagega", "kitne din", "timeline", "go live", "setup time", "implementation", "कितने दिन", "कितना समय", "कब तक"] },
  { id: "support", keys: ["support", "training", "help after", "after sale", "maintenance", "ट्रेनिंग", "सपोर्ट"] },
  { id: "customise", keys: ["customise", "customize", "customization", "customisation", "changes", "modify", "custom feature", "बदलाव", "कस्टमाइज"] },
  { id: "migration", keys: ["migrate", "migration", "old data", "existing data", "excel", "data import", "पुराना डेटा", "डेटा"] },
  { id: "payment", keys: ["gst", "upi", "online payment", "payment gateway", "invoice", "billing", "जीएसटी", "पेमेंट"] },
  { id: "security", keys: ["secure", "security", "safe", "backup", "privacy", "सुरक्षित", "बैकअप", "सुरक्षा"] },
  { id: "deploy", keys: ["cloud or", "on premise", "on-premise", "server", "hosting", "online or offline", "offline", "ऑफलाइन", "सर्वर"] },
  { id: "mobile", keys: ["parent app", "mobile app for", "android companion", "app for parents", "पैरेंट ऐप"] },
  { id: "language", keys: ["hindi", "english", "language", "bhasha", "हिंदी", "भाषा", "अंग्रेजी"] },
  { id: "careers", keys: ["career", "careers", "job", "jobs", "hiring", "internship", "vacancy", "नौकरी", "करियर", "भर्ती"] },
  { id: "blog", keys: ["blog", "article", "articles", "guide", "ब्लॉग", "लेख"] },
  { id: "onsite", keys: ["on site", "onsite", "visit", "come to", "in person", "ghar aake", "aap aoge", "विज़िट", "आकर", "ऑन साइट"] },
  { id: "lead", keys: ["enquiry", "inquiry", "callback", "call back", "contact me", "call me", "talk to team", "talk to someone", "human", "agent", "executive", "book", "requirement", "interested", "connect me", "इंक्वायरी", "पूछताछ", "कॉल बैक", "मुझे कॉल", "टीम से बात", "रुचि", "जरूरत", "ज़रूरत", "बुक"] },
  { id: "whatsapp", keys: ["whatsapp", "whats app", "व्हाट्सऐप", "व्हाट्सएप"] },
  { id: "free", keys: ["free", "muft", "मुफ्त", "फ्री"] },
];

// ---------- answers ----------

const T = {
  en: {
    ask: "Anything else I can help with?",
    chipsMain: ["Our solutions", "Our services", "Pricing", "Book a free demo", "Contact details"],
    fallback:
      "I'm not sure I understood that. I can tell you about our software, services, pricing, setup, support and offices — or take your details so our team can call you back.",
    priceText:
      "Pricing depends on your requirements (number of students, users, branches and modules), so we give a quote after understanding your needs — usually together with a free demo. There are no fixed public prices on our site, so I won't guess a number.",
    demoText:
      "Yes — you can book a free demo with no commitment. We show the software configured for a business like yours. If you're in or near Azamgarh, we can also do the demo in person.",
    leadIntro: "Happy to help. I'll note a few details and pass them to our team on WhatsApp.",
    aboutText:
      "EduErpee Technology Private Limited builds ERP and business software (school, clinic, hospital, library, transport, inventory, HRMS and more), plus AI, cloud and IT services. Our registered office is in Azamgarh, Uttar Pradesh, with a branch in Greater Noida.",
    hoursText: (h: string) => `Our office hours are ${h}.`,
    thanks: "You're welcome! If you'd like our team to follow up, I can take your details.",
    bye: "Thank you for visiting EduErpee. Have a great day!",
    greeting: "Hello! I'm the EduErpee assistant. Ask me about our software and services, pricing, demos or our offices — or tell me what you need and I'll connect you with the team.",
    timeline: "Setup time depends on the product and your data, but most clients go live within days rather than months. We handle setup, data migration, training and onboarding. For an exact timeline, a short call with our team helps.",
    support: "Yes. We train your staff, help you go live, and keep supporting you afterwards. The team is reachable by phone, email and WhatsApp.",
    customise: "Yes. Every product can be configured to how your business works, and for needs that off-the-shelf software can't meet we build custom software from scratch. Tell me what you need and the team will confirm what's possible.",
    migration: "We can help move your existing records (for example from registers or spreadsheets) into the system. How long it takes depends on how organised the current data is.",
    payment: "Our products are built for India: GST-ready billing and UPI/online payment support are part of what we offer. Please confirm exact modules for your case with the team.",
    security: "We take data safety seriously and set up regular backups as part of deployment. For specifics about hosting and access control for your setup, our team can walk you through it.",
    deploy: "We can set things up on the cloud or on-premise, whichever suits you. Elsewhere in India and abroad we work remotely, and visit on request.",
    mobile: "Our School ERP includes a parent portal and an Android companion app for attendance, fees and results. Other products can be extended with mobile apps on request.",
    language: "Our products come with a Hindi and English interface, and this website is available in 7 languages.",
    careers: "We're always happy to hear from motivated people. See our Careers page for current openings.",
    blog: "We publish guides on ERP, cloud, AI and school software. Here's the blog:",
    onsite: "Our registered office is in Azamgarh, so on-site demos and training are straightforward there. For other cities we work remotely and can visit on request.",
    free: "You can book a free demo with no commitment. Software and services are quoted after understanding your requirements.",
    industries: (names: string) => `We work across industries including: ${names}.`,
    city: (c: string) =>
      /noida|delhi|नोएडा|दिल्ली/i.test(c)
        ? "We have a branch in Greater Noida (Delhi NCR) for on-site support in the region."
        : "Our registered office is in Azamgarh, Uttar Pradesh. We serve Purvanchal cities like Mau, Varanasi, Gorakhpur, Lucknow and Jaunpur remotely, with on-site visits on request.",
    seeMore: "See details",
    features: "Key features",
    forWhom: "Who it is for",
    getDemo: "Book a demo for this",
  },
  hi: {
    ask: "और कुछ जानना चाहेंगे?",
    chipsMain: ["हमारे सॉफ्टवेयर", "हमारी सेवाएं", "कीमत", "फ्री डेमो बुक करें", "संपर्क विवरण"],
    fallback:
      "मैं यह ठीक से समझ नहीं पाया। मैं हमारे सॉफ्टवेयर, सेवाएं, कीमत, सेटअप, सपोर्ट और ऑफिस के बारे में बता सकता हूँ — या आपकी जानकारी लेकर हमारी टीम से कॉल करवा सकता हूँ।",
    priceText:
      "कीमत आपकी ज़रूरत (छात्र/यूज़र/ब्रांच की संख्या और मॉड्यूल) पर निर्भर करती है। इसलिए हम आपकी ज़रूरत समझकर कोटेशन देते हैं — आमतौर पर फ्री डेमो के साथ। हमारी साइट पर कोई तय कीमत नहीं है, इसलिए मैं अंदाज़े से कोई रकम नहीं बताऊँगा।",
    demoText:
      "जी हाँ — आप बिना किसी बाध्यता के फ्री डेमो बुक कर सकते हैं। हम आपके जैसे बिज़नेस के लिए सेट किया हुआ सॉफ्टवेयर दिखाते हैं। आप आज़मगढ़ या आसपास हैं तो डेमो आमने-सामने भी हो सकता है।",
    leadIntro: "ज़रूर। मैं कुछ जानकारी लेकर हमारी टीम को WhatsApp पर भेज दूँगा।",
    aboutText:
      "EduErpee Technology Private Limited ERP और बिज़नेस सॉफ्टवेयर (स्कूल, क्लिनिक, हॉस्पिटल, लाइब्रेरी, ट्रांसपोर्ट, इन्वेंटरी, HRMS आदि) के साथ AI, क्लाउड और IT सेवाएं देती है। हमारा रजिस्टर्ड ऑफिस आज़मगढ़, उत्तर प्रदेश में है और एक ब्रांच ग्रेटर नोएडा में।",
    hoursText: (h: string) => `हमारे ऑफिस का समय: ${h}।`,
    thanks: "आपका स्वागत है! चाहें तो मैं आपकी जानकारी लेकर टीम से फॉलो-अप करवा दूँ।",
    bye: "EduErpee पर आने के लिए धन्यवाद। आपका दिन शुभ हो!",
    greeting: "नमस्ते! मैं EduErpee का असिस्टेंट हूँ। हमारे सॉफ्टवेयर, सेवाएं, कीमत, डेमो या ऑफिस के बारे में पूछिए — या अपनी ज़रूरत बताइए, मैं टीम से जोड़ दूँगा।",
    timeline: "सेटअप का समय प्रोडक्ट और आपके डेटा पर निर्भर करता है, पर ज़्यादातर क्लाइंट कुछ दिनों में लाइव हो जाते हैं। सेटअप, डेटा माइग्रेशन, ट्रेनिंग और ऑनबोर्डिंग हम संभालते हैं। सटीक समय के लिए टीम से एक छोटी कॉल मदद करेगी।",
    support: "जी हाँ। हम आपके स्टाफ को ट्रेनिंग देते हैं, लाइव होने में मदद करते हैं और उसके बाद भी सपोर्ट करते हैं। टीम फोन, ईमेल और WhatsApp पर उपलब्ध है।",
    customise: "जी हाँ। हर प्रोडक्ट को आपके काम के तरीके के हिसाब से सेट किया जा सकता है, और जो ज़रूरत रेडीमेड सॉफ्टवेयर से पूरी नहीं होती उसके लिए हम कस्टम सॉफ्टवेयर शुरू से बनाते हैं। अपनी ज़रूरत बताइए, टीम बताएगी क्या संभव है।",
    migration: "हम आपके मौजूदा रिकॉर्ड (जैसे रजिस्टर या स्प्रेडशीट) सिस्टम में लाने में मदद करते हैं। कितना समय लगेगा यह आपके मौजूदा डेटा की व्यवस्था पर निर्भर है।",
    payment: "हमारे प्रोडक्ट भारत के लिए बने हैं: GST-रेडी बिलिंग और UPI/ऑनलाइन पेमेंट सपोर्ट हमारी ऑफरिंग का हिस्सा हैं। आपके केस के सही मॉड्यूल टीम से कन्फर्म कर लें।",
    security: "हम डेटा सुरक्षा को गंभीरता से लेते हैं और डिप्लॉयमेंट के साथ नियमित बैकअप सेट करते हैं। आपके सेटअप में होस्टिंग और एक्सेस कंट्रोल की जानकारी टीम विस्तार से देगी।",
    deploy: "हम क्लाउड या ऑन-प्रेमाइज़ — जो आपको सूट करे — पर सेटअप कर सकते हैं। भारत के अन्य शहरों और विदेश में हम रिमोट काम करते हैं और ज़रूरत पर विज़िट भी।",
    mobile: "हमारे स्कूल ERP में पैरेंट पोर्टल और अटेंडेंस, फीस व रिज़ल्ट के लिए Android कम्पैनियन ऐप शामिल है। बाकी प्रोडक्ट के लिए मांग पर मोबाइल ऐप जोड़ी जा सकती है।",
    language: "हमारे प्रोडक्ट हिंदी और अंग्रेज़ी इंटरफ़ेस के साथ आते हैं, और यह वेबसाइट 7 भाषाओं में है।",
    careers: "मेहनती लोगों से मिलकर हमें खुशी होगी। मौजूदा अवसरों के लिए करियर पेज देखें।",
    blog: "हम ERP, क्लाउड, AI और स्कूल सॉफ्टवेयर पर गाइड प्रकाशित करते हैं। यह रहा ब्लॉग:",
    onsite: "हमारा रजिस्टर्ड ऑफिस आज़मगढ़ में है, इसलिए वहाँ ऑन-साइट डेमो और ट्रेनिंग आसान है। दूसरे शहरों में हम रिमोट काम करते हैं और मांग पर विज़िट कर सकते हैं।",
    free: "आप बिना बाध्यता के फ्री डेमो बुक कर सकते हैं। सॉफ्टवेयर और सेवाओं का कोटेशन आपकी ज़रूरत समझकर दिया जाता है।",
    industries: (names: string) => `हम कई उद्योगों में काम करते हैं, जैसे: ${names}।`,
    city: (c: string) =>
      /noida|delhi|नोएडा|दिल्ली/i.test(c)
        ? "ग्रेटर नोएडा (दिल्ली NCR) में हमारी ब्रांच है, जहाँ से क्षेत्र में ऑन-साइट सपोर्ट मिलता है।"
        : "हमारा रजिस्टर्ड ऑफिस आज़मगढ़, उत्तर प्रदेश में है। मऊ, वाराणसी, गोरखपुर, लखनऊ और जौनपुर जैसे पूर्वांचल शहरों में हम रिमोट सेवा देते हैं और मांग पर ऑन-साइट विज़िट भी।",
    seeMore: "विवरण देखें",
    features: "मुख्य फीचर",
    forWhom: "किनके लिए",
    getDemo: "इसके लिए डेमो बुक करें",
  },
} as const;

export function ui(lang: Lang) {
  return T[lang];
}

function solutionReply(k: Knowledge, sol: Solution): Reply {
  const t = T[k.lang];
  const d = k.details[sol.id];
  const lines = [`${sol.title} — ${sol.description}`];
  if (d) {
    lines.push(`${t.forWhom}: ${d.whoFor}`);
    lines.push(`${t.features}: ${d.highlights.map((h) => h.title).join(", ")}.`);
  } else if (sol.features.length) {
    lines.push(`${t.features}: ${sol.features.join(", ")}.`);
  }
  return {
    text: lines.join("\n\n"),
    links: [{ label: t.seeMore, href: `${k.base}${sol.href}` }],
    chips: [t.getDemo, k.lang === "hi" ? "कीमत" : "Pricing", k.lang === "hi" ? "सेटअप में कितना समय?" : "How long is setup?"],
  };
}

function faqReply(k: Knowledge, sol: Solution, text: string): Reply | null {
  const d = k.details[sol.id];
  if (!d) return null;
  let best: { q: string; a: string } | null = null;
  let bestScore = 0;
  for (const f of d.faqs) {
    const s = score(text, normalise(f.q).split(" ").filter((w) => w.length > 3));
    if (s > bestScore) {
      bestScore = s;
      best = f;
    }
  }
  return best && bestScore >= 6 ? { text: best.a, links: [{ label: T[k.lang].seeMore, href: `${k.base}${sol.href}` }] } : null;
}

function serviceReply(k: Knowledge, svc: Service): Reply {
  const t = T[k.lang];
  return {
    text: `${svc.title} — ${svc.description}`,
    links: [{ label: t.seeMore, href: `${k.base}${svc.href}` }],
    chips: [k.lang === "hi" ? "टीम से बात करें" : "Talk to the team", k.lang === "hi" ? "कीमत" : "Pricing"],
  };
}

function contactText(k: Knowledge): string {
  const c = k.contact;
  return k.lang === "hi"
    ? `फोन/WhatsApp: ${c.phone}\nईमेल: ${c.email}\nसमय: ${c.hours}\n\nआज़मगढ़: ${c.azamgarh}\nमऊ: ${c.mau}\nग्रेटर नोएडा: ${c.noida}`
    : `Phone/WhatsApp: ${c.phone}\nEmail: ${c.email}\nHours: ${c.hours}\n\nAzamgarh (registered office): ${c.azamgarh}\nMau (office): ${c.mau}\nGreater Noida (branch): ${c.noida}`;
}

// ---------- main entry ----------

export function answer(input: string, k: Knowledge): Reply {
  const t = T[k.lang];
  const text = normalise(input);
  if (!text) return { text: t.fallback, chips: [...t.chipsMain] };

  // 1) specific solution / service
  let bestSol: { sol: Solution; s: number } | null = null;
  for (const sol of k.solutions) {
    const s = score(text, [...(solutionKeys[sol.id] ?? []), sol.title]);
    if (s > (bestSol?.s ?? 0)) bestSol = { sol, s };
  }
  let bestSvc: { svc: Service; s: number } | null = null;
  for (const svc of k.services) {
    const s = score(text, [...(serviceKeys[svc.id] ?? []), svc.title]);
    if (s > (bestSvc?.s ?? 0)) bestSvc = { svc, s };
  }

  // 2) general intents
  let bestIntent: { id: string; s: number } | null = null;
  for (const it of intents) {
    const s = score(text, it.keys);
    if (s >= (it.min ?? 3) && s > (bestIntent?.s ?? 0)) bestIntent = { id: it.id, s };
  }

  // A product question that also says "price"/"demo" should still start from the product.
  const solS = bestSol?.s ?? 0;
  const svcS = bestSvc?.s ?? 0;
  const intS = bestIntent?.s ?? 0;

  const wantsPrice = score(text, intents.find((i) => i.id === "price")!.keys) >= 3;
  const wantsDemo = score(text, intents.find((i) => i.id === "demo")!.keys) >= 3;
  const wantsLead = score(text, intents.find((i) => i.id === "lead")!.keys) >= 3;

  if (wantsLead && !wantsPrice) return { text: t.leadIntro, action: "lead" };
  if (wantsPrice) return { text: t.priceText, chips: [k.lang === "hi" ? "डेमो/कोटेशन चाहिए" : "Get a quote & demo", ...t.chipsMain.slice(0, 2)] };
  if (wantsDemo && solS < 6 && svcS < 6) return { text: t.demoText, action: "lead", chips: [] };

  if (solS >= 3 && solS >= svcS && solS >= intS - 1) {
    const sol = bestSol!.sol;
    const faq = faqReply(k, sol, text);
    return faq ?? solutionReply(k, sol);
  }
  if (svcS >= 3 && svcS >= intS - 1) return serviceReply(k, bestSvc!.svc);

  if (bestIntent) {
    switch (bestIntent.id) {
      case "greeting":
        return { text: t.greeting, chips: [...t.chipsMain] };
      case "thanks":
        return { text: t.thanks, chips: [k.lang === "hi" ? "टीम से बात करें" : "Talk to the team"] };
      case "bye":
        return { text: t.bye };
      case "demo":
        return { text: t.demoText, action: "lead" };
      case "contact":
        return {
          text: contactText(k),
          action: "whatsapp",
          chips: [k.lang === "hi" ? "कॉल बैक चाहिए" : "Request a call back"],
        };
      case "whatsapp":
        return { text: k.lang === "hi" ? "आप सीधे WhatsApp पर हमें लिख सकते हैं।" : "You can message us directly on WhatsApp.", action: "whatsapp" };
      case "address":
        return { text: contactText(k), links: [{ label: k.lang === "hi" ? "लोकेशन पेज" : "Locations page", href: `${k.base}/locations` }] };
      case "hours":
        return { text: t.hoursText(k.contact.hours) };
      case "about":
        return { text: t.aboutText, links: [{ label: k.lang === "hi" ? "हमारे बारे में" : "About us", href: `${k.base}/about` }], chips: [...t.chipsMain] };
      case "solutions":
        return {
          text: (k.lang === "hi" ? "हमारे रेडी-टू-डिप्लॉय सॉफ्टवेयर:\n" : "Our ready-to-deploy software:\n") + k.solutions.map((s) => `• ${s.title}`).join("\n"),
          chips: k.solutions.slice(0, 6).map((s) => s.title),
          links: [{ label: k.lang === "hi" ? "सभी सॉफ्टवेयर" : "All solutions", href: `${k.base}/solutions` }],
        };
      case "services":
        return {
          text: (k.lang === "hi" ? "हमारी सेवाएं:\n" : "Our services:\n") + k.services.map((s) => `• ${s.title}`).join("\n"),
          chips: k.services.slice(0, 6).map((s) => s.title),
          links: [{ label: k.lang === "hi" ? "सभी सेवाएं" : "All services", href: `${k.base}/services` }],
        };
      case "industries":
        return {
          text: t.industries(k.industries.slice(0, 10).map((i) => i.title).join(", ")),
          links: [{ label: k.lang === "hi" ? "उद्योग" : "Industries", href: `${k.base}/industries` }],
        };
      case "timeline":
        return { text: t.timeline, chips: [k.lang === "hi" ? "टीम से बात करें" : "Talk to the team"] };
      case "support":
        return { text: t.support };
      case "customise":
        return { text: t.customise, chips: [k.lang === "hi" ? "टीम से बात करें" : "Talk to the team"] };
      case "migration":
        return { text: t.migration };
      case "payment":
        return { text: t.payment };
      case "security":
        return { text: t.security };
      case "deploy":
        return { text: t.deploy };
      case "mobile":
        return { text: t.mobile };
      case "language":
        return { text: t.language };
      case "careers":
        return { text: t.careers, links: [{ label: k.lang === "hi" ? "करियर" : "Careers", href: `${k.base}/careers` }] };
      case "blog":
        return { text: t.blog, links: [{ label: "Blog", href: `${k.base}/blog` }] };
      case "onsite":
        return { text: t.onsite };
      case "free":
        return { text: t.free, action: "lead" };
      case "lead":
        return { text: t.leadIntro, action: "lead" };
    }
  }

  if (score(text, CITY_NAMES) >= 3) return { text: t.city(text), chips: [k.lang === "hi" ? "टीम से बात करें" : "Talk to the team"] };

  return { text: t.fallback, chips: [...t.chipsMain, k.lang === "hi" ? "टीम से बात करें" : "Talk to the team"] };
}
