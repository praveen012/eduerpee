import type { ServiceCityPage } from "./serviceCityTypes";

// Pharmacy / medical-store website pages for the UP FSDA public-website directive.
// English only. Honesty rules: only Azamgarh (HQ), Mau and Greater Noida are real offices;
// every other place is remote delivery with on-site visits on request. No prices (quote on
// request), no setup-time promises, no penalty or "100% legal" claims, no client names. The
// directive itself is described as reported (public website with licence, pharmacist, premises
// and weekly stock details, plus a website URL / QR code at the billing counter) and every page
// tells the reader to check the latest official FSDA notice. Each page's context paragraphs and
// FAQs are written for that place rather than one template with the city name swapped.

const sc = (
  slug: string,
  cityName: string,
  seoTitle: string,
  seoDescription: string,
  heroDescription: string,
  context: string[],
  faqs: { question: string; answer: string }[],
  isHq = false
): ServiceCityPage => ({
  service: "pharmacy",
  slug,
  isHq,
  en: {
    cityName,
    seoTitle,
    seoDescription,
    heroDescription,
    // Shops are called "medical store", "chemist shop" and "pharmacy" interchangeably in UP, so each
    // page says so once in plain words and answers the question in an FAQ.
    context: [
      ...context,
      `Medical store website in ${cityName}: whether you call your shop a medical store, a chemist shop or a pharmacy, the website we build is the same. It is a public page with your shop name, drug licence details, registered pharmacist, premises and weekly stock list, plus a QR code for the billing counter. A hospital pharmacy can use it too. Please verify the latest requirements once with UP FSDA (UPFSDA) before you go live.`,
    ],
    faqs: [
      ...faqs,
      {
        question: `Do you build a website for a medical store or chemist shop in ${cityName}?`,
        answer: `Yes. "Medical store", "chemist shop" and "pharmacy" mean the same shop here, and the website is built for all of them. Please verify what applies to your shop with UPFSDA (UP FSDA) once, and contact us for a quote.`,
      },
    ],
  },
});

const QUOTE =
  "We do not publish fixed prices. The quote depends on how many shops or counters you run and what you need on the site, and we give it after a short conversation about your pharmacy.";

