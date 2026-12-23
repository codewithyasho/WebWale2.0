export type ServiceItem = {
  id: string;
  index: string;
  title: string;
  summary: string;
  tag: string;
  tone: 'paper' | 'butter' | 'obsidian';
};

export type ProjectCategory = 'web' | 'saas' | 'app';

export type ProjectItem = {
  id: string;
  title: string;
  domain: string;
  url: string;
  image: string;
  alt: string;
  badge: string;
  category: ProjectCategory;
  description: string;
  metric?: string;
};

export type PackageItem = {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  featured?: boolean;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  deliveryTime: string;
};

export type TestimonialItem = {
  id: string;
  quote: string;
  name: string;
  role: string;
  tag: string;
};

export type LegalSection = {
  number: string;
  title: string;
  bullets: string[];
};

export type LegalDoc = {
  slug: 'terms' | 'privacy' | 'refund';
  title: string;
  description: string;
  updated: string;
  appliesTo: string;
  sections: LegalSection[];
};

export const CONTACT = {
  whatsappPrimary: 'https://wa.me/918605060204',
  whatsappPrimaryDisplay: '+91 86050 60204',
  whatsappAppDev: 'https://wa.me/917020955956',
  whatsappAppDevDisplay: '+91 70209 55956',
  email: 'webwalesolutions@gmail.com',
};

export const HERO_ROTATING_WORDS = [
  'Premium Websites',
  'Full-Stack Apps',
  'E-Commerce Stores',
  'Mobile Products',
  'SEO Growth Engines',
];

export const MARQUEE_ITEMS = [
  'BRAND + WEB DESIGN',
  'FULL-STACK WEB APPS',
  'ANDROID & IOS APPS',
  'E-COMMERCE & RAZORPAY',
  'AI CHATBOTS & AUTOMATION',
  '#1 GOOGLE SEO RANKINGS',
  '1 TO 3 WEEK DELIVERY',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-web',
    index: '01',
    title: 'Brand + Web Design',
    summary: 'Positioning, UI design systems, and crisp editorial layouts that make brands feel unmistakably premium.',
    tag: 'FIGMA + UI SYSTEMS',
    tone: 'butter',
  },
  {
    id: 'web-dev',
    index: '02',
    title: 'Web Development',
    summary: 'Fast, responsive, custom-engineered web builds built for Core Web Vitals, clean architecture, and scale.',
    tag: 'REACT + MODERN STACK',
    tone: 'paper',
  },
  {
    id: 'app-dev',
    index: '03',
    title: 'App Development',
    summary: 'Android and iOS mobile apps with authentication, payments, push notifications, and store launch support.',
    tag: 'ANDROID + IOS',
    tone: 'obsidian',
  },
  {
    id: 'ecommerce',
    index: '04',
    title: 'Ecommerce Builds',
    summary: 'Custom storefronts, food ordering systems, and Razorpay checkout flows built to convert traffic into orders.',
    tag: 'STOREFRONTS + PAYMENTS',
    tone: 'paper',
  },
  {
    id: 'landing-pages',
    index: '05',
    title: 'Landing Pages',
    summary: 'Campaign-ready conversion pages with clear visual hierarchy, sharp messaging, and friction-free CTAs.',
    tag: 'HIGH CONVERSION',
    tone: 'paper',
  },
  {
    id: 'content-copy',
    index: '06',
    title: 'Content + Copy',
    summary: 'Structured brand voice, scannable product narratives, and clear positioning that turn features into trust.',
    tag: 'MESSAGING + UX COPY',
    tone: 'paper',
  },
  {
    id: 'seo-perf',
    index: '07',
    title: 'SEO + Performance',
    summary: 'Technical SEO foundations, schema markup, analytics, and speed tuning engineered to rank #1 on Google.',
    tag: 'GOOGLE RANKING + VITALS',
    tone: 'butter',
  },
];

