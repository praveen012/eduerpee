// Unique per-solution page copy for /solutions/:slug (problem, who it is for,
// feature highlights, deployment, FAQs). English is the source of truth;
// Hindi is an overlay. Other languages fall back to English.
//
// Honesty rules: no invented clients, numbers or testimonials. Eduerpee's only
// office is Azamgarh (UP); other places are served remotely with on-site visits
// on request.

export interface SolutionDetail {
  problem: string;
  whoFor: string;
  highlights: { title: string; text: string }[];
  deployment: string;
  faqs: { q: string; a: string }[];
  /** Optional extra link shown under the deployment text (English entries only). */
  relatedLink?: { text: string; label: string; href: string };
}

export interface SolutionDetailLabels {
  eyebrow: string;
  problem: string;
  whoFor: string;
  features: string;
  deployment: string;
  faq: string;
  demoTitle: string;
  demoText: (title: string) => string;
  demoCta: string;
  back: string;
  nameLead: string;
}

export const solutionDetailLabels: Record<"en" | "hi", SolutionDetailLabels> = {
  en: {
    eyebrow: "Solution",
    problem: "The problem",
    whoFor: "Who it is for",
    features: "Key features",
    deployment: "Deployment and support",
    faq: "Frequently asked questions",
    demoTitle: "Book a free demo",
    demoText: (t) => `See ${t} configured for a business like yours. No commitment required.`,
    demoCta: "Book Free Demo",
    back: "← Back to all solutions",
    nameLead: "Eduerpee",
  },
  hi: {
    eyebrow: "सॉल्यूशन",
    problem: "समस्या क्या है",
    whoFor: "यह किसके लिए है",
    features: "मुख्य फीचर्स",
    deployment: "डिप्लॉयमेंट और सपोर्ट",
    faq: "अक्सर पूछे जाने वाले सवाल",
    demoTitle: "फ्री डेमो बुक करें",
    demoText: (t) => `देखिए ${t} आपके बिज़नेस के हिसाब से कैसे सेट होता है। कोई बाध्यता नहीं।`,
    demoCta: "फ्री डेमो बुक करें",
    back: "← सभी सॉल्यूशन देखें",
    nameLead: "Eduerpee",
  },
};

const REMOTE_EN =
  "Our office is in Azamgarh, Uttar Pradesh. Schools and businesses in Azamgarh can get an in-person demo and setup; elsewhere we work remotely and visit on request.";
const REMOTE_HI =
  "हमारा ऑफिस आज़मगढ़, उत्तर प्रदेश में है। आज़मगढ़ में डेमो और सेटअप आमने-सामने हो सकता है; बाकी जगहों पर हम रिमोट से काम करते हैं और ज़रूरत पर विज़िट करते हैं।";

const DEPLOY_EN =
  "Available on cloud or on-premise, whichever suits you. Staff training and support continue after go-live.";
const DEPLOY_HI =
  "आपकी सुविधा के अनुसार क्लाउड या ऑन-प्रेमिस। गो-लाइव के बाद भी स्टाफ ट्रेनिंग और सपोर्ट मिलता रहता है।";

