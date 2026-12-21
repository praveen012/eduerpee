// "School ERP Software in <city>" landing pages (src/pages/SchoolErpCityPage.tsx, route
// /school-erp-software/:citySlug). These target the service+city queries local competitors
// already rank for. Same honesty rules as cityPages.ts: the only real office is Azamgarh, so
// every other city is "remote delivery, on-site visits on request"; no invented clients,
// statistics or testimonials; features listed here must exist in the School Management ERP
// solution in content.ts (admissions, attendance, fees, exams, parent portal, payroll,
// library, Android companion app). Each city's `schoolContext` and `faqs` are deliberately
// different per city (not one template with the name swapped) to avoid doorway-page patterns.

export interface SchoolErpCityFaq {
  question: string;
  answer: string;
}

export interface SchoolErpCityCopy {
  cityName: string;
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  schoolContext: string[];
  faqs: SchoolErpCityFaq[];
}

export interface SchoolErpCityPage {
  slug: string;
  isHq: boolean;
  en: SchoolErpCityCopy;
  hi: SchoolErpCityCopy;
}

export const schoolErpFeatures = [
  "Online admissions and student records",
  "Daily attendance tracking and parent communication",
  "Fee collection, receipts and dues tracking",
  "Exams, marksheets and report cards",
  "Parent portal and Android companion app",
  "Staff payroll and library management",
];

