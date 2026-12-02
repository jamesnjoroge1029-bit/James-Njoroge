export type ServiceCategory = 'cyber-200' | 'design-software' | 'ict-training';

export interface CyberService {
  id: string;
  index: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  priceLabel: string;
  numericBasePrice: number;
  isFixedTwoHundred: boolean;
  turnaround: string;
  summary: string;
  deliverables: string[];
  accentTone: 'blue' | 'red' | 'green';
}

export const WHATSAPP_DISPLAY = '0796650240';
export const WHATSAPP_INTL = '254796650240';

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_cyber_studio_1796213950183.jpg',
  cyberPrint: '/src/assets/images/cyber_print_gov_1796213950873.jpg',
  softwareHub: '/src/assets/images/software_dev_hub_1796213952585.jpg',
  ictLab: '/src/assets/images/ict_training_lab_1796213951708.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export function buildSingleServiceWhatsAppUrl(service: CyberService): string {
  const message = [
    `Hello Sparksource Cyber Cafe (0796650240),`,
    `I would like to request: ${service.name}`,
    `Listed Price: ${service.priceLabel}`,
    `Category: ${service.categoryLabel}`,
    ``,
    `Please share the next steps to get started.`,
  ].join('\n');

  return buildWhatsAppUrl(message);
}

