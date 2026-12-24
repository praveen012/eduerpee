import type { ServiceCityPage } from "./serviceCityTypes";

// Hospital Management Software city pages. Only Azamgarh is a real office; the rest are
// remote delivery with on-site visits on request. Features match the Hospital Management
// System in content.ts (OPD/IPD, bed allocation, pharmacy & billing, department records).

export const hospitalCityPages: ServiceCityPage[] = [
  {
    service: "hospital",
    slug: "mau",
    isHq: false,
    en: {
      cityName: "Mau",
      seoTitle: "Hospital Management Software in Mau",
      seoDescription:
        "Hospital management software for hospitals and nursing homes in Mau — OPD, IPD, beds, pharmacy and billing in one system, delivered remotely by EduErpee from neighbouring Azamgarh.",
      heroDescription:
        "Hospital software for Mau's hospitals and nursing homes, set up and supported by a team based in neighbouring Azamgarh.",
      context: [
        "A hospital or nursing home in Mau usually runs several counters at once: OPD registration, admissions, the pharmacy and billing. When each one keeps its own register, the same patient details get written again and again and the billing desk becomes the place where queues form.",
        "EduErpee's Hospital Management System keeps OPD and IPD visits, bed allocation, pharmacy and billing connected to one patient record. We work with Mau hospitals remotely from our Azamgarh office, which is in the neighbouring district, so a visit for training or a go-live day is easy to arrange when you ask for one.",
      ],
      faqs: [
        {
          question: "Can a Mau hospital get set up without anyone travelling?",
          answer:
            "Yes. Demo, setup and staff training can be done remotely. Our office in Azamgarh is close to Mau, so we can also visit on request for training or the go-live day.",
        },
        {
          question: "Is this suitable for a small nursing home or only large hospitals?",
          answer:
            "It is built for hospitals and nursing homes with OPD, IPD, a pharmacy and billing. For a single-doctor OPD practice, our Clinic Software is the better fit, and we will tell you honestly which one suits you.",
        },
        {
          question: "How is the price decided?",
          answer:
            "We do not publish fixed prices. The quote depends on your departments, number of users and requirements, and we give it after understanding your setup, usually together with a free demo.",
        },
      ],
    },
    hi: {
      cityName: "मऊ",
      seoTitle: "मऊ में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
      seoDescription:
        "मऊ के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर — OPD, IPD, बेड, फार्मेसी और बिलिंग एक सिस्टम में, पड़ोसी आज़मगढ़ से EduErpee द्वारा रिमोट सेवा।",
      heroDescription:
        "मऊ के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल सॉफ्टवेयर, जिसका सेटअप और सपोर्ट पड़ोसी आज़मगढ़ में बैठी टीम करती है।",
      context: [
        "मऊ के किसी अस्पताल या नर्सिंग होम में आमतौर पर कई काउंटर एक साथ चलते हैं: OPD रजिस्ट्रेशन, एडमिशन, फार्मेसी और बिलिंग। जब हर काउंटर का अपना रजिस्टर होता है तो मरीज़ की वही जानकारी बार-बार लिखी जाती है और बिलिंग डेस्क पर लाइन लगने लगती है।",
        "EduErpee का हॉस्पिटल मैनेजमेंट सिस्टम OPD और IPD विज़िट, बेड आवंटन, फार्मेसी और बिलिंग को एक पेशेंट रिकॉर्ड से जोड़ता है। हम मऊ के अस्पतालों के साथ अपने आज़मगढ़ ऑफिस से रिमोट काम करते हैं, जो पड़ोसी ज़िले में है, इसलिए ट्रेनिंग या गो-लाइव के दिन विज़िट माँगने पर आसानी से हो सकती है।",
      ],
      faqs: [
        {
          question: "क्या मऊ का अस्पताल बिना किसी के यात्रा किए सेटअप ले सकता है?",
          answer:
            "जी हाँ। डेमो, सेटअप और स्टाफ ट्रेनिंग रिमोट से हो सकती है। हमारा आज़मगढ़ ऑफिस मऊ के पास है, इसलिए माँगने पर हम ट्रेनिंग या गो-लाइव के दिन विज़िट भी कर सकते हैं।",
        },
        {
          question: "क्या यह छोटे नर्सिंग होम के लिए ठीक है या सिर्फ बड़े अस्पतालों के लिए?",
          answer:
            "यह उन अस्पतालों और नर्सिंग होम के लिए बना है जहाँ OPD, IPD, फार्मेसी और बिलिंग हैं। सिर्फ एक डॉक्टर की OPD प्रैक्टिस के लिए हमारा क्लिनिक सॉफ्टवेयर बेहतर है, और हम ईमानदारी से बताएँगे कि आपके लिए कौन सा ठीक रहेगा।",
        },
        {
          question: "कीमत कैसे तय होती है?",
          answer:
            "हम तय कीमतें प्रकाशित नहीं करते। कोटेशन आपके विभागों, यूज़र की संख्या और ज़रूरतों पर निर्भर करता है, और आपका सेटअप समझने के बाद, आमतौर पर फ्री डेमो के साथ दिया जाता है।",
        },
      ],
    },
  },
  {
    service: "hospital",
    slug: "azamgarh",
    isHq: true,
    en: {
      cityName: "Azamgarh",
      seoTitle: "Hospital Management Software in Azamgarh",
      seoDescription:
        "Hospital management software for Azamgarh hospitals and nursing homes — OPD, IPD, beds, pharmacy and billing — from EduErpee, headquartered in Azamgarh with in-person demos and setup.",
      heroDescription:
        "Hospital software for Azamgarh, supported by a team based in the city itself — demos, setup and staff training happen in person.",
      context: [
        "Hospitals and nursing homes in Azamgarh deal with the same daily load as anywhere else: patients registering at OPD, admissions to IPD, beds that need to be allocated, a pharmacy counter and a billing desk. Without a connected system, a patient's details are copied from one register to another and delays build up at each counter.",
        "EduErpee is based in Azamgarh, at 519/216A, KATRA, Mubarak Pur. A hospital here can see the software running in person, have it set up around its own departments, and have the OPD, pharmacy and billing staff trained on site rather than over a video call.",
      ],
      faqs: [
        {
          question: "Can we see a live demo at our hospital in Azamgarh?",
          answer:
            "Yes. Our office is in Azamgarh, so we can demonstrate the system in person, either at our office or at your hospital.",
        },
        {
          question: "Does the software handle both OPD and admitted patients?",
          answer:
            "Yes. OPD visits and IPD admissions are handled in one patient record, along with bed allocation, pharmacy and billing.",
        },
        {
          question: "What if we only run a single-doctor clinic?",
          answer:
            "Then our Clinic Software is the simpler fit. The Hospital Management System is meant for multi-department hospitals and nursing homes, and we will recommend the right one after hearing how you work.",
        },
      ],
    },
    hi: {
      cityName: "आज़मगढ़",
      seoTitle: "आज़मगढ़ में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
      seoDescription:
        "आज़मगढ़ के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर — OPD, IPD, बेड, फार्मेसी और बिलिंग — EduErpee से, जिसका मुख्यालय आज़मगढ़ में है, आमने-सामने डेमो और सेटअप के साथ।",
      heroDescription:
        "आज़मगढ़ के लिए हॉस्पिटल सॉफ्टवेयर, उसी शहर में बैठी टीम के सपोर्ट के साथ — डेमो, सेटअप और स्टाफ ट्रेनिंग आमने-सामने होती है।",
      context: [
        "आज़मगढ़ के अस्पतालों और नर्सिंग होम का रोज़ का काम भी वही है जो कहीं और: OPD में मरीज़ों का रजिस्ट्रेशन, IPD में एडमिशन, बेड का आवंटन, फार्मेसी काउंटर और बिलिंग डेस्क। जुड़े हुए सिस्टम के बिना मरीज़ की जानकारी एक रजिस्टर से दूसरे में उतारी जाती है और हर काउंटर पर देरी बढ़ती है।",
        "EduErpee का ऑफिस आज़मगढ़ में है, 519/216A, KATRA, Mubarak Pur पर। यहाँ का अस्पताल सॉफ्टवेयर को आमने-सामने चलता देख सकता है, उसे अपने विभागों के हिसाब से सेट करवा सकता है, और OPD, फार्मेसी व बिलिंग के स्टाफ की ट्रेनिंग वीडियो कॉल की बजाय अस्पताल में ही हो सकती है।",
      ],
      faqs: [
        {
          question: "क्या हम आज़मगढ़ में अपने अस्पताल में लाइव डेमो देख सकते हैं?",
          answer:
            "जी हाँ। हमारा ऑफिस आज़मगढ़ में है, इसलिए हम सिस्टम को आमने-सामने दिखा सकते हैं, हमारे ऑफिस में या आपके अस्पताल में।",
        },
        {
          question: "क्या सॉफ्टवेयर OPD और भर्ती मरीज़ दोनों संभालता है?",
          answer:
            "जी हाँ। OPD विज़िट और IPD एडमिशन एक ही पेशेंट रिकॉर्ड में संभलते हैं, साथ में बेड आवंटन, फार्मेसी और बिलिंग भी।",
        },
        {
          question: "अगर हम सिर्फ एक डॉक्टर का क्लिनिक चलाते हैं तो?",
          answer:
            "तब हमारा क्लिनिक सॉफ्टवेयर ज़्यादा सरल रहेगा। हॉस्पिटल मैनेजमेंट सिस्टम कई विभागों वाले अस्पतालों और नर्सिंग होम के लिए है, और आपका काम सुनकर हम सही वाला सुझाएँगे।",
        },
      ],
    },
  },
  {
    service: "hospital",
    slug: "ballia",
    isHq: false,
    en: {
      cityName: "Ballia",
      seoTitle: "Hospital Management Software in Ballia",
      seoDescription:
        "Hospital software for Ballia hospitals and nursing homes — OPD, IPD, bed allocation, pharmacy and billing in one system, delivered remotely by EduErpee with on-site visits on request.",
      heroDescription:
        "Hospital management software for Ballia, delivered remotely from Azamgarh, with a visit to your hospital whenever you ask for one.",
      context: [
        "Ballia sits at the eastern edge of Uttar Pradesh, and a hospital or nursing home here may see patients from the surrounding area as well as the town. When registration, admission and billing are all manual, those patients wait at each desk while someone looks up or rewrites their details.",
        "EduErpee's hospital software lets OPD, IPD, beds, pharmacy and billing share one patient record, so a patient's details are entered once. We work with Ballia hospitals remotely from our office in Azamgarh: the demo, setup and training happen online, and we can travel to your hospital on request.",
      ],
      faqs: [
        {
          question: "We want hospital software in Ballia but have no IT team. Is that a problem?",
          answer:
            "No. We handle setup, help bring in your existing records, and train your reception, pharmacy and billing staff. You do not need an in-house IT person to get started.",
        },
        {
          question: "Do you have an office in Ballia?",
          answer:
            "No. Our only office is in Azamgarh. We serve Ballia remotely and visit on request, and we would rather say that plainly than suggest a local office that does not exist.",
        },
        {
          question: "Can you move our existing patient records into the system?",
          answer:
            "We help bring existing records in. How long that takes depends on how organised the current registers or spreadsheets are, and we can give an estimate once we have seen them.",
        },
      ],
    },
    hi: {
      cityName: "बलिया",
      seoTitle: "बलिया में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
      seoDescription:
        "बलिया के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल सॉफ्टवेयर — OPD, IPD, बेड आवंटन, फार्मेसी और बिलिंग एक सिस्टम में, EduErpee द्वारा रिमोट सेवा और माँगने पर ऑन-साइट विज़िट।",
      heroDescription:
        "बलिया के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर, आज़मगढ़ से रिमोट सेवा के साथ, और जब आप कहें तब आपके अस्पताल में विज़िट।",
      context: [
        "बलिया उत्तर प्रदेश के पूर्वी छोर पर है, और यहाँ के अस्पताल या नर्सिंग होम में शहर के साथ आसपास के इलाकों से भी मरीज़ आ सकते हैं। जब रजिस्ट्रेशन, एडमिशन और बिलिंग सब हाथ से होते हैं तो हर डेस्क पर मरीज़ इंतज़ार करते हैं जबकि कोई उनकी जानकारी ढूँढता या दोबारा लिखता है।",
        "EduErpee का हॉस्पिटल सॉफ्टवेयर OPD, IPD, बेड, फार्मेसी और बिलिंग को एक पेशेंट रिकॉर्ड से जोड़ता है, इसलिए मरीज़ की जानकारी एक ही बार भरनी पड़ती है। हम बलिया के अस्पतालों के साथ आज़मगढ़ ऑफिस से रिमोट काम करते हैं: डेमो, सेटअप और ट्रेनिंग ऑनलाइन होती है, और माँगने पर हम आपके अस्पताल आ भी सकते हैं।",
      ],
      faqs: [
        {
          question: "हमें बलिया में हॉस्पिटल सॉफ्टवेयर चाहिए पर हमारी कोई IT टीम नहीं है। क्या दिक्कत होगी?",
          answer:
            "नहीं। सेटअप हम करते हैं, मौजूदा रिकॉर्ड लाने में मदद करते हैं, और आपके रिसेप्शन, फार्मेसी व बिलिंग स्टाफ को ट्रेनिंग देते हैं। शुरू करने के लिए आपको अपना IT व्यक्ति रखने की ज़रूरत नहीं।",
        },
        {
          question: "क्या बलिया में आपका ऑफिस है?",
          answer:
            "नहीं। हमारा एकमात्र ऑफिस आज़मगढ़ में है। हम बलिया को रिमोट सेवा देते हैं और माँगने पर विज़िट करते हैं, और हम यही साफ़ बताना बेहतर समझते हैं बजाय ऐसे लोकल ऑफिस का आभास देने के जो है ही नहीं।",
        },
        {
          question: "क्या आप हमारे पुराने मरीज़ों के रिकॉर्ड सिस्टम में ला सकते हैं?",
          answer:
            "हम मौजूदा रिकॉर्ड लाने में मदद करते हैं। कितना समय लगेगा यह इस पर निर्भर है कि मौजूदा रजिस्टर या स्प्रेडशीट कितने व्यवस्थित हैं, और उन्हें देखने के बाद हम अनुमान दे सकते हैं।",
        },
      ],
    },
  },
  {
    service: "hospital",
    slug: "varanasi",
    isHq: false,
    en: {
      cityName: "Varanasi",
      seoTitle: "Hospital Management Software in Varanasi",
      seoDescription:
        "Hospital management software for Varanasi hospitals and nursing homes — OPD, IPD, beds, pharmacy, billing and department records — from EduErpee, delivered remotely with visits on request.",
      heroDescription:
        "Multi-department hospital software for Varanasi's hospitals and nursing homes, delivered remotely with on-site visits on request.",
      context: [
        "Varanasi is a large healthcare centre for the region, and many patients travel there from nearby districts for treatment. A busy hospital or nursing home in the city handles a heavy OPD flow, admissions, a pharmacy that is open for long hours and several departments that each need their own records.",
        "EduErpee's Hospital Management System is built for that kind of multi-department setup: OPD and IPD in one record, bed allocation, pharmacy and billing connected to the patient, and department-wise records inside the same system. We serve Varanasi remotely from Azamgarh and visit your hospital on request. If you need a particular integration, we will tell you plainly what is and is not covered once we understand the requirement.",
      ],
      faqs: [
        {
          question: "Is the software meant for big hospitals or small nursing homes in Varanasi?",
          answer:
            "It is set up around your departments and workflow, so it can suit a nursing home or a multi-department hospital. We scope it after understanding how many departments and users you have.",
        },
        {
          question: "Can each department keep its own records?",
          answer:
            "Yes. Each department keeps its own records within the same system, so information is shared where it needs to be without every desk writing the same details again.",
        },
        {
          question: "Do you work with existing software or only fresh setups?",
          answer:
            "Tell us what you use today and what you need it to connect with. We will say honestly what we can support and what would need custom work, rather than promise it before checking.",
        },
      ],
    },
    hi: {
      cityName: "वाराणसी",
      seoTitle: "वाराणसी में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
      seoDescription:
        "वाराणसी के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर — OPD, IPD, बेड, फार्मेसी, बिलिंग और विभाग-वार रिकॉर्ड — EduErpee से, रिमोट सेवा और माँगने पर विज़िट।",
      heroDescription:
        "वाराणसी के अस्पतालों और नर्सिंग होम के लिए मल्टी-डिपार्टमेंट हॉस्पिटल सॉफ्टवेयर, रिमोट सेवा और माँगने पर ऑन-साइट विज़िट के साथ।",
      context: [
        "वाराणसी इस क्षेत्र का एक बड़ा स्वास्थ्य केंद्र है, और आसपास के ज़िलों से कई मरीज़ इलाज के लिए यहाँ आते हैं। शहर के किसी व्यस्त अस्पताल या नर्सिंग होम में भारी OPD भीड़, एडमिशन, लंबे समय खुली रहने वाली फार्मेसी और कई विभाग होते हैं जिन्हें अपने-अपने रिकॉर्ड चाहिए।",
        "EduErpee का हॉस्पिटल मैनेजमेंट सिस्टम ऐसे ही मल्टी-डिपार्टमेंट सेटअप के लिए बना है: OPD और IPD एक रिकॉर्ड में, बेड आवंटन, मरीज़ से जुड़ी फार्मेसी और बिलिंग, और उसी सिस्टम में विभाग-वार रिकॉर्ड। हम वाराणसी को आज़मगढ़ से रिमोट सेवा देते हैं और माँगने पर आपके अस्पताल आते हैं। अगर आपको कोई खास इंटीग्रेशन चाहिए तो ज़रूरत समझने के बाद हम साफ़ बताएँगे कि क्या शामिल है और क्या नहीं।",
      ],
      faqs: [
        {
          question: "क्या यह सॉफ्टवेयर वाराणसी के बड़े अस्पतालों के लिए है या छोटे नर्सिंग होम के लिए?",
          answer:
            "यह आपके विभागों और वर्कफ़्लो के हिसाब से सेट होता है, इसलिए नर्सिंग होम और मल्टी-डिपार्टमेंट अस्पताल दोनों के लिए चल सकता है। कितने विभाग और यूज़र हैं, यह समझकर हम इसका स्कोप तय करते हैं।",
        },
        {
          question: "क्या हर विभाग अपने रिकॉर्ड अलग रख सकता है?",
          answer:
            "जी हाँ। हर विभाग उसी सिस्टम में अपने रिकॉर्ड रखता है, इसलिए जानकारी वहीं साझा होती है जहाँ ज़रूरत है और हर डेस्क को वही विवरण दोबारा नहीं लिखना पड़ता।",
        },
        {
          question: "क्या आप मौजूदा सॉफ्टवेयर के साथ काम करते हैं या सिर्फ नया सेटअप?",
          answer:
            "आप आज क्या इस्तेमाल करते हैं और किससे जोड़ना चाहते हैं, यह बताइए। जाँचने से पहले वादा करने की बजाय हम ईमानदारी से बताएँगे कि क्या सपोर्ट कर सकते हैं और किसके लिए कस्टम काम लगेगा।",
        },
      ],
    },
  },
  {
    service: "hospital",
    slug: "ghazipur",
    isHq: false,
    en: {
      cityName: "Ghazipur",
      seoTitle: "Hospital Management Software in Ghazipur",
      seoDescription:
        "Hospital software for Ghazipur hospitals and nursing homes — OPD, IPD, beds, pharmacy and billing in one system — from EduErpee, delivered remotely with on-site visits on request.",
      heroDescription:
        "Hospital management software for Ghazipur, delivered remotely from Azamgarh and supported by phone, WhatsApp and visits on request.",
      context: [
        "A growing nursing home or private hospital in Ghazipur often starts with a reception register, a separate pharmacy book and a billing receipt pad. That works with a handful of patients a day, but as OPD and admissions grow, matching a pharmacy bill to the right patient and finding old records both take longer.",
        "EduErpee's Hospital Management System replaces those separate books with one connected system: OPD and IPD visits, bed allocation, pharmacy and billing tied to the patient, and records kept department-wise. We set it up remotely from Azamgarh, train your staff online, and come to Ghazipur when you ask us to.",
      ],
      faqs: [
        {
          question: "Our hospital in Ghazipur is small. Is software like this worth it?",
          answer:
            "It depends on your workload, and we will tell you honestly if a simpler tool would do. If you run OPD, admissions, a pharmacy and billing together, one connected system usually removes a lot of repeated entry.",
        },
        {
          question: "How do you support us after setup if you are not in Ghazipur?",
          answer:
            "Support is by phone, email and WhatsApp, and we can visit on request. Our team is available Monday to Saturday, 10:00 to 19:00.",
        },
        {
          question: "Can the pharmacy and billing be used without the admission module?",
          answer:
            "The modules are set up around your workflow, so tell us what you need first. We will configure it for the departments you actually run rather than switching on everything.",
        },
      ],
    },
    hi: {
      cityName: "गाज़ीपुर",
      seoTitle: "गाज़ीपुर में हॉस्पिटल मैनेजमेंट सॉफ्टवेयर",
      seoDescription:
        "गाज़ीपुर के अस्पतालों और नर्सिंग होम के लिए हॉस्पिटल सॉफ्टवेयर — OPD, IPD, बेड, फार्मेसी और बिलिंग एक सिस्टम में — EduErpee से, रिमोट सेवा और माँगने पर ऑन-साइट विज़िट।",
      heroDescription:
        "गाज़ीपुर के लिए हॉस्पिटल मैनेजमेंट सॉफ्टवेयर, आज़मगढ़ से रिमोट सेवा के साथ, फोन, WhatsApp और माँगने पर विज़िट से सपोर्ट।",
      context: [
        "गाज़ीपुर में बढ़ते हुए नर्सिंग होम या प्राइवेट अस्पताल अक्सर रिसेप्शन के रजिस्टर, अलग फार्मेसी बुक और बिलिंग की रसीद-पुस्तिका से शुरू करते हैं। रोज़ मुट्ठी भर मरीज़ों तक यह चल जाता है, पर OPD और एडमिशन बढ़ने पर फार्मेसी का बिल सही मरीज़ से मिलाने और पुराने रिकॉर्ड ढूँढने में ज़्यादा समय लगने लगता है।",
        "EduErpee का हॉस्पिटल मैनेजमेंट सिस्टम इन अलग-अलग बहियों की जगह एक जुड़ा हुआ सिस्टम देता है: OPD और IPD विज़िट, बेड आवंटन, मरीज़ से जुड़ी फार्मेसी और बिलिंग, और विभाग-वार रिकॉर्ड। हम इसे आज़मगढ़ से रिमोट सेट करते हैं, आपके स्टाफ को ऑनलाइन ट्रेनिंग देते हैं, और आप कहें तो गाज़ीपुर आते हैं।",
      ],
      faqs: [
        {
          question: "गाज़ीपुर में हमारा अस्पताल छोटा है। क्या ऐसा सॉफ्टवेयर फायदेमंद होगा?",
          answer:
            "यह आपके काम के बोझ पर निर्भर है, और अगर कोई सरल टूल काफ़ी हो तो हम ईमानदारी से बताएँगे। अगर आप OPD, एडमिशन, फार्मेसी और बिलिंग साथ चलाते हैं तो एक जुड़ा हुआ सिस्टम आमतौर पर दोहराई जाने वाली एंट्री काफ़ी कम कर देता है।",
        },
        {
          question: "अगर आप गाज़ीपुर में नहीं हैं तो सेटअप के बाद सपोर्ट कैसे मिलेगा?",
          answer:
            "सपोर्ट फोन, ईमेल और WhatsApp पर मिलता है, और माँगने पर हम विज़िट कर सकते हैं। हमारी टीम सोमवार से शनिवार, सुबह 10:00 से शाम 19:00 तक उपलब्ध है।",
        },
        {
          question: "क्या एडमिशन मॉड्यूल के बिना सिर्फ फार्मेसी और बिलिंग इस्तेमाल हो सकती है?",
          answer:
            "मॉड्यूल आपके वर्कफ़्लो के हिसाब से सेट होते हैं, इसलिए पहले बताइए कि आपको क्या चाहिए। हम सब कुछ चालू करने की बजाय उन्हीं विभागों के लिए सेट करेंगे जो आप सच में चलाते हैं।",
        },
      ],
    },
  },
];