export const METRICS = [
  { value: '13+', label: 'Live Websites & Apps Shipped', accent: 'brand' as const },
  { value: '#1', label: 'Google Rankings Across Client Niches', accent: 'butter' as const },
  { value: '150%', label: 'Peak Client Engagement Lift', accent: 'brand' as const },
  { value: '1–3 Wks', label: 'Focused Sprint Delivery', accent: 'butter' as const },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'greatgraphics',
    title: 'Great Graphics',
    domain: 'greatgraphics.in',
    url: 'https://greatgraphics.co.in/',
    image: '/images/greate_graphics.png',
    alt: 'Great Graphics website preview',
    badge: 'BRAND + SEO',
    category: 'web',
    metric: 'Ranked #1 on Google',
    description: 'Professional branding, logo design, and premium packaging solutions in Jalgaon.',
  },
  {
    id: 'propeers',
    title: 'Propeers LMS',
    domain: 'propeers.in',
    url: 'https://www.propeers.in/',
    image: '/images/propeers.png',
    alt: 'Propeers website preview',
    badge: 'EDTECH LMS',
    category: 'saas',
    metric: 'Full-Stack Platform',
    description: 'Intuitive learning management system engineered for educational institutions and students.',
  },
  {
    id: 'theseventhsip',
    title: 'The Seventh Sip',
    domain: 'theseventhsip.online',
    url: 'https://theseventhsip.online',
    image: '/images/theseventhsip.png',
    alt: 'The Seventh Sip website preview',
    badge: 'FOOD E-COMMERCE',
    category: 'saas',
    metric: '+150% Engagement',
    description: 'Online food ordering system and brand storefront that doubled leads in the first month.',
  },
  {
    id: 'nexanimation',
    title: 'Nexanimation Studio',
    domain: 'nexanimation.studio',
    url: 'https://nexanimation.studio',
    image: '/images/nexanimation.png',
    alt: 'Nexanimation website preview',
    badge: 'CREATIVE STUDIO',
    category: 'web',
    metric: 'Ranked #1 on Google',
    description: 'Interactive showcase and portfolio engineered for a motion and creative agency.',
  },
  {
    id: 'gharkharcha',
    title: 'Ghar Kharcha',
    domain: 'Play Store · Ghar Kharcha',
    url: 'https://play.google.com/store/apps/details?id=com.family.tracker.family_expense_tracker',
    image: '/images/gharkharcha.png',
    alt: 'Ghar Kharcha app preview',
    badge: 'ANDROID APP',
    category: 'app',
    metric: '1.5k+ Downloads',
    description: 'Simple, clean family expense tracking app built and launched for Android.',
  },
  {
    id: 'wanderlust',
    title: 'WanderLust',
    domain: 'wanderlust.xyz',
    url: 'https://wanderlust.tushar-sonawane.xyz/',
    image: '/images/wanderlust.png',
    alt: 'WanderLust website preview',
    badge: 'TRAVEL + PAYMENTS',
    category: 'saas',
    metric: 'Razorpay Checkout',
    description: 'Complete travel booking system featuring integrated Razorpay payment workflows.',
  },
  {
    id: 'bhagavadgita',
    title: 'Bhagavad Gita : As It Is',
    domain: 'Play Store · Bhagavad Gita',
    url: 'https://play.google.com/store/apps/details?id=com.ddurgeshsmanifestations.bhagavad_gtasitis',
    image: '/images/bhagavadgita.png',
    alt: 'Bhagavad Gita app preview',
    badge: 'ANDROID APP',
    category: 'app',
    metric: '1k+ Downloads · 16 Languages',
    description: 'Multilingual Bhagavad Gita mobile reader available in Hindi, English, and 14 other languages.',
  },
  {
    id: 'actorportfolio',
    title: 'Tushar Waghmare',
    domain: 'tusharsurekhawaghamare.in',
    url: 'https://tusharsurekhawaghamare.in',
    image: '/images/actorportfolio.png',
    alt: 'Tushar Waghamare website preview',
    badge: 'TALENT PORTFOLIO',
    category: 'web',
    metric: 'Ranked #1 on Google',
    description: 'Premium personal brand portfolio built for actor Tushar Waghmare.',
  },
  {
    id: 'smiragroup',
    title: 'SMIRA Group',
    domain: 'smiragroup.in',
    url: 'https://smiragroup.in/',
    image: '/images/smira_group.png',
    alt: 'SMIRA Group website preview',
    badge: 'CORPORATE',
    category: 'web',
    description: 'Corporate digital presence for SMIRA Group HR and Compliance Solutions.',
  },
  {
    id: 'finwavetech',
    title: 'Finwave Tech',
    domain: 'finwavetech.net',
    url: 'https://finwavetech.net/',
    image: '/images/finwavetech.png',
    alt: 'Finwave Tech website preview',
    badge: 'TECHNOLOGY',
    category: 'web',
    description: 'Corporate website crafted for Finwave Tech technology solutions.',
  },
  {
    id: 'royaltech',
    title: 'RoyalTech IT Solutions',
    domain: 'royaltech.in',
    url: 'https://royaltech-94e0f.web.app/',
    image: '/images/royaltech.png',
    alt: 'RoyalTech website preview',
    badge: 'IT SOLUTIONS',
    category: 'web',
    description: 'Modern enterprise web experience for RoyalTech IT Solutions LLP.',
  },
  {
    id: 'yashodeep',
    title: 'Yashodeep Hundiwale',
    domain: 'yashodeep.me',
    url: 'https://yashodeep.me/',
    image: '/images/yashodeep.png',
    alt: 'Yashodeep Hundiwale website preview',
    badge: 'AI ENGINEER',
    category: 'web',
    description: 'Fast, clean personal portfolio engineered for an AI engineer.',
  },
  {
    id: 'tushar',
    title: 'Tushar Sonawane',
    domain: 'tushar-sonawane.xyz',
    url: 'https://tushar-sonawane.xyz/',
    image: '/images/tushar.png',
    alt: 'Tushar website preview',
    badge: 'DEVELOPER',
    category: 'web',
    description: 'Personal developer portfolio showcasing technical builds and capabilities.',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'BASIC · 1 WEEK',
    price: '₹4,999',
    period: 'T&C apply · ₹999 token',
    deliveryTime: '1 week delivery',
    summary: 'Ideal for founders, creators, and portfolios launching a fast, polished presence online.',
    deliverables: [
      'Design + Development',
      'Portfolio Website',
      'Database Integration',
      'Basic SEO + Analytics',
      'AI Integration',
      'Hosting + Domain included',
      '24/7 Support',
      '1 week delivery',
    ],
    ctaLabel: 'Start with Starter',
    ctaHref: 'https://wa.me/918605060204?text=Hi%20WebWale%2C%20I%20am%20interested%20in%20the%20Starter%20(%E2%82%B94%2C999)%20package.',
  },
  {
    id: 'fullstack',
    name: 'Full Stack',
    badge: 'MOST POPULAR · 3 WEEKS',
    price: '₹14,999',
    period: 'T&C apply · ₹1,999 token',
    featured: true,
    deliveryTime: '3 week delivery',
    summary: 'Complete end-to-end product stack for businesses ready to sell, automate, and scale.',
    deliverables: [
      'Design + Development + E-commerce',
      'Google Authentication',
      'Payment Integration',
      'AI tools (chatbots, automation) & Integrations',
      'SEO + analytics',
      'Ads Management',
      'Hosting + Domain included',
      'Mobile App Development',
      '24/7 Support',
      '3 week delivery',
    ],
    ctaLabel: 'Choose Full Stack',
    ctaHref: 'https://wa.me/918605060204?text=Hi%20WebWale%2C%20I%20am%20interested%20in%20the%20Full%20Stack%20(%E2%82%B914%2C999)%20package.',
  },
  {
    id: 'appdev',
    name: 'App Development',
    badge: 'CUSTOM SCOPE',
    price: 'Custom',
    period: 'Tailored milestone quote',
    deliveryTime: 'Milestone roadmap',
    summary: 'Dedicated mobile product engineering from UI system to Play Store and App Store release.',
    deliverables: [
      'Android + iOS apps',
      'UI/UX design system',
      'API + backend integration',
      'Authentication + payments',
      'Push notifications',
      'Play Store + App Store launch',
      'Ongoing maintenance',
    ],
    ctaLabel: 'Contact Developers',
    ctaHref: 'https://wa.me/917020955956?text=Hi%20WebWale%2C%20I%20want%20to%20discuss%20a%20custom%20Mobile%20App%20project.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'You Share the Vision',
    subtitle: 'Discovery & Architecture',
    description:
      'Tell us your goals, audience, and package. We lock down the sitemap, visual direction, and kickoff token with clear timelines.',
  },
  {
    step: '02',
    title: 'We Design & Engineer',
    subtitle: 'Interactive Staging Previews',
    description:
      'Strategy, UI system, and full-stack code happen under one roof. Review live preview links as we wire SEO, payments, and AI.',
  },
  {
    step: '03',
    title: 'Launch, Rank & Support',
    subtitle: 'Production & Growth',
    description:
      'We deploy your domain, configure analytics and search indexing, or publish to app stores, backed by responsive 24/7 studio support.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'baburao',
    quote:
      "WebWale's team is amazing to work with. They took our vision and turned it into a stunning website that perfectly represents our brand.",
    name: 'Baburao Wable',
    role: 'Founder, Royaltech IT Solutions LLP',
    tag: 'CORPORATE WEBSITE',
  },
  {
    id: 'uday',
    quote:
      'The team at WebWale is fantastic! They created a beautiful, user-friendly website for our company that has helped us attract new clients and grow our business.',
    name: 'Uday Magdum',
    role: 'Founder, Smira Group',
    tag: 'HR & COMPLIANCE',
  },
  {
    id: 'pritesh',
    quote:
      'WebWale felt like an in-house team. The site launched early and our leads doubled in the first month.',
    name: 'Pritesh Phuge',
    role: 'Founder, The Seventh Sip',
    tag: 'FOOD E-COMMERCE',
  },
  {
    id: 'tushar-w',
    quote:
      'The design system was clean, modern, and easy for our team to scale. We finally look as premium as we feel.',
    name: 'Tushar Waghmare',
    role: 'Actor',
    tag: 'TALENT PORTFOLIO',
  },
  {
    id: 'pratik',
    quote:
      "WebWale's team is amazing to work with. They took our vision and turned it into a stunning website that perfectly represents our brand.",
    name: 'Pratik Cabletray Pvt Ltd',
    role: 'Manufacturing',
    tag: 'INDUSTRIAL BRAND',
  },
  {
    id: 'yashodeep',
    quote:
      'We needed a fast launch and a site that could grow. They nailed the UX, speed, and messaging on the first pass.',
    name: 'Yashodeep Hundiwale',
    role: 'AI Engineer',
    tag: 'PERSONAL BRAND',
  },
  {
    id: 'sahil',
    quote:
      'The LMS they built for us is intuitive and easy to manage. Our students love the clean design and smooth experience.',
    name: 'Sahil Kumar',
    role: 'Student @ Propeers',
    tag: 'LMS PLATFORM',
  },
  {
    id: 'easytech',
    quote:
      "WebWale's team is amazing to work with. They took our vision and turned it into a stunning website that perfectly represents our brand.",
    name: 'Easytech Data Solutions',
    role: 'Technology Solutions',
    tag: 'TECH PARTNER',
  },
  {
    id: 'vinod',
    quote:
      'The portfolio site they built for me is stunning and got me noticed by top agencies. Highly recommend!',
    name: 'Vinod Chouhan',
    role: 'Founder, Great Graphics',
    tag: '#1 GOOGLE RANK',
  },
  {
    id: 'durgesh',
    quote:
      'Great App for daily expense tracking Ghar Kharcha is very simple and easy to use. The interface is very clean, simple and beginner-friendly.',
    name: 'Durgesh Mahajan',
    role: 'Founder, Ghar Kharcha',
    tag: 'ANDROID APP · 1.5K+',
  },
  {
    id: 'saee',
    quote:
      'It is so useful for this and upcoming generations because now a days we learn or read about another culture but Hindu culture is getting diminished nowdays Thank you so much sir it is very useful!!😃',
    name: 'Saee Amrale',
    role: 'User, Bhagavad Gita',
    tag: 'MOBILE APP · 1K+',
  },
  {
    id: 'ganesh',
    quote:
      "WebWale's team is amazing to work with. They took our vision and turned it into a stunning website that perfectly represents our brand.",
    name: 'Ganesh Bhise',
    role: 'Founder, Finwave Tech',
    tag: 'TECH WEBSITE',
  },
];