export const schoolErpCityPages: SchoolErpCityPage[] = [
  {
    slug: "azamgarh",
    isHq: true,
    en: {
      cityName: "Azamgarh",
      seoTitle: "School ERP Software in Azamgarh",
      seoDescription:
        "School management ERP for Azamgarh schools — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, headquartered in Azamgarh with in-person demos and setup.",
      heroDescription:
        "A complete school management system for Azamgarh schools, supported by a team based in the city itself — demos, setup and staff training happen in person.",
      schoolContext: [
        "Many Azamgarh schools still collect fees on paper receipts, mark attendance in registers and prepare report cards by hand or in separate spreadsheets. That works until the school grows: dues get missed, parents ask for fee statements that take hours to compile, and results season turns into weeks of manual entry.",
        "EduErpee's School Management ERP puts admissions, attendance, fees, exams and parent communication in one system. Because our office is in Azamgarh, a school can see a live demo in person, get the software set up on site, and have its staff trained at the school rather than over a video call.",
      ],
      faqs: [
        {
          question: "Can an Azamgarh school get an in-person demo?",
          answer:
            "Yes. Our office is at 519/216A, KATRA, Mubarak Pur, Azamgarh – Sadar, and the team can also visit your school to walk through the software with your principal and office staff.",
        },
        {
          question: "Does the school ERP work for both UP Board and CBSE/ICSE schools?",
          answer:
            "The exam and report-card module is configured to your school's grading pattern and report-card format, so it can be set up for the board your school follows.",
        },
      ],
    },
    hi: {
      cityName: "आज़मगढ़",
      seoTitle: "आज़मगढ़ में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "आज़मगढ़ के स्कूलों के लिए स्कूल मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, जिसका मुख्यालय आज़मगढ़ में है, आमने-सामने डेमो और सेटअप के साथ।",
      heroDescription:
        "आज़मगढ़ के स्कूलों के लिए पूरा स्कूल मैनेजमेंट सिस्टम, उसी शहर में बैठी टीम के सपोर्ट के साथ — डेमो, सेटअप और स्टाफ ट्रेनिंग आमने-सामने होती है।",
      schoolContext: [
        "आज़मगढ़ के कई स्कूल आज भी फीस कागज़ की रसीद पर लेते हैं, अटेंडेंस रजिस्टर में भरते हैं और रिपोर्ट कार्ड हाथ से या अलग-अलग स्प्रेडशीट में बनाते हैं। जब तक स्कूल छोटा है ये चल जाता है, लेकिन स्कूल बढ़ते ही बकाया फीस छूटने लगती है, पैरेंट्स को फीस स्टेटमेंट देने में घंटे लग जाते हैं और रिज़ल्ट का समय हफ्तों की हाथ की एंट्री बन जाता है।",
        "EduErpee का स्कूल मैनेजमेंट ERP एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट कम्युनिकेशन को एक सिस्टम में लाता है। हमारा ऑफिस आज़मगढ़ में है, इसलिए स्कूल लाइव डेमो आमने-सामने देख सकता है, सॉफ्टवेयर स्कूल में ही सेट करवा सकता है, और स्टाफ की ट्रेनिंग वीडियो कॉल की बजाय स्कूल में ही हो सकती है।",
      ],
      faqs: [
        {
          question: "क्या आज़मगढ़ का स्कूल आमने-सामने डेमो ले सकता है?",
          answer:
            "जी हां। हमारा ऑफिस 519/216A, KATRA, Mubarak Pur, Azamgarh – Sadar पर है, और टीम आपके स्कूल आकर प्रिंसिपल और ऑफिस स्टाफ को सॉफ्टवेयर दिखा भी सकती है।",
        },
        {
          question: "क्या स्कूल ERP UP बोर्ड और CBSE/ICSE दोनों तरह के स्कूलों के लिए चलता है?",
          answer:
            "एग्ज़ाम और रिपोर्ट-कार्ड मॉड्यूल आपके स्कूल के ग्रेडिंग पैटर्न और रिपोर्ट-कार्ड फॉर्मेट के हिसाब से सेट किया जाता है, इसलिए इसे आपके स्कूल के बोर्ड के अनुसार कॉन्फ़िगर किया जा सकता है।",
        },
      ],
    },
  },
  {
    slug: "mau",
    isHq: false,
    en: {
      cityName: "Mau",
      seoTitle: "School ERP Software in Mau",
      seoDescription:
        "School management ERP for Mau schools — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, delivered remotely from Azamgarh with on-site visits on request.",
      heroDescription:
        "School management software for Mau, set up and supported remotely by our Azamgarh team, about an hour's drive away, with on-site visits on request.",
      schoolContext: [
        "Mau is close enough to our Azamgarh office that an on-site visit for a demo or staff training is easy to arrange, even though day-to-day support runs remotely. For schools here, the most common starting point is fee management: replacing handwritten receipts and dues registers with a system that shows who has paid and who hasn't.",
        "From there, schools usually add attendance with parent communication and digital report cards. Starting with one module and adding the rest later is a normal path, and it keeps the first rollout simple for office staff who have never used school software.",
      ],
      faqs: [
        {
          question: "Does EduErpee have an office in Mau?",
          answer:
            "No. The nearest office is our Azamgarh headquarters. Mau schools are supported remotely, and the team can visit on request for demos and training.",
        },
        {
          question: "Can a Mau school start with only fee management?",
          answer:
            "Yes. Many schools start with fees and attendance and add exams, the parent portal and other modules later, so the first rollout stays small.",
        },
      ],
    },
    hi: {
      cityName: "मऊ",
      seoTitle: "मऊ में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "मऊ के स्कूलों के लिए स्कूल मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, आज़मगढ़ से रिमोट डिलीवरी और ज़रूरत पर ऑन-साइट विज़िट के साथ।",
      heroDescription:
        "मऊ के लिए स्कूल मैनेजमेंट सॉफ्टवेयर, हमारी आज़मगढ़ टीम द्वारा रिमोट सेटअप और सपोर्ट के साथ, जो लगभग एक घंटे की दूरी पर है, और ज़रूरत पर ऑन-साइट विज़िट भी।",
      schoolContext: [
        "मऊ हमारे आज़मगढ़ ऑफिस के काफी नज़दीक है, इसलिए रोज़ का सपोर्ट रिमोट चलने के बावजूद डेमो या स्टाफ ट्रेनिंग के लिए ऑन-साइट विज़िट आसानी से तय हो सकती है। यहां के स्कूलों के लिए सबसे आम शुरुआत फीस मैनेजमेंट से होती है: हाथ की रसीदों और बकाया रजिस्टर की जगह ऐसा सिस्टम जो दिखाए किसने फीस दी और किसने नहीं।",
        "इसके बाद स्कूल आमतौर पर पैरेंट कम्युनिकेशन के साथ अटेंडेंस और डिजिटल रिपोर्ट कार्ड जोड़ते हैं। एक मॉड्यूल से शुरू करके बाकी बाद में जोड़ना एक सामान्य रास्ता है, और इससे उस ऑफिस स्टाफ के लिए पहला रोलआउट आसान रहता है जिसने कभी स्कूल सॉफ्टवेयर इस्तेमाल नहीं किया।",
      ],
      faqs: [
        {
          question: "क्या EduErpee का मऊ में ऑफिस है?",
          answer:
            "नहीं। सबसे नज़दीकी ऑफिस हमारा आज़मगढ़ मुख्यालय है। मऊ के स्कूलों को रिमोट सपोर्ट मिलता है, और टीम डेमो व ट्रेनिंग के लिए ज़रूरत पर आ सकती है।",
        },
        {
          question: "क्या मऊ का स्कूल सिर्फ फीस मैनेजमेंट से शुरू कर सकता है?",
          answer:
            "जी हां। कई स्कूल फीस और अटेंडेंस से शुरू करते हैं और एग्ज़ाम, पैरेंट पोर्टल जैसे बाकी मॉड्यूल बाद में जोड़ते हैं, ताकि पहला रोलआउट छोटा रहे।",
        },
      ],
    },
  },
  {
    slug: "varanasi",
    isHq: false,
    en: {
      cityName: "Varanasi",
      seoTitle: "School ERP Software in Varanasi",
      seoDescription:
        "School and coaching institute management ERP for Varanasi — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, delivered remotely from Azamgarh with on-site visits on request.",
      heroDescription:
        "School management software for Varanasi's schools and coaching institutes, set up and supported remotely by our Azamgarh team, with on-site visits on request.",
      schoolContext: [
        "Varanasi has a large student population spread across schools, colleges and coaching institutes, which means a single institution often runs several batches, shifts or branches at once. Tracking fees and attendance across all of those on paper or in separate spreadsheets is where most administrative time disappears.",
        "For multi-batch institutes, the useful parts of the ERP are batch-wise attendance, fee schedules per course or class, and parent communication in the same system. For regular schools, admissions and report cards usually matter most.",
      ],
      faqs: [
        {
          question: "Does EduErpee have an office in Varanasi?",
          answer:
            "No. The nearest office is our Azamgarh headquarters. Varanasi is supported remotely, with on-site visits available on request.",
        },
        {
          question: "Can the software handle coaching institutes with multiple batches?",
          answer:
            "Yes. EduErpee also offers an Institute and Coaching Management solution that handles batch-wise attendance, course fees and student tracking, and we can recommend which fits your institution.",
        },
      ],
    },
    hi: {
      cityName: "वाराणसी",
      seoTitle: "वाराणसी में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "वाराणसी के स्कूलों और कोचिंग इंस्टीट्यूट्स के लिए मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, आज़मगढ़ से रिमोट डिलीवरी और ज़रूरत पर ऑन-साइट विज़िट के साथ।",
      heroDescription:
        "वाराणसी के स्कूलों और कोचिंग इंस्टीट्यूट्स के लिए मैनेजमेंट सॉफ्टवेयर, हमारी आज़मगढ़ टीम द्वारा रिमोट सेटअप और सपोर्ट के साथ, और ज़रूरत पर ऑन-साइट विज़िट।",
      schoolContext: [
        "वाराणसी में स्कूल, कॉलेज और कोचिंग इंस्टीट्यूट्स में छात्रों की बड़ी संख्या है, इसलिए एक ही संस्था अक्सर कई बैच, शिफ्ट या ब्रांच एक साथ चलाती है। इन सबमें फीस और अटेंडेंस कागज़ पर या अलग-अलग स्प्रेडशीट में ट्रैक करना वही जगह है जहां ज़्यादातर प्रशासनिक समय चला जाता है।",
        "मल्टी-बैच इंस्टीट्यूट्स के लिए ERP के काम के हिस्से हैं बैच-वार अटेंडेंस, हर कोर्स या क्लास के हिसाब से फीस शेड्यूल, और उसी सिस्टम में पैरेंट कम्युनिकेशन। सामान्य स्कूलों के लिए एडमिशन और रिपोर्ट कार्ड आमतौर पर सबसे ज़्यादा मायने रखते हैं।",
      ],
      faqs: [
        {
          question: "क्या EduErpee का वाराणसी में ऑफिस है?",
          answer:
            "नहीं। सबसे नज़दीकी ऑफिस हमारा आज़मगढ़ मुख्यालय है। वाराणसी को रिमोट सपोर्ट मिलता है, और ज़रूरत पर ऑन-साइट विज़िट उपलब्ध है।",
        },
        {
          question: "क्या सॉफ्टवेयर कई बैच वाले कोचिंग इंस्टीट्यूट्स को संभाल सकता है?",
          answer:
            "जी हां। EduErpee का इंस्टीट्यूट और कोचिंग मैनेजमेंट सॉल्यूशन भी है जो बैच-वार अटेंडेंस, कोर्स फीस और स्टूडेंट ट्रैकिंग संभालता है, और हम बता सकते हैं कि आपकी संस्था के लिए कौन सा ठीक रहेगा।",
        },
      ],
    },
  },
  {
    slug: "gorakhpur",
    isHq: false,
    en: {
      cityName: "Gorakhpur",
      seoTitle: "School ERP Software in Gorakhpur",
      seoDescription:
        "School management ERP for Gorakhpur schools — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, delivered remotely from Azamgarh with on-site visits on request.",
      heroDescription:
        "School management software for Gorakhpur, set up and supported remotely by our Azamgarh team, with on-site visits on request.",
      schoolContext: [
        "Gorakhpur is a regional education hub, with schools and coaching institutes drawing students from surrounding districts. Schools that admit students from outside the city often deal with hostel or transport fees on top of tuition, and tracking those separately on paper is a common source of errors.",
        "The fee module can handle tuition alongside transport and other recurring charges on one student account, so the office sees a single dues figure per student instead of reconciling several registers.",
      ],
      faqs: [
        {
          question: "Does EduErpee have an office in Gorakhpur?",
          answer:
            "No. The nearest office is our Azamgarh headquarters. Gorakhpur is supported remotely, with on-site visits available on request.",
        },
        {
          question: "Can fees for transport be tracked together with tuition?",
          answer:
            "Yes. Recurring charges such as transport can be set up alongside tuition so each student has one consolidated fee account.",
        },
      ],
    },
    hi: {
      cityName: "गोरखपुर",
      seoTitle: "गोरखपुर में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "गोरखपुर के स्कूलों के लिए स्कूल मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, आज़मगढ़ से रिमोट डिलीवरी और ज़रूरत पर ऑन-साइट विज़िट के साथ।",
      heroDescription:
        "गोरखपुर के लिए स्कूल मैनेजमेंट सॉफ्टवेयर, हमारी आज़मगढ़ टीम द्वारा रिमोट सेटअप और सपोर्ट के साथ, और ज़रूरत पर ऑन-साइट विज़िट।",
      schoolContext: [
        "गोरखपुर एक क्षेत्रीय एजुकेशन हब है, जहां के स्कूल और कोचिंग इंस्टीट्यूट्स आसपास के ज़िलों से भी छात्रों को खींचते हैं। जो स्कूल शहर के बाहर से छात्र लेते हैं, उन्हें ट्यूशन के ऊपर अक्सर हॉस्टल या ट्रांसपोर्ट फीस भी संभालनी पड़ती है, और इन्हें कागज़ पर अलग-अलग ट्रैक करना गलतियों की आम वजह है।",
        "फीस मॉड्यूल ट्यूशन के साथ ट्रांसपोर्ट और दूसरे आवर्ती चार्ज एक ही स्टूडेंट अकाउंट पर संभाल सकता है, इसलिए ऑफिस को कई रजिस्टर मिलाने की बजाय हर छात्र का एक ही बकाया आंकड़ा दिखता है।",
      ],
      faqs: [
        {
          question: "क्या EduErpee का गोरखपुर में ऑफिस है?",
          answer:
            "नहीं। सबसे नज़दीकी ऑफिस हमारा आज़मगढ़ मुख्यालय है। गोरखपुर को रिमोट सपोर्ट मिलता है, और ज़रूरत पर ऑन-साइट विज़िट उपलब्ध है।",
        },
        {
          question: "क्या ट्रांसपोर्ट की फीस ट्यूशन के साथ ही ट्रैक हो सकती है?",
          answer:
            "जी हां। ट्रांसपोर्ट जैसे आवर्ती चार्ज ट्यूशन के साथ सेट किए जा सकते हैं, ताकि हर छात्र का एक समेकित फीस अकाउंट रहे।",
        },
      ],
    },
  },
  {
    slug: "lucknow",
    isHq: false,
    en: {
      cityName: "Lucknow",
      seoTitle: "School ERP Software in Lucknow",
      seoDescription:
        "School management ERP for Lucknow schools — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, delivered remotely from Azamgarh with on-site visits on request.",
      heroDescription:
        "School management software for Lucknow, set up and supported remotely by our Azamgarh team, with on-site visits on request.",
      schoolContext: [
        "Lucknow schools generally have more established parent expectations: parents often want fee receipts, attendance alerts and result access on their phones rather than through paper notes. Schools that cannot offer that increasingly stand out for the wrong reason.",
        "The parent portal and Android companion app cover that need, and the office side keeps admissions, fees and exams in one place. The city also has many software vendors, so we compete on responsiveness and straightforward pricing for small and mid-sized schools rather than on enterprise-scale contracts.",
      ],
      faqs: [
        {
          question: "Does EduErpee have an office in Lucknow?",
          answer:
            "No. The nearest office is our Azamgarh headquarters. Lucknow is supported remotely, with on-site visits available on request.",
        },
        {
          question: "Can parents see fees and attendance on their phones?",
          answer:
            "Yes. The parent portal and the Android companion app let parents view attendance, fee status and results.",
        },
      ],
    },
    hi: {
      cityName: "लखनऊ",
      seoTitle: "लखनऊ में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "लखनऊ के स्कूलों के लिए स्कूल मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, आज़मगढ़ से रिमोट डिलीवरी और ज़रूरत पर ऑन-साइट विज़िट के साथ।",
      heroDescription:
        "लखनऊ के लिए स्कूल मैनेजमेंट सॉफ्टवेयर, हमारी आज़मगढ़ टीम द्वारा रिमोट सेटअप और सपोर्ट के साथ, और ज़रूरत पर ऑन-साइट विज़िट।",
      schoolContext: [
        "लखनऊ के स्कूलों में पैरेंट्स की अपेक्षाएं आमतौर पर ज़्यादा स्थापित हैं: पैरेंट्स अक्सर फीस रसीद, अटेंडेंस अलर्ट और रिज़ल्ट अपने फोन पर चाहते हैं, कागज़ के नोट की बजाय। जो स्कूल ये नहीं दे पाते, वो गलत वजह से अलग दिखने लगते हैं।",
        "पैरेंट पोर्टल और Android कंपेनियन ऐप ये ज़रूरत पूरी करते हैं, और ऑफिस की तरफ एडमिशन, फीस और एग्ज़ाम एक ही जगह रहते हैं। शहर में कई सॉफ्टवेयर वेंडर हैं, इसलिए हम एंटरप्राइज़-स्तर के कॉन्ट्रैक्ट की बजाय छोटे और मझोले स्कूलों के लिए responsiveness और सीधी प्राइसिंग पर मुकाबला करते हैं।",
      ],
      faqs: [
        {
          question: "क्या EduErpee का लखनऊ में ऑफिस है?",
          answer:
            "नहीं। सबसे नज़दीकी ऑफिस हमारा आज़मगढ़ मुख्यालय है। लखनऊ को रिमोट सपोर्ट मिलता है, और ज़रूरत पर ऑन-साइट विज़िट उपलब्ध है।",
        },
        {
          question: "क्या पैरेंट्स अपने फोन पर फीस और अटेंडेंस देख सकते हैं?",
          answer:
            "जी हां। पैरेंट पोर्टल और Android कंपेनियन ऐप से पैरेंट्स अटेंडेंस, फीस स्टेटस और रिज़ल्ट देख सकते हैं।",
        },
      ],
    },
  },
  {
    slug: "jaunpur",
    isHq: false,
    en: {
      cityName: "Jaunpur",
      seoTitle: "School ERP Software in Jaunpur",
      seoDescription:
        "Affordable school management ERP for Jaunpur schools — admissions, attendance, fees, exams and a parent app — from EduErpee Technology, delivered remotely from Azamgarh with on-site visits on request.",
      heroDescription:
        "School management software for Jaunpur, set up and supported remotely by our Azamgarh team, with on-site visits on request.",
      schoolContext: [
        "Many Jaunpur schools are small or mid-sized and run with a handful of office staff, so software has to be simple to learn and affordable to start. A full rollout on day one is rarely realistic for these schools, and rarely necessary.",
        "A practical start is the single task that costs the school the most time: usually fee collection and receipts, or attendance. Once that is running and the staff are comfortable, other modules can be added without disrupting anything.",
      ],
      faqs: [
        {
          question: "Does EduErpee have an office in Jaunpur?",
          answer:
            "No. The nearest office is our Azamgarh headquarters. Jaunpur is supported remotely, with on-site visits available on request.",
        },
        {
          question: "Is the school ERP affordable for a small school?",
          answer:
            "Pricing is set per school based on the modules you need, and starting with one or two modules keeps the initial cost low.",
        },
      ],
    },
    hi: {
      cityName: "जौनपुर",
      seoTitle: "जौनपुर में स्कूल ERP सॉफ्टवेयर",
      seoDescription:
        "जौनपुर के स्कूलों के लिए किफ़ायती स्कूल मैनेजमेंट ERP — एडमिशन, अटेंडेंस, फीस, एग्ज़ाम और पैरेंट ऐप — EduErpee Technology से, आज़मगढ़ से रिमोट डिलीवरी और ज़रूरत पर ऑन-साइट विज़िट के साथ।",
      heroDescription:
        "जौनपुर के लिए स्कूल मैनेजमेंट सॉफ्टवेयर, हमारी आज़मगढ़ टीम द्वारा रिमोट सेटअप और सपोर्ट के साथ, और ज़रूरत पर ऑन-साइट विज़िट।",
      schoolContext: [
        "जौनपुर के कई स्कूल छोटे या मझोले हैं और मुट्ठी भर ऑफिस स्टाफ के साथ चलते हैं, इसलिए सॉफ्टवेयर सीखने में आसान और शुरू करने में किफ़ायती होना चाहिए। इन स्कूलों के लिए पहले दिन पूरा रोलआउट शायद ही व्यावहारिक होता है, और शायद ही ज़रूरी।",
        "व्यावहारिक शुरुआत वो एक काम है जिसमें स्कूल का सबसे ज़्यादा समय जाता है: आमतौर पर फीस कलेक्शन और रसीदें, या अटेंडेंस। जब वो चलने लगे और स्टाफ सहज हो जाए, तब बाकी मॉड्यूल बिना किसी रुकावट के जोड़े जा सकते हैं।",
      ],
      faqs: [
        {
          question: "क्या EduErpee का जौनपुर में ऑफिस है?",
          answer:
            "नहीं। सबसे नज़दीकी ऑफिस हमारा आज़मगढ़ मुख्यालय है। जौनपुर को रिमोट सपोर्ट मिलता है, और ज़रूरत पर ऑन-साइट विज़िट उपलब्ध है।",
        },
        {
          question: "क्या छोटे स्कूल के लिए स्कूल ERP किफ़ायती है?",
          answer:
            "प्राइसिंग हर स्कूल के लिए उसके चुने मॉड्यूल के हिसाब से तय होती है, और एक-दो मॉड्यूल से शुरुआत करने पर शुरुआती खर्च कम रहता है।",
        },
      ],
    },
  },
];