export const solutionDetailsEn: Record<string, SolutionDetail> = {
  "school-erp": {
    problem:
      "In many schools admissions sit on paper forms, attendance in class registers, fees in a separate ledger and results in spreadsheets. Staff enter the same student data again and again, and parents have to visit the office to get a simple update.",
    whoFor:
      "Schools from primary to senior secondary that want one system for the office, teachers and parents instead of several registers and files.",
    highlights: [
      { title: "Admissions and student records", text: "One student profile from enquiry to alumni, with documents and history in one place." },
      { title: "Attendance and parent updates", text: "Daily attendance by class, with parents informed without phone calls from the office." },
      { title: "Fees, receipts and dues", text: "Fee structures, receipts and pending dues tracked per student, with clear reports for the accountant." },
      { title: "Exams, report cards and parent app", text: "Marks entry, marksheets and report cards, plus a parent portal and Android companion app." },
    ],
    deployment:
      "Set up on cloud or on-premise. We help import existing student and fee records, train office staff and teachers, and keep supporting you after go-live. " + REMOTE_EN,
    faqs: [
      { q: "Is there a mobile app for parents?", a: "Yes. The system includes a parent portal and an Android companion app for attendance, fees and results." },
      { q: "Can you move our existing student data?", a: "We help import existing student and fee records. How long it takes depends on how organised the current data is." },
      { q: "Do you offer an in-person demo in Azamgarh?", a: "Yes. Our office is in Azamgarh, so demo, setup and staff training can be done in person for Azamgarh schools." },
    ],
  },
  "inventory-management": {
    problem:
      "Stock kept in registers or spreadsheets goes out of date the day it is written. Items run out without warning, purchase orders are raised late, and nobody can say what is actually in the godown.",
    whoFor:
      "Shops, distributors, workshops and small manufacturers that buy, store and sell goods and need an accurate stock position.",
    highlights: [
      { title: "Live stock tracking", text: "Every purchase, sale and adjustment updates stock immediately, by item and location." },
      { title: "Purchase orders", text: "Raise purchase orders from low-stock items and track them until the goods arrive." },
      { title: "Low-stock alerts", text: "Set a minimum level per item and see what needs re-ordering before it runs out." },
      { title: "Vendors and reports", text: "Keep vendor details and purchase history together, with stock and purchase reports on demand." },
    ],
    deployment: DEPLOY_EN + " " + REMOTE_EN,
    faqs: [
      { q: "Can it handle more than one godown or shop?", a: "Stock can be tracked by location. The exact setup is decided with you during the demo." },
      { q: "Can we import our current item list?", a: "Yes. Item lists from spreadsheets can be imported so you do not start from zero." },
      { q: "Does it work with billing?", a: "Yes. Stock can be linked to billing so sales reduce stock automatically. We can also customise it to your workflow." },
    ],
  },
  "library-management": {
    problem:
      "A manual library register makes it hard to know which book is with whom, when it is due and how much fine is pending. Searching the catalogue and counting stock takes days.",
    whoFor:
      "School, college and institute libraries, and community libraries that want to go digital without a long setup.",
    highlights: [
      { title: "Catalogue management", text: "Add books with author, category and copies, and search the whole collection in seconds." },
      { title: "Barcode scanning", text: "Scan books and member cards for fast issue and return instead of writing entries by hand." },
      { title: "Issue and return tracking", text: "See what is issued, what is overdue and who has it, at any time." },
      { title: "Fine collection", text: "Late fines are calculated automatically and recorded against the member." },
    ],
    deployment: DEPLOY_EN + " It can also be used as part of the School Management ERP. " + REMOTE_EN,
    faqs: [
      { q: "Do we need barcode hardware?", a: "Barcodes are optional but speed up issue and return. We can advise on a suitable scanner." },
      { q: "Can it work with our school ERP?", a: "Yes. It is available standalone or as a part of the School Management ERP." },
      { q: "How are fines calculated?", a: "You set the fine rule, for example a fixed amount per day, and the system applies it on late returns." },
    ],
  },
  "transport-management": {
    problem:
      "When buses run on phone calls and paper routes, parents do not know where the bus is, drivers and routes are hard to manage, and transport fees are chased manually.",
    whoFor:
      "Schools and institutes with their own buses or vans, and small transport operators that carry students.",
    highlights: [
      { title: "GPS live tracking", text: "See where each vehicle is, so the office and parents are not guessing." },
      { title: "Route planning", text: "Define routes and stops and assign students to them." },
      { title: "Driver management", text: "Keep driver and vehicle details together in one place." },
      { title: "Parent notifications and fees", text: "Automated SMS updates to parents, and transport fee collection tracked per student." },
    ],
    deployment: DEPLOY_EN + " GPS tracking needs a compatible tracking device in each vehicle; we guide you on that. " + REMOTE_EN,
    faqs: [
      { q: "Do we need GPS devices in the buses?", a: "Yes, live tracking needs a compatible GPS device in each vehicle. We will guide you on what to use." },
      { q: "Can parents be notified automatically?", a: "Yes. Parents can receive automated SMS updates for their child's route." },
      { q: "Can transport fees be tracked here?", a: "Yes. Transport fee collection is tracked per student, and it can connect with the School Management ERP." },
    ],
  },
  "clinic-software": {
    problem:
      "In a busy clinic, patient files, appointment books, prescriptions and medicine bills are kept in different places. Finding a patient's history takes time, and the doctor loses minutes with every visit.",
    whoFor:
      "Single-doctor practices and small clinics that run an OPD and want proper patient records, appointments and billing.",
    highlights: [
      { title: "Patient records and EMR", text: "Visit history, diagnosis and notes stored per patient and found in seconds." },
      { title: "Appointments", text: "Book and manage OPD appointments so the waiting room stays organised." },
      { title: "Prescriptions", text: "Create prescriptions from the same screen and keep a record for follow-up visits." },
      { title: "Billing and medicine stock", text: "Consultation and medicine bills, with medicine inventory tracked alongside." },
    ],
    deployment: DEPLOY_EN + " " + REMOTE_EN,
    faqs: [
      { q: "Is this for one doctor or many?", a: "It is built for clinics and OPD practice. For multi-department hospitals, see our Hospital Management System." },
      { q: "Is patient data kept secure?", a: "Access is role-based, and data is stored on the cloud or on your own server depending on the deployment you choose." },
      { q: "Can we move existing patient records?", a: "We can help import existing records from spreadsheets. The effort depends on how the data is kept today." },
    ],
    relatedLink: {
      text: "Running a medical store or hospital pharmacy in Uttar Pradesh? We also build the public pharmacy website that UP FSDA asks retail pharmacies to maintain.",
      label: "Pharmacy website development in Uttar Pradesh",
      href: "/pharmacy-website-development",
    },
  },
  "custom-erp": {
    problem:
      "Some businesses run on a workflow that no off-the-shelf software fits. They end up forcing the business into the software, or stitching together spreadsheets and several tools that do not talk to each other.",
    whoFor:
      "Businesses with their own approval flows, reports or processes that ready-made ERP or CRM cannot handle.",
    highlights: [
      { title: "Built from your workflow", text: "We start from how your business actually works and build the system around it." },
      { title: "ERP and CRM", text: "Orders, customers, follow-ups and reports in one connected system." },
      { title: "Web and mobile", text: "Use it from the office browser or on a phone, as your team needs." },
      { title: "Cloud deployment", text: "Hosted on the cloud with the access levels and backups your team needs." },
    ],
    deployment: "Deployed on cloud, with delivery planned in stages so you see working software early. Support continues after go-live. " + REMOTE_EN,
    faqs: [
      { q: "How is this different from your ready-made products?", a: "Ready-made products like School ERP or Inventory Management are faster to start. Custom ERP is for a workflow they do not cover." },
      { q: "How do we start?", a: "We discuss your process, agree a scope and build in stages. The cost depends on the scope, so we quote after that discussion." },
      { q: "Who owns the system once it is built?", a: "Ownership terms are agreed in writing before work starts." },
    ],
  },
  hrms: {
    problem:
      "HR work done on paper and spreadsheets means attendance disputes, wrong leave balances and salary calculations repeated every month. Employees keep asking HR for slips and balances.",
    whoFor:
      "Growing companies and institutions that have outgrown spreadsheets for attendance, leave and payroll.",
    highlights: [
      { title: "Attendance and leave", text: "Record attendance and handle leave requests and balances without back-and-forth." },
      { title: "Payroll processing", text: "Monthly salary calculated from attendance and leave, with payslips generated." },
      { title: "Employee self-service", text: "Employees check their own payslips, leave balance and attendance." },
      { title: "Performance tracking", text: "Keep review cycles and performance records in one place." },
    ],
    deployment: DEPLOY_EN + " Pay rules are configured to your policy during setup. " + REMOTE_EN,
    faqs: [
      { q: "Can payroll rules match our policy?", a: "Yes. Salary components and leave rules are configured to your policy during setup." },
      { q: "Can employees see their own payslips?", a: "Yes. Employee self-service lets staff view payslips, leave balance and attendance." },
      { q: "Is it only for companies?", a: "No. Schools and institutes can use it for staff payroll and attendance too." },
    ],
  },
  "institute-management": {
    problem:
      "Coaching centres juggle batches, timings, fee instalments and test results across notebooks and WhatsApp. Fee dues get missed and parents are not told how a student is doing.",
    whoFor:
      "Coaching centres, tuition institutes and training academies running multiple batches.",
    highlights: [
      { title: "Batch scheduling", text: "Create batches, set timings and assign students and teachers." },
      { title: "Fee collection", text: "Track instalments and pending fees per student with receipts." },
      { title: "Tests and results", text: "Record test marks and see each student's progress over time." },
      { title: "Parent communication", text: "Keep parents informed about attendance, results and fee dues." },
    ],
    deployment: DEPLOY_EN + " " + REMOTE_EN,
    faqs: [
      { q: "How is this different from the School ERP?", a: "It is built around batches, fee instalments and tests, which is how coaching institutes work, rather than a full school year with classes." },
      { q: "Can we track fee instalments?", a: "Yes. Instalments, receipts and pending dues are tracked per student." },
      { q: "Can parents see results?", a: "Parents can be kept informed about results and attendance. We configure how during setup." },
    ],
  },
  cms: {
    problem:
      "If every text or image change on the website needs a developer, small updates wait for days. Teams end up leaving old information on the site.",
    whoFor:
      "Businesses, schools and organisations whose non-technical staff need to update their own website.",
    highlights: [
      { title: "Page builder", text: "Edit and add pages without writing code." },
      { title: "Blog and media library", text: "Publish posts and manage images and files in one place." },
      { title: "Role-based access", text: "Give each person only the access they need, from writers to admins." },
      { title: "SEO-friendly editor", text: "Set page titles, descriptions and clean URLs for each page." },
    ],
    deployment: DEPLOY_EN + " It can be built alongside a new website from our Website Design & Development service. " + REMOTE_EN,
    faqs: [
      { q: "Do we need a developer to update content?", a: "No. Day-to-day page, blog and media changes are done from the admin panel." },
      { q: "Is it secure?", a: "Access is role-based and protected by login, and we set it up with security in mind." },
      { q: "Can it be added to our existing website?", a: "It depends on how the current site is built. We check this before giving a recommendation." },
    ],
  },
  "pathology-lab-management": {
    problem:
      "Labs lose time when bookings, sample IDs, results and bills are written separately. A mix-up between samples or a delayed report costs patients and the lab's reputation.",
    whoFor:
      "Pathology and diagnostic labs and collection centres that want tracked samples and clean, printable reports.",
    highlights: [
      { title: "Test booking", text: "Register patients and book tests with a clear price list." },
      { title: "Sample tracking", text: "Every sample gets an ID so it can be followed from collection to result." },
      { title: "Report generation", text: "Enter results and generate reports ready to print or share digitally." },
      { title: "Billing", text: "Bills and payments recorded against each patient and test." },
    ],
    deployment: DEPLOY_EN + " Report formats are set up to match your lab's current layout. " + REMOTE_EN,
    faqs: [
      { q: "Can reports use our lab's format?", a: "Yes. Report layouts are set up to match your lab during onboarding." },
      { q: "Can patients get reports digitally?", a: "Yes. Reports can be generated for digital delivery as well as print." },
      { q: "Does it handle billing?", a: "Yes. Billing is part of the system, linked to each booking." },
    ],
  },
  "hospital-management": {
    problem:
      "In a hospital, OPD and IPD patients, bed allocation, pharmacy and billing are handled by different departments. Without a connected system, information gets repeated and delays build up at the counters.",
    whoFor:
      "Multi-department hospitals and nursing homes with OPD, IPD, a pharmacy and billing counters.",
    highlights: [
      { title: "OPD and IPD management", text: "Handle outpatient visits and admissions in one patient record." },
      { title: "Bed allocation", text: "See which beds are free and allocate them to admitted patients." },
      { title: "Pharmacy and billing", text: "Pharmacy and hospital bills connected to the patient's record." },
      { title: "Department records", text: "Each department keeps its own records within the same system." },
    ],
    deployment: "Set up for your hospital's departments and workflow, on cloud or on-premise, with staff training and support after go-live. " + REMOTE_EN,
    faqs: [
      { q: "How is this different from the Clinic Software?", a: "Clinic Software is for OPD practice. The Hospital Management System covers IPD, beds, pharmacy and multiple departments." },
      { q: "Can it be configured for our departments?", a: "Yes. The system is set up around your departments and workflow." },
      { q: "How long does setup take?", a: "It depends on the size of the hospital and how many departments go live together. We give a timeline after understanding your setup." },
    ],
    relatedLink: {
      text: "Running a medical store or hospital pharmacy in Uttar Pradesh? We also build the public pharmacy website that UP FSDA asks retail pharmacies to maintain.",
      label: "Pharmacy website development in Uttar Pradesh",
      href: "/pharmacy-website-development",
    },
  },
};

