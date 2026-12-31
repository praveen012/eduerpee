// Longer, plain-English copy for each /services/* page. English only: other languages fall
// back to this text. No prices, client counts, rankings or guarantees are promised here.
export type ServiceDetail = {
  overview: string[];
  deliverables: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  whoFor: string;
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "web-development": {
    overview: [
      "A business website has one job: help the right visitor understand what you do and contact you. We design and build websites that load quickly on ordinary mobile connections, read clearly on small screens and are easy for search engines to understand.",
      "Most of our projects are company websites, service pages, school and hospital sites, and pharmacy websites. We build with React and TypeScript, and we can also build on a CMS if your team wants to edit pages without a developer.",
    ],
    deliverables: [
      { title: "Responsive design", text: "Layouts that work on phones, tablets and desktops, checked on real screen sizes." },
      { title: "Page speed", text: "Compressed images, lean code and sensible caching so pages open quickly." },
      { title: "On-page SEO basics", text: "Clean titles, headings, meta descriptions, sitemap and structured data on every page." },
      { title: "Contact and lead forms", text: "Forms that reach your inbox, with spam protection and a clear success message." },
      { title: "Analytics setup", text: "Search Console and analytics connected, so you can see where visitors come from." },
      { title: "Handover", text: "Source code, hosting details and a short walkthrough so you are never locked in." },
    ],
    steps: [
      { title: "Brief", text: "We list your pages, goals and the questions your customers ask." },
      { title: "Design", text: "You review layouts for the main pages before development starts." },
      { title: "Build", text: "We develop the site and share a working preview link." },
      { title: "Test and launch", text: "We test forms, speed and mobile views, then publish on your domain." },
    ],
    whoFor: "Local businesses, schools, hospitals, clinics, pharmacies, coaching institutes and growing companies that need a clear, fast website they can rely on.",
    faqs: [
      { q: "How long does a website take?", a: "It depends on the number of pages and features. After we see your requirements we give a realistic timeline in writing." },
      { q: "Can I edit the content myself?", a: "Yes, if you need that we can add a simple admin panel or use a CMS, so your team can update text and images." },
      { q: "Do you work with businesses outside Azamgarh?", a: "Yes. We work from Azamgarh and Mau and deliver remotely to other cities, with on-site visits on request." },
    ],
    related: [
      { label: "Website development in Purvanchal", href: "/website-development-company" },
      { label: "Digital marketing and SEO", href: "/services/digital-marketing" },
    ],
  },
  "mobile-app-development": {
    overview: [
      "A mobile app makes sense when customers or staff use your service every day. We build Android and iOS apps, and cross-platform apps with Flutter or React Native when one codebase is the better fit for the budget.",
      "Before writing code we agree on the screens, the data each screen needs and how the app talks to your backend. This keeps the scope clear and avoids surprises later.",
    ],
    deliverables: [
      { title: "Android and iOS apps", text: "Native or cross-platform, chosen after we understand your users and budget." },
      { title: "Backend and APIs", text: "Secure APIs, login, user roles and a database that supports the app." },
      { title: "Admin panel", text: "A web dashboard for your team to manage users, content and orders." },
      { title: "Push notifications", text: "Reminders and updates sent to users, such as fee dues or appointment alerts." },
      { title: "Store publishing", text: "Help with Google Play and App Store listings, screenshots and review." },
      { title: "Companion apps", text: "Parent or patient apps that connect to our school and hospital software." },
    ],
    steps: [
      { title: "Scope", text: "We write down the screens, roles and must-have features." },
      { title: "Prototype", text: "You tap through a clickable prototype before we build." },
      { title: "Develop", text: "We build in short stages and share test builds." },
      { title: "Release", text: "We publish to the stores and stay available for fixes." },
    ],
    whoFor: "Schools, hospitals, shops, service businesses and start-ups that want an app for customers, parents, patients or field staff.",
    faqs: [
      { q: "Should I build for Android and iOS together?", a: "Often a cross-platform build saves time and cost. We explain the trade-offs for your case before you decide." },
      { q: "Who owns the app?", a: "You do. You get the source code and the store accounts stay in your name." },
      { q: "Will the app work offline?", a: "It can, if you need it. Offline support adds scope, so we agree it up front." },
    ],
    related: [
      { label: "School ERP with parent app", href: "/solutions/school-erp" },
      { label: "Maintenance and support", href: "/services/maintenance-support" },
    ],
  },
  "ui-ux-design": {
    overview: [
      "Good design removes steps. We design screens so a first-time user can finish the task without help, whether that is paying a fee, booking an appointment or filling a form.",
      "We work in wireframes first, then visual design, so you can review structure before colours and fonts. The result is a set of screens a developer can build from directly.",
    ],
    deliverables: [
      { title: "User flows", text: "Maps of how a user moves from the first screen to the finished task." },
      { title: "Wireframes", text: "Simple layouts that settle structure and content before visual design." },
      { title: "Visual design", text: "Colours, type and components that match your brand." },
      { title: "Clickable prototype", text: "A tappable version you can test with real users before development." },
      { title: "Design system", text: "Reusable buttons, forms and layouts so new screens stay consistent." },
      { title: "Developer handoff", text: "Exported assets and clear specs for the build team." },
    ],
    steps: [
      { title: "Understand", text: "We talk to your team about users, goals and current problems." },
      { title: "Structure", text: "We draw flows and wireframes for review." },
      { title: "Design", text: "We apply your brand to the approved structure." },
      { title: "Test and refine", text: "We adjust the prototype based on feedback." },
    ],
    whoFor: "Teams building a new product, or fixing a website or app that users find confusing.",
    faqs: [
      { q: "Can you redesign an existing site or app?", a: "Yes. We review what exists, note the main problems and propose a redesign in stages." },
      { q: "Do I get the design files?", a: "Yes, you receive the editable design files and exported assets." },
      { q: "Do you also build the design?", a: "Yes, our developers can build it, or you can hand the files to your own team." },
    ],
    related: [
      { label: "Website design and development", href: "/services/web-development" },
      { label: "Logo and brand identity", href: "/services/branding" },
    ],
  },
  "cloud-devops": {
    overview: [
      "Software that works on a developer's laptop still has to run reliably for real users. We set up hosting, deployment and monitoring so your applications stay available and releases do not break production.",
      "We work with the major cloud providers and with simple VPS hosting, and we recommend the smallest setup that fits your traffic instead of the biggest one.",
    ],
    deliverables: [
      { title: "Cloud setup", text: "Servers, databases, storage and networking configured with sensible security defaults." },
      { title: "CI/CD pipelines", text: "Automated build, test and deploy so releases are repeatable." },
      { title: "Monitoring and alerts", text: "Uptime and error alerts so problems reach you before customers notice." },
      { title: "Backups", text: "Scheduled backups and a tested way to restore them." },
      { title: "Migration", text: "Moving an existing application to new hosting with minimal downtime." },
      { title: "Cost review", text: "A look at current hosting bills and where they can be reduced." },
    ],
    steps: [
      { title: "Review", text: "We study your current hosting, traffic and risks." },
      { title: "Plan", text: "We propose a setup and a migration order." },
      { title: "Implement", text: "We configure, automate and test it." },
      { title: "Hand over", text: "We document the setup and train your team." },
    ],
    whoFor: "Businesses running web applications, ERP systems or APIs that need stable hosting and a safe release process.",
    faqs: [
      { q: "Which cloud do you use?", a: "We work with AWS, Azure, Google Cloud and plain VPS hosting, and pick based on your needs and budget." },
      { q: "Can you take over our current hosting?", a: "Yes. We audit it first and then propose changes." },
      { q: "Do you provide ongoing monitoring?", a: "Yes, through our maintenance and support service." },
    ],
    related: [
      { label: "Maintenance and support", href: "/services/maintenance-support" },
      { label: "Software and IT consulting", href: "/services/software-consulting" },
    ],
  },
  "digital-marketing": {
    overview: [
      "Marketing works when it starts with a website that explains your service clearly. We combine technical SEO, content, social media and paid campaigns, and we report what we did each month in plain language.",
      "SEO takes time and no one can promise a ranking. What we can do is fix technical problems, publish useful pages and track how many people find you through Google.",
    ],
    deliverables: [
      { title: "Technical SEO", text: "Crawl, speed, sitemap, structured data and mobile checks." },
      { title: "Local SEO", text: "Google Business Profile setup and city pages for the areas you serve." },
      { title: "Content", text: "Service pages and blog posts that answer real customer questions." },
      { title: "Social media", text: "Regular posts and profile management on the channels your customers use." },
      { title: "Paid campaigns", text: "Google and Meta ads with a budget you control." },
      { title: "Monthly report", text: "Clear numbers: impressions, clicks, enquiries and what we plan next." },
    ],
    steps: [
      { title: "Audit", text: "We check your site, listings and current visibility." },
      { title: "Plan", text: "We agree on target services, cities and a content plan." },
      { title: "Execute", text: "We fix, publish and promote." },
      { title: "Report", text: "We review results every month and adjust." },
    ],
    whoFor: "Local and regional businesses that want more enquiries from search and social media.",
    faqs: [
      { q: "Can you guarantee first-page rankings?", a: "No. Nobody honestly can. We commit to the work and to transparent reporting." },
      { q: "How soon will I see results?", a: "SEO usually takes months to build. Paid ads can bring visits sooner, at an ongoing cost." },
      { q: "Do you build the website too?", a: "Yes, and it is often the first step, since the site must be fast and clear for marketing to work." },
    ],
    related: [
      { label: "Website design and development", href: "/services/web-development" },
      { label: "Read our blog", href: "/blog" },
    ],
  },
  "ai-development": {
    overview: [
      "AI is most useful when it removes a specific repetitive task: answering common questions, sorting documents, drafting replies or summarising reports. We start with one such task, build it, and measure whether it saves time.",
      "We build with OpenAI, Anthropic's Claude and Microsoft Azure AI, and connect them to your own data and tools. We are open about what AI does well and where a person must still check the result.",
    ],
    deliverables: [
      { title: "Chatbots and assistants", text: "Assistants that answer customer or staff questions from your own documents." },
      { title: "Workflow automation", text: "Automated steps between your forms, email, spreadsheets and software." },
      { title: "Document processing", text: "Extracting data from invoices, forms and reports." },
      { title: "Data and dashboards", text: "Reports and Power BI dashboards built on your business data." },
      { title: "Integration", text: "Connecting AI features to your existing ERP, CRM or website." },
      { title: "Guardrails", text: "Access control, logging and review steps so output can be checked." },
    ],
    steps: [
      { title: "Pick a use case", text: "We choose one task with a clear before and after." },
      { title: "Prototype", text: "We build a small working version on your data." },
      { title: "Evaluate", text: "We test accuracy and agree what needs human review." },
      { title: "Deploy", text: "We roll it out and watch how it performs." },
    ],
    whoFor: "Businesses with repetitive support, data entry or reporting work that they want to reduce.",
    faqs: [
      { q: "Will my data be used to train public models?", a: "We choose services and settings that suit your privacy needs and explain them before we start." },
      { q: "Is AI accurate enough for my business?", a: "It depends on the task. We test on your own examples and keep a person in the loop where mistakes matter." },
      { q: "Do I need a lot of data?", a: "Not always. Many assistants work from a set of your existing documents." },
    ],
    related: [
      { label: "Data analytics and Power BI", href: "/blog/data-analytics-power-bi-dashboards-business" },
      { label: "Software and IT consulting", href: "/services/software-consulting" },
    ],
  },
  "staff-augmentation": {
    overview: [
      "Sometimes a team needs extra hands for a few months rather than a permanent hire. We provide developers who join your project, follow your process and report to your lead.",
      "You stay in control of priorities and code. We handle the hiring, equipment and day-to-day availability of the engineers.",
    ],
    deliverables: [
      { title: "Frontend developers", text: "React, TypeScript and responsive interface work." },
      { title: "Backend developers", text: "APIs, databases and integrations in common stacks." },
      { title: "Mobile developers", text: "Android, iOS, Flutter and React Native." },
      { title: "QA and testing", text: "Manual and automated testing for your releases." },
      { title: "Flexible terms", text: "Monthly engagement that can grow or shrink with your workload." },
      { title: "Replacement", text: "If a fit is not right, we discuss a replacement." },
    ],
    steps: [
      { title: "Requirements", text: "You describe the skills, stack and duration." },
      { title: "Shortlist", text: "We share profiles for you to interview." },
      { title: "Onboard", text: "The developer joins your tools and meetings." },
      { title: "Review", text: "We check in regularly and adjust the team size." },
    ],
    whoFor: "Agencies, start-ups and IT teams with a deadline or a skill gap.",
    faqs: [
      { q: "Can I interview the developer first?", a: "Yes, you approve every developer before they start." },
      { q: "Who owns the code?", a: "You do. Work is done in your repositories under your agreement." },
      { q: "What working hours do developers follow?", a: "We agree overlap hours with your team at the start." },
    ],
    related: [
      { label: "Software and IT consulting", href: "/services/software-consulting" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  branding: {
    overview: [
      "A brand is the first thing people judge. We create logos and brand identities that look clear on a signboard, a website, an invoice and a phone screen.",
      "Every identity starts from your business: what you do, who you serve and how you want to be remembered. We then design a mark, colours and type that stay consistent everywhere.",
    ],
    deliverables: [
      { title: "Logo design", text: "A primary logo and simple variations for light and dark backgrounds." },
      { title: "Colour palette", text: "A small, usable set of brand colours with values for print and screen." },
      { title: "Typography", text: "Fonts for headings and body text that are free to use." },
      { title: "Brand guidelines", text: "A short guide on spacing, usage and do-and-don't examples." },
      { title: "Stationery", text: "Visiting cards, letterheads and invoice layouts on request." },
      { title: "Social media kit", text: "Profile pictures and post templates." },
    ],
    steps: [
      { title: "Discovery", text: "We learn about your business and your competitors." },
      { title: "Concepts", text: "We present logo directions for you to choose from." },
      { title: "Refine", text: "We polish the selected direction." },
      { title: "Deliver", text: "You receive final files in all common formats." },
    ],
    whoFor: "New businesses, and established businesses whose logo looks dated or inconsistent.",
    faqs: [
      { q: "How many concepts will I see?", a: "We agree this at the start, along with the number of revision rounds." },
      { q: "Do I own the logo?", a: "Yes. You receive the final files and full usage rights once the project is paid." },
      { q: "Can you update my old logo?", a: "Yes, we can refresh an existing logo instead of replacing it." },
    ],
    related: [
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "Website design and development", href: "/services/web-development" },
    ],
  },
  "maintenance-support": {
    overview: [
      "Software needs care after launch. Plugins age, servers need updates and users find edge cases. We keep your website, app or ERP healthy with regular updates and a team to call when something breaks.",
      "Support covers our own projects and systems built by others, after we review the code and hosting.",
    ],
    deliverables: [
      { title: "Bug fixes", text: "Prompt investigation and fixes for reported problems." },
      { title: "Updates and patches", text: "Framework, library and server updates to close known security issues." },
      { title: "Backups and monitoring", text: "Scheduled backups and uptime alerts." },
      { title: "Small changes", text: "New text, pages, reports and minor features each month." },
      { title: "Helpdesk", text: "Phone and email support during working hours." },
      { title: "Monthly summary", text: "A short note on what we fixed and what needs attention." },
    ],
    steps: [
      { title: "Review", text: "We check the current state of your system." },
      { title: "Agree scope", text: "We list what is covered and the response targets." },
      { title: "Support", text: "You report issues by phone or email." },
      { title: "Improve", text: "We suggest fixes and upgrades each month." },
    ],
    whoFor: "Businesses running a website, app or ERP who do not have an in-house developer.",
    faqs: [
      { q: "Do you support software built by someone else?", a: "Often yes, after a short review of the code and hosting." },
      { q: "What are your support hours?", a: "Our office hours are Monday to Saturday, 10:00 to 19:00." },
      { q: "How do I report a problem?", a: "By phone on +91 91980 42867 or email at support@eduerpee.com." },
    ],
    related: [
      { label: "Cloud and DevOps", href: "/services/cloud-devops" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  "software-consulting": {
    overview: [
      "Many software problems are decided before development begins: which platform, which architecture, build or buy. We give independent advice so you spend money on the right thing.",
      "A consulting engagement ends with a written recommendation you can use with any vendor, including us or someone else.",
    ],
    deliverables: [
      { title: "Requirements review", text: "We turn rough ideas into a clear feature list." },
      { title: "Architecture advice", text: "Suggested structure, technology and hosting for your needs." },
      { title: "Build vs buy", text: "A comparison of custom development and ready-made software." },
      { title: "Roadmap", text: "A phased plan so you can start small and grow." },
      { title: "Vendor evaluation", text: "Questions to ask and risks to check when choosing a vendor." },
      { title: "Technical audit", text: "A review of an existing system's code, security and hosting." },
    ],
    steps: [
      { title: "Listen", text: "We meet your team and review current systems." },
      { title: "Analyse", text: "We compare options against your goals and budget." },
      { title: "Recommend", text: "We present a written plan and the reasons behind it." },
      { title: "Support", text: "We can help you execute, or hand the plan to another team." },
    ],
    whoFor: "Owners and managers planning ERP, a website, an app or a digital transformation.",
    faqs: [
      { q: "Do I have to hire you for development afterwards?", a: "No. The recommendation is yours to use anywhere." },
      { q: "How long does a consultation take?", a: "A focused review can be a few days. Larger audits take longer, and we confirm the time first." },
      { q: "Can you review a quote from another vendor?", a: "Yes, we can read it and point out gaps." },
    ],
    related: [
      { label: "Custom ERP development", href: "/custom-erp-development/purvanchal" },
      { label: "IT staff augmentation", href: "/services/staff-augmentation" },
    ],
  },
};