export const LEGAL_DOCS: Record<'terms' | 'privacy' | 'refund', LegalDoc> = {
  terms: {
    slug: 'terms',
    title: 'Terms & Conditions',
    description:
      'These terms outline how WebWale delivers projects, handles payments, and protects both client and studio. Please review before starting a project.',
    updated: 'May 7, 2026',
    appliesTo: 'WebWale services',
    sections: [
      {
        number: '01',
        title: 'Scope of work',
        bullets: [
          'Project scope is defined in the proposal or statement of work.',
          'Changes beyond scope require written approval and may affect cost.',
          'Timelines depend on feedback and asset delivery from the client.',
        ],
      },
      {
        number: '02',
        title: 'Payments',
        bullets: [
          'Work begins after the initial deposit is received.',
          'Package selection requires a token amount: INR 999 for Starter and INR 1,999 for Full Stack, applied toward the total amount.',
          'Milestone invoices are due within the timeline in the proposal.',
          'Late payments may pause the project until cleared.',
        ],
      },
      {
        number: '03',
        title: 'Client responsibilities',
        bullets: [
          'Provide content, brand assets, and access in a timely manner.',
          'Ensure you have rights to any supplied text, images, or media.',
          'Review and approve deliverables within agreed timelines.',
        ],
      },
      {
        number: '04',
        title: 'Revisions',
        bullets: [
          'Revision rounds are outlined in the proposal.',
          'Extra rounds or new directions may be billed separately.',
          'Feedback should be consolidated to keep timelines on track.',
        ],
      },
      {
        number: '05',
        title: 'Ownership and usage',
        bullets: [
          'Final files transfer to the client after full payment.',
          'WebWale may showcase completed work in our portfolio.',
          'Third-party licenses remain subject to their own terms.',
        ],
      },
      {
        number: '06',
        title: 'Limits and termination',
        bullets: [
          'We do not guarantee rankings, traffic, or sales outcomes.',
          'Either party may terminate with written notice.',
          'Work completed to date is billable per the refund policy.',
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy & Policy',
    description:
      'This policy explains what data we collect, how we use it, and the choices you have when working with WebWale.',
    updated: 'May 7, 2026',
    appliesTo: 'webwale.web.app',
    sections: [
      {
        number: '01',
        title: 'Information we collect',
        bullets: [
          'Contact details and project information you submit.',
          'Billing or payment details for invoicing purposes.',
          'Usage data such as pages visited and device type.',
        ],
      },
      {
        number: '02',
        title: 'How we use data',
        bullets: [
          'Deliver services, manage projects, and provide support.',
          'Improve our website, offers, and communications.',
          'Comply with legal and accounting obligations.',
        ],
      },
      {
        number: '03',
        title: 'Cookies and analytics',
        bullets: [
          'We use cookies and analytics to understand usage trends.',
          'You can disable cookies in your browser settings.',
          'Some analytics tools are provided by trusted partners.',
        ],
      },
      {
        number: '04',
        title: 'Sharing and disclosure',
        bullets: [
          'We do not sell your personal data.',
          'Data is shared only with vendors needed to deliver services.',
          'We may disclose data if required by law.',
        ],
      },
      {
        number: '05',
        title: 'Security and retention',
        bullets: [
          'We use reasonable safeguards to protect information.',
          'Data is retained only as long as necessary for services.',
          'You can request deletion once the project is complete.',
        ],
      },
      {
        number: '06',
        title: 'Your rights',
        bullets: [
          'Request access, corrections, or deletion of your data.',
          'Opt out of non-essential communications at any time.',
          'Contact us for help with privacy requests.',
        ],
      },
    ],
  },
  refund: {
    slug: 'refund',
    title: 'Refund Policy',
    description:
      'Our refund policy is designed to be fair and transparent for project-based services. Review the guidelines below before placing an order.',
    updated: 'May 7, 2026',
    appliesTo: 'WebWale projects',
    sections: [
      {
        number: '01',
        title: 'Eligibility window',
        bullets: [
          'Refunds may be requested before work begins or within 48 hours of kickoff.',
          'Once production starts, refunds are evaluated by milestone.',
          'Completed work is billable and non-refundable except as stated under client cancellations.',
        ],
      },
      {
        number: '02',
        title: 'Deposits and milestones',
        bullets: [
          'Deposits reserve project time and are non-refundable.',
          'The token amount is not refundable at any cost.',
          'Milestone payments cover work completed up to that stage.',
          'Any eligible refund excludes third-party fees.',
        ],
      },
      {
        number: '03',
        title: 'Client cancellations',
        bullets: [
          'Notify us in writing to cancel a project.',
          'We will invoice for completed work before cancellation.',
          'If the project is canceled after it is done or ready, we keep 50% of the total amount plus the token amount, and refund the remaining balance.',
          'Unused project time may be credited to a future booking.',
        ],
      },
      {
        number: '04',
        title: 'Refund process',
        bullets: [
          'Email us with your project name and refund request.',
          'We will confirm eligibility within 5 business days.',
          'Approved refunds are issued to the original payment method.',
        ],
      },
      {
        number: '05',
        title: 'Chargebacks',
        bullets: [
          'Please contact us before filing a chargeback.',
          'Chargebacks pause work and may delay future support.',
          'We provide documentation for completed milestones.',
        ],
      },
      {
        number: '06',
        title: 'Contact',
        bullets: [
          'Email: webwalesolutions@gmail.com',
          'WhatsApp: +91 86050 60204',
        ],
      },
    ],
  },
};