export const solutionDetailsHi: Record<string, SolutionDetail> = {
  "school-erp": {
    problem:
      "कई स्कूलों में एडमिशन कागज़ के फॉर्म में, अटेंडेंस रजिस्टर में, फीस अलग बही में और रिज़ल्ट स्प्रेडशीट में रहता है। स्टाफ को वही स्टूडेंट डेटा बार-बार भरना पड़ता है और पेरेंट्स को छोटी-सी जानकारी के लिए ऑफिस आना पड़ता है।",
    whoFor:
      "प्राइमरी से सीनियर सेकेंडरी तक के स्कूल, जो कई रजिस्टर और फाइलों की जगह ऑफिस, टीचर और पेरेंट्स के लिए एक ही सिस्टम चाहते हैं।",
    highlights: [
      { title: "एडमिशन और स्टूडेंट रिकॉर्ड", text: "पूछताछ से लेकर पासआउट तक एक ही स्टूडेंट प्रोफाइल, दस्तावेज़ और इतिहास के साथ।" },
      { title: "अटेंडेंस और पेरेंट अपडेट", text: "क्लास के हिसाब से रोज़ की अटेंडेंस, और पेरेंट्स को बिना ऑफिस के फोन कॉल के जानकारी।" },
      { title: "फीस, रसीद और बकाया", text: "हर स्टूडेंट की फीस, रसीद और बकाया ट्रैक, और अकाउंटेंट के लिए साफ रिपोर्ट।" },
      { title: "एग्ज़ाम, रिपोर्ट कार्ड और पेरेंट ऐप", text: "मार्क्स एंट्री, मार्कशीट और रिपोर्ट कार्ड, साथ में पेरेंट पोर्टल और Android कंपैनियन ऐप।" },
    ],
    deployment:
      "क्लाउड या ऑन-प्रेमिस सेटअप। हम पुराने स्टूडेंट और फीस रिकॉर्ड इम्पोर्ट करने में मदद करते हैं, ऑफिस स्टाफ और टीचर्स को ट्रेनिंग देते हैं, और गो-लाइव के बाद भी सपोर्ट करते हैं। " + REMOTE_HI,
    faqs: [
      { q: "क्या पेरेंट्स के लिए मोबाइल ऐप है?", a: "हाँ। सिस्टम में पेरेंट पोर्टल और अटेंडेंस, फीस और रिज़ल्ट के लिए Android कंपैनियन ऐप शामिल है।" },
      { q: "क्या हमारा पुराना स्टूडेंट डेटा शिफ्ट हो सकता है?", a: "हम पुराने स्टूडेंट और फीस रिकॉर्ड इम्पोर्ट करने में मदद करते हैं। कितना समय लगेगा, यह आपके मौजूदा डेटा की स्थिति पर निर्भर है।" },
      { q: "क्या आज़मगढ़ में आमने-सामने डेमो मिलता है?", a: "हाँ। हमारा ऑफिस आज़मगढ़ में है, इसलिए आज़मगढ़ के स्कूलों के लिए डेमो, सेटअप और स्टाफ ट्रेनिंग आमने-सामने हो सकती है।" },
    ],
  },
  "inventory-management": {
    problem:
      "रजिस्टर या स्प्रेडशीट में रखा स्टॉक लिखते ही पुराना हो जाता है। सामान बिना चेतावनी के खत्म हो जाता है, पर्चेज़ ऑर्डर देर से जाते हैं और कोई ठीक से नहीं बता पाता कि गोदाम में असल में क्या है।",
    whoFor:
      "दुकानें, डिस्ट्रीब्यूटर, वर्कशॉप और छोटे मैन्युफैक्चरर, जो सामान खरीदते, रखते और बेचते हैं और जिन्हें सही स्टॉक पोज़िशन चाहिए।",
    highlights: [
      { title: "लाइव स्टॉक ट्रैकिंग", text: "हर खरीद, बिक्री और एडजस्टमेंट से स्टॉक तुरंत अपडेट, आइटम और लोकेशन के हिसाब से।" },
      { title: "पर्चेज़ ऑर्डर", text: "कम स्टॉक वाले आइटम से पर्चेज़ ऑर्डर बनाएं और सामान आने तक ट्रैक करें।" },
      { title: "लो-स्टॉक अलर्ट", text: "हर आइटम का न्यूनतम लेवल तय करें और खत्म होने से पहले देखें कि क्या मंगाना है।" },
      { title: "वेंडर और रिपोर्ट", text: "वेंडर की जानकारी और खरीद का इतिहास एक जगह, और स्टॉक व पर्चेज़ रिपोर्ट ज़रूरत पर।" },
    ],
    deployment: DEPLOY_HI + " " + REMOTE_HI,
    faqs: [
      { q: "क्या एक से ज़्यादा गोदाम या दुकान संभल सकती हैं?", a: "स्टॉक लोकेशन के हिसाब से ट्रैक हो सकता है। सटीक सेटअप डेमो के दौरान आपके साथ तय होता है।" },
      { q: "क्या हम अपनी मौजूदा आइटम लिस्ट इम्पोर्ट कर सकते हैं?", a: "हाँ। स्प्रेडशीट की आइटम लिस्ट इम्पोर्ट हो सकती है, ताकि आपको शुरू से न भरना पड़े।" },
      { q: "क्या यह बिलिंग के साथ चलता है?", a: "हाँ। स्टॉक को बिलिंग से जोड़ा जा सकता है ताकि बिक्री पर स्टॉक अपने आप घटे। हम इसे आपके वर्कफ़्लो के हिसाब से कस्टमाइज़ भी कर सकते हैं।" },
    ],
  },
  "library-management": {
    problem:
      "हाथ के रजिस्टर में यह जानना मुश्किल होता है कि कौन-सी किताब किसके पास है, कब लौटानी है और कितना जुर्माना बाकी है। कैटलॉग खोजने और स्टॉक गिनने में दिन लग जाते हैं।",
    whoFor:
      "स्कूल, कॉलेज और इंस्टीट्यूट की लाइब्रेरी, और कम्युनिटी लाइब्रेरी जो बिना लंबे सेटअप के डिजिटल होना चाहती हैं।",
    highlights: [
      { title: "कैटलॉग मैनेजमेंट", text: "लेखक, कैटेगरी और कॉपियों के साथ किताबें जोड़ें और पूरा कलेक्शन सेकंड में खोजें।" },
      { title: "बारकोड स्कैनिंग", text: "किताब और मेंबर कार्ड स्कैन करके तेज़ इश्यू और रिटर्न, हाथ से एंट्री की ज़रूरत नहीं।" },
      { title: "इश्यू और रिटर्न ट्रैकिंग", text: "कभी भी देखें कि क्या इश्यू है, क्या लेट है और किसके पास है।" },
      { title: "फाइन कलेक्शन", text: "लेट होने पर जुर्माना अपने आप निकलता है और मेंबर के नाम दर्ज होता है।" },
    ],
    deployment: DEPLOY_HI + " इसे स्कूल मैनेजमेंट ERP के हिस्से के रूप में भी इस्तेमाल किया जा सकता है। " + REMOTE_HI,
    faqs: [
      { q: "क्या बारकोड हार्डवेयर ज़रूरी है?", a: "बारकोड वैकल्पिक है, पर इश्यू और रिटर्न तेज़ हो जाता है। हम सही स्कैनर चुनने में सलाह दे सकते हैं।" },
      { q: "क्या यह हमारे स्कूल ERP के साथ चल सकता है?", a: "हाँ। यह अलग से भी मिलता है और स्कूल मैनेजमेंट ERP के हिस्से के रूप में भी।" },
      { q: "जुर्माना कैसे निकलता है?", a: "आप जुर्माने का नियम तय करते हैं, जैसे प्रति दिन तय रकम, और सिस्टम देर से लौटाने पर उसे लगा देता है।" },
    ],
  },
  "transport-management": {
    problem:
      "जब बसें फोन कॉल और कागज़ के रूट पर चलती हैं, तो पेरेंट्स को पता नहीं होता कि बस कहाँ है, ड्राइवर और रूट संभालना मुश्किल होता है और ट्रांसपोर्ट फीस हाथ से वसूलनी पड़ती है।",
    whoFor:
      "अपनी बसों या वैन वाले स्कूल और इंस्टीट्यूट, और स्टूडेंट्स को ले जाने वाले छोटे ट्रांसपोर्ट ऑपरेटर।",
    highlights: [
      { title: "GPS लाइव ट्रैकिंग", text: "हर गाड़ी कहाँ है, यह ऑफिस और पेरेंट्स को अंदाज़े से नहीं, सीधे दिखता है।" },
      { title: "रूट प्लानिंग", text: "रूट और स्टॉप तय करें और स्टूडेंट्स को उनसे जोड़ें।" },
      { title: "ड्राइवर मैनेजमेंट", text: "ड्राइवर और गाड़ी की जानकारी एक जगह।" },
      { title: "पेरेंट नोटिफिकेशन और फीस", text: "पेरेंट्स को ऑटोमेटेड SMS अपडेट, और हर स्टूडेंट की ट्रांसपोर्ट फीस का हिसाब।" },
    ],
    deployment: DEPLOY_HI + " GPS ट्रैकिंग के लिए हर गाड़ी में एक संगत ट्रैकिंग डिवाइस चाहिए; इसमें हम आपका मार्गदर्शन करते हैं। " + REMOTE_HI,
    faqs: [
      { q: "क्या बसों में GPS डिवाइस लगाना पड़ेगा?", a: "हाँ, लाइव ट्रैकिंग के लिए हर गाड़ी में संगत GPS डिवाइस चाहिए। कौन-सा लेना है, इसमें हम बताएँगे।" },
      { q: "क्या पेरेंट्स को अपने-आप सूचना जा सकती है?", a: "हाँ। पेरेंट्स को उनके बच्चे के रूट के ऑटोमेटेड SMS अपडेट मिल सकते हैं।" },
      { q: "क्या ट्रांसपोर्ट फीस भी यहीं ट्रैक होगी?", a: "हाँ। ट्रांसपोर्ट फीस हर स्टूडेंट के हिसाब से ट्रैक होती है और यह स्कूल मैनेजमेंट ERP से जुड़ सकता है।" },
    ],
  },
  "clinic-software": {
    problem:
      "व्यस्त क्लिनिक में पेशेंट फाइल, अपॉइंटमेंट बुक, प्रिस्क्रिप्शन और दवाइयों के बिल अलग-अलग जगह रहते हैं। मरीज़ का इतिहास खोजने में समय लगता है और हर विज़िट में डॉक्टर के मिनट बर्बाद होते हैं।",
    whoFor:
      "सिंगल-डॉक्टर प्रैक्टिस और छोटे क्लिनिक, जो OPD चलाते हैं और सही पेशेंट रिकॉर्ड, अपॉइंटमेंट और बिलिंग चाहते हैं।",
    highlights: [
      { title: "पेशेंट रिकॉर्ड और EMR", text: "हर मरीज़ की विज़िट हिस्ट्री, डायग्नोसिस और नोट्स, सेकंड में मिल जाते हैं।" },
      { title: "अपॉइंटमेंट", text: "OPD अपॉइंटमेंट बुक और मैनेज करें ताकि वेटिंग रूम व्यवस्थित रहे।" },
      { title: "प्रिस्क्रिप्शन", text: "उसी स्क्रीन से प्रिस्क्रिप्शन बनाएं और अगली विज़िट के लिए रिकॉर्ड रखें।" },
      { title: "बिलिंग और दवा स्टॉक", text: "कंसल्टेशन और दवा के बिल, और साथ में मेडिसिन इन्वेंटरी।" },
    ],
    deployment: DEPLOY_HI + " " + REMOTE_HI,
    faqs: [
      { q: "यह एक डॉक्टर के लिए है या कई के लिए?", a: "यह क्लिनिक और OPD प्रैक्टिस के लिए बना है। कई डिपार्टमेंट वाले अस्पताल के लिए हमारा हॉस्पिटल मैनेजमेंट सिस्टम देखें।" },
      { q: "क्या पेशेंट डेटा सुरक्षित रहता है?", a: "एक्सेस रोल के हिसाब से मिलता है, और आपके चुने डिप्लॉयमेंट के अनुसार डेटा क्लाउड पर या आपके अपने सर्वर पर रहता है।" },
      { q: "क्या पुराने पेशेंट रिकॉर्ड शिफ्ट हो सकते हैं?", a: "स्प्रेडशीट के पुराने रिकॉर्ड इम्पोर्ट करने में हम मदद कर सकते हैं। मेहनत इस पर निर्भर है कि डेटा अभी कैसे रखा है।" },
    ],
  },
  "custom-erp": {
    problem:
      "कुछ बिज़नेस ऐसे वर्कफ़्लो पर चलते हैं जिसमें कोई रेडीमेड सॉफ्टवेयर फिट नहीं बैठता। या तो बिज़नेस को सॉफ्टवेयर के हिसाब से ढालना पड़ता है, या स्प्रेडशीट और कई टूल जोड़कर काम चलाना पड़ता है जो आपस में बात नहीं करते।",
    whoFor:
      "वे बिज़नेस जिनके अपने अप्रूवल फ्लो, रिपोर्ट या प्रोसेस हैं जिन्हें रेडीमेड ERP या CRM संभाल नहीं पाते।",
    highlights: [
      { title: "आपके वर्कफ़्लो पर बना", text: "हम इससे शुरू करते हैं कि आपका बिज़नेस असल में कैसे चलता है, और उसी के इर्द-गिर्द सिस्टम बनाते हैं।" },
      { title: "ERP और CRM", text: "ऑर्डर, कस्टमर, फॉलो-अप और रिपोर्ट एक जुड़े हुए सिस्टम में।" },
      { title: "वेब और मोबाइल", text: "ऑफिस के ब्राउज़र से या फोन पर, जैसी आपकी टीम को ज़रूरत हो।" },
      { title: "क्लाउड डिप्लॉयमेंट", text: "क्लाउड पर होस्ट, आपकी टीम के लिए ज़रूरी एक्सेस लेवल और बैकअप के साथ।" },
    ],
    deployment: "क्लाउड पर डिप्लॉय, और डिलीवरी चरणों में तय होती है ताकि आपको काम करता सॉफ्टवेयर जल्दी दिखे। गो-लाइव के बाद भी सपोर्ट। " + REMOTE_HI,
    faqs: [
      { q: "यह आपके रेडीमेड प्रोडक्ट्स से कैसे अलग है?", a: "स्कूल ERP या इन्वेंटरी जैसे रेडीमेड प्रोडक्ट जल्दी शुरू हो जाते हैं। कस्टम ERP उस वर्कफ़्लो के लिए है जो उनमें कवर नहीं होता।" },
      { q: "शुरुआत कैसे होती है?", a: "हम आपके प्रोसेस पर चर्चा करते हैं, स्कोप तय करते हैं और चरणों में बनाते हैं। खर्च स्कोप पर निर्भर है, इसलिए कोटेशन चर्चा के बाद देते हैं।" },
      { q: "बनने के बाद सिस्टम का मालिक कौन होगा?", a: "काम शुरू होने से पहले मालिकाना शर्तें लिखित में तय की जाती हैं।" },
    ],
  },
  hrms: {
    problem:
      "कागज़ और स्प्रेडशीट पर HR का काम होने से अटेंडेंस पर विवाद, गलत लीव बैलेंस और हर महीने सैलरी की दोबारा गणना होती है। कर्मचारी बार-बार HR से स्लिप और बैलेंस पूछते रहते हैं।",
    whoFor:
      "बढ़ती कंपनियाँ और संस्थान, जिनके लिए अटेंडेंस, लीव और पेरोल में स्प्रेडशीट अब काफी नहीं है।",
    highlights: [
      { title: "अटेंडेंस और लीव", text: "अटेंडेंस दर्ज करें और लीव रिक्वेस्ट व बैलेंस बिना आगे-पीछे के संभालें।" },
      { title: "पेरोल प्रोसेसिंग", text: "अटेंडेंस और लीव के आधार पर मासिक सैलरी की गणना, और पेस्लिप तैयार।" },
      { title: "एम्प्लॉई सेल्फ-सर्विस", text: "कर्मचारी अपनी पेस्लिप, लीव बैलेंस और अटेंडेंस खुद देखते हैं।" },
      { title: "परफॉर्मेंस ट्रैकिंग", text: "रिव्यू साइकिल और परफॉर्मेंस रिकॉर्ड एक जगह।" },
    ],
    deployment: DEPLOY_HI + " सेटअप के दौरान सैलरी के नियम आपकी पॉलिसी के अनुसार तय होते हैं। " + REMOTE_HI,
    faqs: [
      { q: "क्या पेरोल के नियम हमारी पॉलिसी के अनुसार होंगे?", a: "हाँ। सैलरी कॉम्पोनेंट और लीव के नियम सेटअप में आपकी पॉलिसी के अनुसार तय होते हैं।" },
      { q: "क्या कर्मचारी अपनी पेस्लिप देख सकते हैं?", a: "हाँ। एम्प्लॉई सेल्फ-सर्विस में स्टाफ पेस्लिप, लीव बैलेंस और अटेंडेंस देख सकता है।" },
      { q: "क्या यह सिर्फ कंपनियों के लिए है?", a: "नहीं। स्कूल और इंस्टीट्यूट भी इसे स्टाफ पेरोल और अटेंडेंस के लिए इस्तेमाल कर सकते हैं।" },
    ],
  },
  "institute-management": {
    problem:
      "कोचिंग सेंटर बैच, टाइमिंग, फीस की किस्तें और टेस्ट रिज़ल्ट कॉपी और WhatsApp में संभालते हैं। फीस बकाया छूट जाती है और पेरेंट्स को पता नहीं चलता कि बच्चा कैसा कर रहा है।",
    whoFor:
      "कोचिंग सेंटर, ट्यूशन इंस्टीट्यूट और ट्रेनिंग अकादमी, जो कई बैच चलाते हैं।",
    highlights: [
      { title: "बैच शेड्यूलिंग", text: "बैच बनाएं, टाइमिंग तय करें और स्टूडेंट व टीचर जोड़ें।" },
      { title: "फीस कलेक्शन", text: "हर स्टूडेंट की किस्तें और बकाया फीस, रसीद के साथ ट्रैक करें।" },
      { title: "टेस्ट और रिज़ल्ट", text: "टेस्ट के अंक दर्ज करें और समय के साथ हर स्टूडेंट की प्रगति देखें।" },
      { title: "पेरेंट कम्युनिकेशन", text: "पेरेंट्स को अटेंडेंस, रिज़ल्ट और फीस बकाया की जानकारी देते रहें।" },
    ],
    deployment: DEPLOY_HI + " " + REMOTE_HI,
    faqs: [
      { q: "यह स्कूल ERP से कैसे अलग है?", a: "यह बैच, फीस की किस्तों और टेस्ट के इर्द-गिर्द बना है, जैसे कोचिंग संस्थान चलते हैं, न कि क्लासेस वाले पूरे स्कूल सत्र के लिए।" },
      { q: "क्या फीस की किस्तें ट्रैक हो सकती हैं?", a: "हाँ। किस्तें, रसीदें और बकाया हर स्टूडेंट के हिसाब से ट्रैक होते हैं।" },
      { q: "क्या पेरेंट्स रिज़ल्ट देख सकते हैं?", a: "पेरेंट्स को रिज़ल्ट और अटेंडेंस की जानकारी दी जा सकती है। कैसे, यह हम सेटअप में तय करते हैं।" },
    ],
  },
  cms: {
    problem:
      "अगर वेबसाइट पर हर टेक्स्ट या फोटो बदलने के लिए डेवलपर चाहिए, तो छोटे अपडेट दिनों तक अटके रहते हैं। टीमें अक्सर पुरानी जानकारी साइट पर छोड़ देती हैं।",
    whoFor:
      "बिज़नेस, स्कूल और संस्थाएँ जिनका नॉन-टेक्निकल स्टाफ अपनी वेबसाइट खुद अपडेट करना चाहता है।",
    highlights: [
      { title: "पेज बिल्डर", text: "बिना कोड लिखे पेज एडिट और जोड़ें।" },
      { title: "ब्लॉग और मीडिया लाइब्रेरी", text: "पोस्ट पब्लिश करें और इमेज व फाइलें एक जगह संभालें।" },
      { title: "रोल-बेस्ड एक्सेस", text: "हर व्यक्ति को उतना ही एक्सेस दें जितना ज़रूरी हो, लेखक से एडमिन तक।" },
      { title: "SEO-फ्रेंडली एडिटर", text: "हर पेज का टाइटल, डिस्क्रिप्शन और साफ URL खुद सेट करें।" },
    ],
    deployment: DEPLOY_HI + " इसे हमारी वेबसाइट डिज़ाइन और डेवलपमेंट सर्विस के साथ नई वेबसाइट में भी बनाया जा सकता है। " + REMOTE_HI,
    faqs: [
      { q: "क्या कंटेंट अपडेट के लिए डेवलपर चाहिए?", a: "नहीं। रोज़ के पेज, ब्लॉग और मीडिया बदलाव एडमिन पैनल से हो जाते हैं।" },
      { q: "क्या यह सुरक्षित है?", a: "एक्सेस रोल के हिसाब से और लॉगिन से सुरक्षित रहता है, और हम इसे सुरक्षा का ध्यान रखकर सेट करते हैं।" },
      { q: "क्या इसे हमारी मौजूदा वेबसाइट में जोड़ा जा सकता है?", a: "यह इस पर निर्भर है कि मौजूदा साइट कैसे बनी है। सुझाव देने से पहले हम यह जाँचते हैं।" },
    ],
  },
  "pathology-lab-management": {
    problem:
      "जब बुकिंग, सैंपल ID, रिज़ल्ट और बिल अलग-अलग लिखे जाते हैं तो लैब का समय बर्बाद होता है। सैंपल में गड़बड़ी या रिपोर्ट में देरी का नुकसान मरीज़ और लैब की साख, दोनों को होता है।",
    whoFor:
      "पैथोलॉजी और डायग्नोस्टिक लैब और कलेक्शन सेंटर, जो ट्रैक किए गए सैंपल और साफ, प्रिंट होने लायक रिपोर्ट चाहते हैं।",
    highlights: [
      { title: "टेस्ट बुकिंग", text: "मरीज़ रजिस्टर करें और साफ प्राइस लिस्ट के साथ टेस्ट बुक करें।" },
      { title: "सैंपल ट्रैकिंग", text: "हर सैंपल की ID, ताकि कलेक्शन से रिज़ल्ट तक उसे फॉलो किया जा सके।" },
      { title: "रिपोर्ट जनरेशन", text: "रिज़ल्ट दर्ज करें और प्रिंट या डिजिटल शेयर के लिए रिपोर्ट तैयार करें।" },
      { title: "बिलिंग", text: "हर मरीज़ और टेस्ट के साथ बिल और भुगतान दर्ज।" },
    ],
    deployment: DEPLOY_HI + " रिपोर्ट के फॉर्मेट आपकी लैब के मौजूदा लेआउट के अनुसार सेट किए जाते हैं। " + REMOTE_HI,
    faqs: [
      { q: "क्या रिपोर्ट हमारी लैब के फॉर्मेट में बन सकती है?", a: "हाँ। ऑनबोर्डिंग में रिपोर्ट का लेआउट आपकी लैब के अनुसार सेट किया जाता है।" },
      { q: "क्या मरीज़ों को रिपोर्ट डिजिटल मिल सकती है?", a: "हाँ। रिपोर्ट प्रिंट के साथ डिजिटल डिलीवरी के लिए भी बन सकती है।" },
      { q: "क्या इसमें बिलिंग भी है?", a: "हाँ। बिलिंग सिस्टम का हिस्सा है और हर बुकिंग से जुड़ी रहती है।" },
    ],
  },
  "hospital-management": {
    problem:
      "अस्पताल में OPD और IPD मरीज़, बेड अलॉटमेंट, फार्मेसी और बिलिंग अलग-अलग डिपार्टमेंट संभालते हैं। जुड़े हुए सिस्टम के बिना जानकारी बार-बार भरनी पड़ती है और काउंटरों पर देरी बढ़ती है।",
    whoFor:
      "कई डिपार्टमेंट वाले अस्पताल और नर्सिंग होम, जिनमें OPD, IPD, फार्मेसी और बिलिंग काउंटर हैं।",
    highlights: [
      { title: "OPD और IPD मैनेजमेंट", text: "आउटपेशेंट विज़िट और एडमिशन एक ही पेशेंट रिकॉर्ड में।" },
      { title: "बेड अलॉटमेंट", text: "देखें कौन-से बेड खाली हैं और भर्ती मरीज़ों को आवंटित करें।" },
      { title: "फार्मेसी और बिलिंग", text: "फार्मेसी और अस्पताल के बिल मरीज़ के रिकॉर्ड से जुड़े हुए।" },
      { title: "डिपार्टमेंट रिकॉर्ड", text: "हर डिपार्टमेंट अपना रिकॉर्ड उसी सिस्टम में रखता है।" },
    ],
    deployment: "आपके अस्पताल के डिपार्टमेंट और वर्कफ़्लो के अनुसार सेटअप, क्लाउड या ऑन-प्रेमिस, स्टाफ ट्रेनिंग और गो-लाइव के बाद सपोर्ट के साथ। " + REMOTE_HI,
    faqs: [
      { q: "यह क्लिनिक सॉफ्टवेयर से कैसे अलग है?", a: "क्लिनिक सॉफ्टवेयर OPD प्रैक्टिस के लिए है। हॉस्पिटल मैनेजमेंट सिस्टम में IPD, बेड, फार्मेसी और कई डिपार्टमेंट शामिल हैं।" },
      { q: "क्या इसे हमारे डिपार्टमेंट के अनुसार कॉन्फ़िगर किया जा सकता है?", a: "हाँ। सिस्टम आपके डिपार्टमेंट और वर्कफ़्लो के हिसाब से सेट किया जाता है।" },
      { q: "सेटअप में कितना समय लगता है?", a: "यह अस्पताल के आकार और कितने डिपार्टमेंट साथ में लाइव होंगे, इस पर निर्भर है। आपका सेटअप समझने के बाद हम टाइमलाइन बताते हैं।" },
    ],
  },
};