export const CYBER_SERVICES: CyberService[] = [
  {
    id: 'printing',
    index: '01',
    name: 'Document & Color Printing',
    category: 'cyber-200',
    categoryLabel: 'Cyber & Office',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: 'Ready in 5 mins',
    summary:
      'Crisp laser color and black-and-white printing for CVs, business proposals, forms, and academic handouts. Send files directly on WhatsApp before you arrive.',
    deliverables: ['Laser B/W & Full Color', 'A4 & Photo Gloss Paper', 'WhatsApp File Print Queue'],
    accentTone: 'blue',
  },
  {
    id: 'photocopying',
    index: '02',
    name: 'High-Speed Photocopying',
    category: 'cyber-200',
    categoryLabel: 'Cyber & Office',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: 'Instant counter service',
    summary:
      'Sharp single and double-sided photocopying for IDs, certificates, deeds, and multi-page document packs at flat KSh 200 pack rate.',
    deliverables: ['Duplex & Single-Sided Copies', 'ID & Certificate Scaling', 'Neat Stapled Sets'],
    accentTone: 'red',
  },
  {
    id: 'scanning',
    index: '03',
    name: 'Document Scanning & PDF Prep',
    category: 'cyber-200',
    categoryLabel: 'Cyber & Office',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: 'Same-session delivery',
    summary:
      'High-resolution flat and feeder scanning converted to clean, size-optimized PDFs ready for eCitizen, job portals, or WhatsApp dispatch.',
    deliverables: ['300–600 DPI Crisp Scans', 'Multi-Page PDF Merging', 'Size Compression for Portals'],
    accentTone: 'green',
  },
  {
    id: 'ecitizen',
    index: '04',
    name: 'eCitizen (All Services)',
    category: 'cyber-200',
    categoryLabel: 'Government Portal',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: '10–20 mins online',
    summary:
      'Complete assistance across every eCitizen portal service: Passport applications, Good Conduct (DCI), NTSA TIMS, business registration, and civil certificates.',
    deliverables: ['Passport & DCI Good Conduct', 'NTSA Driving & Vehicle Services', 'Business Name & Certificates'],
    accentTone: 'green',
  },
  {
    id: 'kra',
    index: '05',
    name: 'KRA iTax (All Services)',
    category: 'cyber-200',
    categoryLabel: 'Government Portal',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: '10–15 mins online',
    summary:
      'Every KRA iTax task handled accurately at KSh 200: new PIN registration, Nil and PAYE income tax returns, Tax Compliance Certificates (TCC), and email updates.',
    deliverables: ['New KRA PIN & Retrieval', 'Nil, Individual & MRI Returns', 'Tax Compliance Certificate'],
    accentTone: 'red',
  },
  {
    id: 'quick-graphic',
    index: '06',
    name: 'Quick Graphic Design (Cyber Pack)',
    category: 'cyber-200',
    categoryLabel: 'Express Design',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: 'Same-day turnaround',
    summary:
      'Fast digital artwork for social announcements, simple event posters, passport photo sizing, and single-card layouts at our flat cyber price.',
    deliverables: ['Event Flyers & Status Posters', 'Passport Photo Formatting', 'Print & WhatsApp Ready JPG/PDF'],
    accentTone: 'blue',
  },
  {
    id: 'starter-web',
    index: '07',
    name: 'Starter Web Design Consultation',
    category: 'cyber-200',
    categoryLabel: 'Express Web',
    priceLabel: 'KSh 200',
    numericBasePrice: 200,
    isFixedTwoHundred: true,
    turnaround: 'Same-day session',
    summary:
      'Initial website planning session, domain name availability check, or one-page business link layout sketch to get your brand online fast.',
    deliverables: ['One-Page Layout Blueprint', 'Domain & Hosting Guidance', 'WhatsApp Business Link Setup'],
    accentTone: 'blue',
  },
  {
    id: 'web-design',
    index: '08',
    name: 'Web Design & Business Websites',
    category: 'design-software',
    categoryLabel: 'Design & Web Studio',
    priceLabel: 'From KSh 5,000',
    numericBasePrice: 5000,
    isFixedTwoHundred: false,
    turnaround: '3–7 days delivery',
    summary:
      'Custom responsive websites for shops, schools, clinics, and companies with clean mobile layouts, SEO structure, and direct WhatsApp customer ordering.',
    deliverables: ['Mobile-First Responsive Pages', 'WhatsApp Lead & Order Forms', 'Fast Hosting & SSL Setup'],
    accentTone: 'blue',
  },
  {
    id: 'graphic-design',
    index: '09',
    name: 'Brand Graphic Design Studio',
    category: 'design-software',
    categoryLabel: 'Design & Web Studio',
    priceLabel: 'From KSh 500',
    numericBasePrice: 500,
    isFixedTwoHundred: false,
    turnaround: '24–48 hours',
    summary:
      'Complete visual branding packages including custom company logos, multi-page company profiles, product packaging labels, banners, and print artwork.',
    deliverables: ['Custom Logo & Brand Colors', 'Company Profiles & Brochures', 'High-Res Print & Vector Files'],
    accentTone: 'red',
  },
  {
    id: 'software-design',
    index: '10',
    name: 'Software Design & UI/UX Architecture',
    category: 'design-software',
    categoryLabel: 'Software Engineering',
    priceLabel: 'From KSh 3,500',
    numericBasePrice: 3500,
    isFixedTwoHundred: false,
    turnaround: '3–5 days',
    summary:
      'User interface design, clickable product prototypes, system flow diagrams, and clean database schemas built before coding begins.',
    deliverables: ['Clickable UI/UX Wireframes', 'System & Database Architecture', 'Developer-Ready Design Specs'],
    accentTone: 'blue',
  },
  {
    id: 'software-dev',
    index: '11',
    name: 'Custom Software Development',
    category: 'design-software',
    categoryLabel: 'Software Engineering',
    priceLabel: 'From KSh 10,000',
    numericBasePrice: 10000,
    isFixedTwoHundred: false,
    turnaround: '1–3 weeks',
    summary:
      'Reliable desktop and web applications tailored to local businesses: Point-of-Sale (POS) billing, stock tracking, school management, and automated portals.',
    deliverables: ['POS, Inventory & Billing Apps', 'Role-Based Admin Dashboards', 'M-Pesa & Receipt Printing Ready'],
    accentTone: 'green',
  },
  {
    id: 'mobile-app-dev',
    index: '12',
    name: 'Mobile App Development',
    category: 'design-software',
    categoryLabel: 'Software Engineering',
    priceLabel: 'From KSh 12,000',
    numericBasePrice: 12000,
    isFixedTwoHundred: false,
    turnaround: '2–4 weeks',
    summary:
      'Fast Android and iOS mobile apps built for delivery, booking, retail, and community services with offline support and M-Pesa integration.',
    deliverables: ['Android APK & Play Store Ready', 'M-Pesa STK Push Integration', 'Real-Time Cloud Data Sync'],
    accentTone: 'blue',
  },
  {
    id: 'game-dev',
    index: '13',
    name: 'Game Development (2D & 3D)',
    category: 'design-software',
    categoryLabel: 'Software Engineering',
    priceLabel: 'From KSh 15,000',
    numericBasePrice: 15000,
    isFixedTwoHundred: false,
    turnaround: '2–4 weeks',
    summary:
      'Engaging 2D and 3D casual games, interactive educational quizzes, and arcade prototypes engineered for mobile phones, browsers, and desktop PCs.',
    deliverables: ['2D & 3D Game Mechanics', 'Mobile Touch & Desktop Controls', 'Sound, Scoring & Level Design'],
    accentTone: 'red',
  },
  {
    id: 'ict-teaching',
    index: '14',
    name: 'ICT Teaching & Computer Packages',
    category: 'ict-training',
    categoryLabel: 'ICT & Coding Academy',
    priceLabel: 'KSh 1,500 / Session · KSh 4,500 / Course',
    numericBasePrice: 1500,
    isFixedTwoHundred: false,
    turnaround: 'Flexible morning / evening',
    summary:
      'One-on-one and small-group practical training in Microsoft Word, Excel formulas, PowerPoint, email productivity, and safe online cyber skills.',
    deliverables: ['Hands-On PC Workstation', 'MS Office & Spreadsheet Mastery', 'Practical Assessment & Notes'],
    accentTone: 'green',
  },
  {
    id: 'programming-classes',
    index: '15',
    name: 'Programming & Coding Mentorship',
    category: 'ict-training',
    categoryLabel: 'ICT & Coding Academy',
    priceLabel: 'KSh 1,500 / Session · KSh 5,000 / Module',
    numericBasePrice: 1500,
    isFixedTwoHundred: false,
    turnaround: 'Project-based weekly track',
    summary:
      'Learn real-world software coding from scratch: Python, HTML/CSS/JavaScript, React web apps, SQL databases, and beginner game/mobile development.',
    deliverables: ['Python, Web Dev & App Tracks', 'Build Real Portfolio Projects', 'Beginner to Intermediate Mentorship'],
    accentTone: 'blue',
  },
];