export const pharmacyCityPages: ServiceCityPage[] = [
  sc(
    "azamgarh",
    "Azamgarh",
    "Pharmacy Website Development in Azamgarh (UP FSDA)",
    "Website and QR code for Azamgarh medical stores: licence, pharmacist and weekly stock pages as per the UP FSDA directive. Built by EduErpee, Azamgarh.",
    "Medical-store websites for Azamgarh, built and supported by a team based in the city, with the registered office at Mubarakpur.",
    [
      "Uttar Pradesh's drug regulator, FSDA, has directed retail pharmacies to run a public website that shows the shop's drug licence, the registered pharmacist, the licensed premises and the medicine stock, updated every week. The website address or a QR code has to be displayed at the billing counter so a customer can reach it.",
      "EduErpee is headquartered in Azamgarh, so a chemist in the city or in the surrounding tehsils can meet the team in person instead of dealing with an unknown vendor. We build the website, set up a simple way to update the weekly stock list, and prepare the QR code for the counter. Please check the latest official FSDA notice for the exact requirements that apply to your shop.",
    ],
    [
      {
        question: "Can someone from your Azamgarh team visit my medical store?",
        answer:
          "Yes. Our registered office is in Mubarakpur, Azamgarh, so a visit to a shop in the city or nearby area is easy to arrange. Remote setup is also possible.",
      },
      {
        question: "Who updates the weekly stock list?",
        answer:
          "The website has a simple stock-update panel that you or your staff use each week. If you prefer, we can discuss support for updating it as part of your plan.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ],
    true
  ),
  sc(
    "mau",
    "Mau",
    "Pharmacy Website Development in Mau (UP FSDA)",
    "Medical store website and QR code for Mau chemists: licence, pharmacist and weekly stock pages per UP FSDA. EduErpee has an office in Mau.",
    "Pharmacy websites for Mau, with a local EduErpee office at Muhammadabad Gohna and the main team in neighbouring Azamgarh.",
    [
      "A medical store in Mau now has one more thing to keep in order alongside its register and stock: a public website with the drug licence, the pharmacist's details and a weekly medicine stock list, as directed by UP FSDA. The shop also has to show the website address or a QR code at the billing counter.",
      "EduErpee has an office in Mau, at Shankar Tiraha near Muhammadabad Gohna Market, and its main team in Azamgarh next door. That means a chemist in Mau city, Muhammadabad Gohna or nearby can talk to a team that is actually close. We build the website, the weekly stock-update panel and the counter QR code. Do check the latest FSDA notice for what applies to your licence type.",
    ],
    [
      {
        question: "Is there a local office in Mau?",
        answer:
          "Yes. We have an office at Shankar Tiraha, Near Yuva Collection, Muhammadabad Gohna Market, Mau, in addition to our registered office in Azamgarh.",
      },
      {
        question: "What does the website have to show?",
        answer:
          "As reported for the UP FSDA directive: the shop name, drug licence number and licence holder, the registered pharmacist with registration number and photograph, the licensed premises and the weekly medicine stock. Please confirm the details with the latest official notice.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "varanasi",
    "Varanasi",
    "Pharmacy Website Development in Varanasi (UP FSDA)",
    "Website and QR code for Varanasi medical stores and hospital pharmacies: licence, pharmacist, stock and PTR/PTC pages per UP FSDA. By EduErpee.",
    "Pharmacy websites for Varanasi's medical stores and hospital pharmacies, set up and supported remotely by EduErpee.",
    [
      "Varanasi is the main medical hub for a wide part of eastern Uttar Pradesh, with chemists clustered around its hospitals and a large number of shops serving patients who travel in from other districts. Under the UP FSDA directive each retail pharmacy has to run a public website with its licence, pharmacist and weekly stock details.",
      "For a shop owner with more than one counter, or a hospital pharmacy, keeping each site accurate every week is the real work. We build the website with a simple stock-update panel, a profile page for the licence and the pharmacist, and the QR code for the billing counter. Hospital pharmacies can also show the PTR and PTC rate list. We work with Varanasi shops remotely and can visit on request from the Azamgarh team.",
    ],
    [
      {
        question: "Can one account manage several pharmacy counters?",
        answer:
          "We can discuss a setup that fits the number of shops or counters you run. Tell us how many and we will explain the options when we quote.",
      },
      {
        question: "Does a hospital pharmacy need anything extra?",
        answer:
          "The directive as reported also asks hospital pharmacies to show purchase and selling price details. Our website includes a PTR and PTC rate list for this. Please check the latest official notice for what applies to you.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "lucknow",
    "Lucknow",
    "Pharmacy Website Development in Lucknow (UP FSDA)",
    "Medical store website and QR code for Lucknow chemists: licence, pharmacist and weekly stock pages as per UP FSDA. Remote setup by EduErpee.",
    "Pharmacy websites for Lucknow, delivered remotely by EduErpee with on-site visits available on request.",
    [
      "Lucknow is the state capital and has a very large number of retail pharmacies, from neighbourhood chemists to shops attached to private hospitals. The UP FSDA directive applies across Uttar Pradesh, so each of these shops needs a public website with licence, pharmacist and weekly stock details, and a website address or QR code at the billing counter.",
      "EduErpee is based in Azamgarh and serves Lucknow remotely. We do not have an office in Lucknow, so setup, training and support are done online, and a visit can be arranged on request. We build the website, the weekly stock-update panel and the counter QR code. Check the latest FSDA notice for the exact requirements for your shop.",
    ],
    [
      {
        question: "You do not have an office in Lucknow. How does support work?",
        answer:
          "Demo, setup, training and support are done remotely by phone, WhatsApp and screen sharing. An on-site visit can be arranged on request.",
      },
      {
        question: "Can a hospital-attached pharmacy use this?",
        answer:
          "Yes. We can add a PTR and PTC rate list, which the directive as reported asks hospital pharmacies to show. Please verify the specifics against the official notice.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "ballia",
    "Ballia",
    "Pharmacy Website Development in Ballia (UP FSDA)",
    "Website and QR code for Ballia medical stores: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup by EduErpee, Azamgarh.",
    "Pharmacy websites for Ballia's medical stores, set up remotely by EduErpee in the neighbouring Azamgarh division.",
    [
      "Ballia sits at the eastern edge of Uttar Pradesh, close to the Bihar border, and its chemists serve patients from the district's towns and from villages on both sides of the Ganga. Each retail pharmacy now has to maintain a public website under the UP FSDA directive, showing the licence, the registered pharmacist and a stock list that is updated weekly.",
      "Many smaller shops do not have a website, a domain or anyone to keep it updated. We set all of that up for you: the website, a simple weekly stock-update panel and the QR code to display at the counter. We work with Ballia shops remotely from our Azamgarh office, which is in the same division, and can visit on request.",
    ],
    [
      {
        question: "I have never had a website. Can you handle everything?",
        answer:
          "Yes. We set up the website and the address, add your licence and pharmacist details, and show you how to update the weekly stock list.",
      },
      {
        question: "Do I need a computer to update stock?",
        answer:
          "The stock-update panel works on a phone as well as on a computer, so a shop owner can update it from either.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "ghazipur",
    "Ghazipur",
    "Pharmacy Website Development in Ghazipur (UP FSDA)",
    "Website and QR code for Ghazipur medical stores and hospital pharmacies: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup, EduErpee.",
    "Pharmacy websites for Ghazipur's chemists and hospital pharmacies, set up remotely by a team based in Azamgarh.",
    [
      "Ghazipur lies on the Ganga between Varanasi and Ballia, and its medical stores serve both the city and the villages around it. The UP FSDA directive asks every retail pharmacy in the state to keep a public website with its drug licence, the registered pharmacist, the premises and the weekly medicine stock.",
      "Chemists here often run a busy counter with little time for anything else, so we keep the work on your side small. We build the website, give you a stock-update panel that takes a few minutes each week and prepare a QR code for the counter. Setup and training are done remotely from our Azamgarh office, with visits available on request. Please check the latest FSDA notice for what applies to your shop.",
    ],
    [
      {
        question: "How much of my time does the weekly update take?",
        answer:
          "That depends on how large your stock list is. The panel is designed to be quick to use, and we can show you the simplest way to do it during training.",
      },
      {
        question: "Can you set it up without visiting Ghazipur?",
        answer:
          "Yes. Setup and training can be done remotely, and a visit can be arranged on request.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "jaunpur",
    "Jaunpur",
    "Pharmacy Website Development in Jaunpur (UP FSDA)",
    "Website and QR code for Jaunpur medical stores: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup by EduErpee, Azamgarh.",
    "Pharmacy websites for Jaunpur, set up remotely by EduErpee, whose Azamgarh office is the neighbouring district.",
    [
      "Jaunpur lies between Varanasi and Azamgarh, so many of its patients and its medicine supply move along the same roads that connect those cities. Under the UP FSDA directive, a medical store in Jaunpur has to have a public website with licence and pharmacist details and a stock list updated every week.",
      "Because Jaunpur is next to Azamgarh, our team can reach Jaunpur shops without much travel when a visit is needed. Most of the work is done remotely: we build the website, the stock-update panel and the QR code for your billing counter. Please read the latest official FSDA notice to confirm what your licence type needs.",
    ],
    [
      {
        question: "Is the Azamgarh team close enough to visit Jaunpur?",
        answer:
          "Azamgarh and Jaunpur are neighbouring districts, so a visit on request is practical, though most setup is done remotely.",
      },
      {
        question: "What goes on the pharmacist's profile page?",
        answer:
          "As reported for the directive, the pharmacist's name, registration number and photograph, along with the drug licence details of the shop.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "gorakhpur",
    "Gorakhpur",
    "Pharmacy Website Development in Gorakhpur (UP FSDA)",
    "Medical store website and QR code for Gorakhpur chemists: licence, pharmacist, stock and PTR/PTC pages per UP FSDA. Remote setup by EduErpee.",
    "Pharmacy websites for Gorakhpur's medical stores and hospital pharmacies, delivered remotely from Azamgarh.",
    [
      "Gorakhpur is the largest city in the eastern part of the state and a regional medical centre, with hospitals, nursing homes and a dense network of chemists around them. The UP FSDA directive requires each retail pharmacy to run a public website with licence, pharmacist and weekly stock information, and hospital pharmacies are also asked to show purchase and selling prices.",
      "We build the pharmacy website, the weekly stock-update panel and the QR code for the counter, along with a PTR and PTC rate list for hospital pharmacies. EduErpee is based in Azamgarh and serves Gorakhpur remotely; there is no Gorakhpur office, and visits can be arranged on request. Check the latest FSDA notice for what applies to your shop.",
    ],
    [
      {
        question: "We run a pharmacy inside a nursing home. Can the site show PTR and PTC prices?",
        answer:
          "Yes, the website can carry a PTR and PTC rate list. Please check the official FSDA notice for the exact disclosure expected from your type of pharmacy.",
      },
      {
        question: "Do you have an office in Gorakhpur?",
        answer:
          "No. We work from Azamgarh, Mau and Greater Noida, and serve Gorakhpur remotely, with on-site visits on request.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "deoria",
    "Deoria",
    "Pharmacy Website Development in Deoria (UP FSDA)",
    "Website and QR code for Deoria medical stores: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup by EduErpee, Azamgarh.",
    "Pharmacy websites for Deoria's chemists and hospital pharmacies, set up remotely by EduErpee.",
    [
      "Deoria is in the Gorakhpur division of eastern Uttar Pradesh, with chemists in the district town and in the smaller markets around it. The UP FSDA directive applies to all of them: a public website with licence and pharmacist details, the premises, and medicine stock updated every week, with the website address or a QR code at the billing counter.",
      "A shop in a smaller market should not have to chase a Delhi or Lucknow vendor for this. We build the website and the weekly stock-update panel for you, set up the QR code for the counter and train you remotely. Our team in Azamgarh can visit Deoria on request. Please confirm the requirements for your licence in the latest FSDA notice.",
    ],
    [
      {
        question: "Can a small village-market chemist use this?",
        answer:
          "Yes. The website and the stock-update panel are designed to be simple enough for a single-counter shop.",
      },
      {
        question: "How is support provided after the site is live?",
        answer:
          "By phone and WhatsApp, with remote help for updating stock or fixing something on the site.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "mirzapur",
    "Mirzapur",
    "Pharmacy Website Development in Mirzapur (UP FSDA)",
    "Website and QR code for Mirzapur medical stores: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup by EduErpee, Azamgarh.",
    "Pharmacy websites for Mirzapur, delivered remotely by EduErpee with visits available on request.",
    [
      "Mirzapur sits between Varanasi and Prayagraj and is the head of the Vindhyachal region, so its chemists serve a mix of town customers and people from rural and hill areas nearby. Each retail pharmacy must now have a public website under the UP FSDA directive, with the licence, the pharmacist and a stock list updated weekly.",
      "We build the pharmacy website, the weekly stock-update panel and the QR code for your counter, and we handle the domain and hosting. We serve Mirzapur remotely from Azamgarh, with visits on request. Please check the latest FSDA notice to see exactly what your shop has to display.",
    ],
    [
      {
        question: "Do you take care of the domain name and hosting?",
        answer:
          "Yes, we help set up the website address and hosting as part of the work, and we will explain what is included in the quote.",
      },
      {
        question: "Is the site mobile-friendly?",
        answer:
          "Yes. Customers will mostly open it by scanning the QR code on a phone, so the site is built to work well on mobile.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "ayodhya",
    "Ayodhya",
    "Pharmacy Website Development in Ayodhya (UP FSDA)",
    "Website and QR code for Ayodhya medical stores: licence, pharmacist and weekly stock pages per UP FSDA. Remote setup by EduErpee, Azamgarh.",
    "Pharmacy websites for Ayodhya's medical stores, set up remotely by EduErpee with visits on request.",
    [
      "Ayodhya is a pilgrimage and tourist city, so its chemists serve residents and also a steady flow of visitors who need medicines at short notice. The UP FSDA directive applies here as everywhere in the state: a public website with the shop's licence, the pharmacist's details and a weekly stock list, with the website address or QR code shown at the billing counter.",
      "A QR code at the counter is especially useful when many of your customers are visitors from outside the city. We build the pharmacy website, the weekly stock-update panel and the counter QR code, and we serve Ayodhya remotely from Azamgarh with visits on request. Please check the latest official FSDA notice for the details that apply to your shop.",
    ],
    [
      {
        question: "Why does the QR code matter for Ayodhya shops?",
        answer:
          "The directive asks shops to show the website address or a QR code at the counter. A customer who is visiting the city can scan it and see your licence, pharmacist and stock without asking anyone.",
      },
      {
        question: "Can you support us without being in Ayodhya?",
        answer:
          "Yes. Setup, training and support are done remotely, and a visit can be arranged on request.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
  sc(
    "purvanchal",
    "Purvanchal",
    "Pharmacy Website Development in Purvanchal (UP FSDA)",
    "Website, QR code and weekly stock panel for medical stores across Purvanchal (Azamgarh, Mau, Varanasi, Gorakhpur and more) per the UP FSDA directive. EduErpee.",
    "Pharmacy websites for medical stores and hospital pharmacies across Purvanchal, built by a team with offices in Azamgarh and Mau.",
    [
      "Uttar Pradesh's drug regulator has directed retail pharmacies to run a public website showing the drug licence, the registered pharmacist, the licensed premises and the medicine stock, updated each week, and to display the website address or a QR code at the billing counter. Hospital pharmacies are also asked to show purchase and selling prices (PTR and PTC).",
      "EduErpee builds this for chemists across Purvanchal, including Azamgarh, Mau, Varanasi, Gorakhpur, Ballia, Ghazipur, Jaunpur, Deoria, Mirzapur and Ayodhya, with offices in Azamgarh and Mau and remote delivery everywhere else. Each site comes with a licence and pharmacist profile, a weekly stock-update panel, a PTR and PTC list for hospital pharmacies and a QR code for the counter. The directive can be updated, so please check the latest official FSDA notice before you finalise what your shop shows.",
    ],
    [
      {
        question: "Which parts of Purvanchal do you serve?",
        answer:
          "We work with pharmacies across the region. Azamgarh and Mau have our offices, and we serve other districts remotely with on-site visits on request.",
      },
      {
        question: "What is included in the website?",
        answer:
          "A licence and registered-pharmacist profile, a weekly medicine stock list with an easy update panel, a PTR and PTC rate list for hospital pharmacies, and a QR code for the billing counter.",
      },
      { question: "How is the price decided?", answer: QUOTE },
    ]
  ),
];
