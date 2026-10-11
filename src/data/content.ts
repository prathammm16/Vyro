export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  description: string;
  examples: string;
  deliverablesTag: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ConceptProject {
  id: string;
  title: string;
  clientType: string;
  category: 'food' | 'real-estate' | 'fitness' | 'gaming' | 'fashion' | 'other';
  categoryLabel: string;
  formatType: string;
  image: string;
  description: string;
  creativeDirection: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export const AGENCY_INFO = {
  name: 'VYRO',
  descriptor: 'FOR BRANDS',
  tagline: 'We help ambitious businesses build their digital presence through strategic social media, compelling creative content, and purposeful brand storytelling.',
  instagramHandle: '@vyroforbrands',
  instagramUrl: 'https://www.instagram.com/vyroforbrands/',
  email: 'vyroforbrands@gmail.com',
  emailUrl: 'mailto:vyroforbrands@gmail.com',
  whatsappNumber: '+918802751784',
  whatsappStatus: 'provisional',
  corePositioning: 'One creative agency. Multiple industries. Tailored brand strategies.',
  closingLine: 'MAKE YOUR PRESENCE COUNT.',
};

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'food-hospitality',
    number: '01',
    title: 'FOOD & HOSPITALITY',
    description: 'Cafés, restaurants, bakeries, dessert brands, and food businesses.',
    examples: 'Specialty coffee bars, artisanal bakeries, fine dining, quick-service hospitality',
    deliverablesTag: 'Sensory Reels & Product Cravings',
  },
  {
    id: 'real-estate',
    number: '02',
    title: 'REAL ESTATE',
    description: 'Property consultants, real estate agencies, builders, and developers.',
    examples: 'Luxury developments, architectural residences, commercial properties, boutique brokerages',
    deliverablesTag: 'Architectural Tours & Lead Creatives',
  },
  {
    id: 'fitness-wellness',
    number: '03',
    title: 'FITNESS & WELLNESS',
    description: 'Gyms, fitness studios, sports clubs, and wellness businesses.',
    examples: 'Strength facilities, Pilates & yoga studios, recovery centres, athletic performance clubs',
    deliverablesTag: 'High-Energy Socials & Member Stories',
  },
  {
    id: 'gaming-entertainment',
    number: '04',
    title: 'GAMING & ENTERTAINMENT',
    description: 'Gaming centres, esports arenas, gaming lounges, and entertainment venues.',
    examples: 'Esports tournament hubs, simulation cafes, PC lounges, recreational venues',
    deliverablesTag: 'Community Hype & Event Drops',
  },
  {
    id: 'fashion-lifestyle',
    number: '05',
    title: 'FASHION & LIFESTYLE',
    description: 'Clothing brands, boutiques, accessories, and lifestyle businesses.',
    examples: 'Contemporary streetwear, minimalist labels, accessories, curated concept stores',
    deliverablesTag: 'Editorial Lookbooks & Capsule Launches',
  },
  {
    id: 'retail-local',
    number: '06',
    title: 'RETAIL & LOCAL BUSINESSES',
    description: 'Retail stores, showrooms, specialty shops, and neighbourhood businesses.',
    examples: 'Flagship showrooms, specialty retailers, artisanal lifestyle goods, local storefronts',
    deliverablesTag: 'Foot-Traffic Drivers & Showcase Carousels',
  },
  {
    id: 'beauty-care',
    number: '07',
    title: 'BEAUTY & PERSONAL CARE',
    description: 'Salons, spas, skincare brands, and beauty professionals.',
    examples: 'Modern hair studios, med-spas, clean skincare brands, aesthetic clinics',
    deliverablesTag: 'Aesthetic Transformations & Ritual Feeds',
  },
  {
    id: 'education-services',
    number: '08',
    title: 'EDUCATION & PROFESSIONAL SERVICES',
    description: 'Coaching institutes, training centres, consultants, and service providers.',
    examples: 'Executive coaching, specialized academies, design academies, advisory firms',
    deliverablesTag: 'Authority Content & Thought Leadership',
  },
  {
    id: 'startups-emerging',
    number: '09',
    title: 'STARTUPS & EMERGING BRANDS',
    description: 'New businesses and growing brands looking to establish their digital presence.',
    examples: 'Direct-to-consumer innovations, tech-enabled services, modern consumer brands',
    deliverablesTag: 'Launch Playbooks & Brand Foundations',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'smm',
    number: '01',
    title: 'SOCIAL MEDIA MANAGEMENT',
    summary: 'Content calendars, platform management, publishing, and consistent brand communication.',
    deliverables: [
      'Strategic monthly content calendar aligned with business cycles',
      'Platform management & structured publishing cadence',
      'Engaging caption copywriting and tailored hashtag strategies',
      'Community response workflows and audience engagement',
    ],
    idealFor: 'Businesses wanting a dependable, high-calibre social rhythm without burning internal founder or team hours.',
  },
  {
    id: 'creative-content',
    number: '02',
    title: 'CREATIVE CONTENT & DESIGN',
    summary: 'Social media posts, carousels, campaign creatives, promotional graphics, and visual storytelling.',
    deliverables: [
      'High-impact educational & narrative carousel slides',
      'Custom campaign assets, seasonal drops & promo creatives',
      'Story templates & cohesive brand graphic systems',
      'High-contrast visual design engineered for feed stopping power',
    ],
    idealFor: 'Brands with premium offerings whose feeds need to reflect the genuine standard of their business.',
  },
  {
    id: 'reels-video',
    number: '03',
    title: 'REELS & SHORT-FORM VIDEO',
    summary: 'Engaging videos tailored to the brand, audience, platform, and marketing objective.',
    deliverables: [
      'Platform-optimized vertical video editing (Instagram, TikTok, YouTube Shorts)',
      'Hook-first pacing, sound synchronization & on-screen typography',
      'Behind-the-scenes founder workflows, product reveals & environment tours',
      'Audio curation matched to your specific industry tone',
    ],
    idealFor: 'Businesses looking to reach new local or global discovery feeds and turn passive viewers into active customers.',
  },
  {
    id: 'content-strategy',
    number: '04',
    title: 'CONTENT STRATEGY',
    summary: 'Content pillars, audience research, creative direction, and campaign planning.',
    deliverables: [
      'Competitive landscape & audience appetite mapping',
      'Strategic core content pillars designed around business goals',
      'Creative direction moodboards & visual style guides',
      'Campaign milestones and quarterly content roadmaps',
    ],
    idealFor: 'Companies ready to stop sporadic posting and implement a calculated, goal-oriented creative system.',
  },
  {
    id: 'branding-identity',
    number: '05',
    title: 'BRANDING & VISUAL IDENTITY',
    summary: 'Brand assets, visual consistency, creative direction, and supporting brand communication.',
    deliverables: [
      'Digital brand design guidelines and color systems',
      'Typography hierarchy and social layout frameworks',
      'Iconography, badge motifs, and distinctive brand assets',
      'Multi-channel visual consistency audits',
    ],
    idealFor: 'New ventures launching from scratch, or established companies undergoing a modern digital repositioning.',
  },
  {
    id: 'digital-campaigns',
    number: '06',
    title: 'DIGITAL CAMPAIGNS & GROWTH SUPPORT',
    summary: 'Campaign creatives, promotional concepts, content testing, and performance-informed recommendations.',
    deliverables: [
      'Seasonal promotional creative packs and launch concepts',
      'Creative A/B testing on hooks, formats, and design styles',
      'Monthly performance review & qualitative audience reaction analysis',
      'Practical recommendations on what content themes to double down on',
    ],
    idealFor: 'Established businesses looking to support launches, grand openings, or specific promotional milestones.',
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'aethelgard-properties',
    title: 'Vanguard Living',
    clientType: 'Luxury Real Estate & Development',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Property',
    formatType: 'Architectural Showcase & Lead Creative',
    image: '/src/assets/images/concept_real_estate_1791628876819.jpg',
    description: 'An architectural content campaign showcasing a modernist sea-facing villa development with clean lines, twilight lighting, and interior living aesthetics.',
    creativeDirection: 'Editorial architectural photography, warm interior lighting contrast, and minimalist typography emphasizing permanence and craftsmanship.',
    deliverables: ['Property Walkthrough Reel Blueprint', 'Editorial Carousel Layouts', 'VIP Private Viewing Stories'],
  },
  {
    id: 'iron-sanctuary',
    title: 'Kinetic Lab',
    clientType: 'Boutique Strength & Conditioning Gym',
    category: 'fitness',
    categoryLabel: 'Fitness & Wellness',
    formatType: 'High-Energy Socials & Member Culture',
    image: '/src/assets/images/concept_fitness_studio_1791628906627.jpg',
    description: 'A disciplined, high-contrast visual system for an urban boutique fitness studio focused on functional movement, recovery, and member dedication.',
    creativeDirection: 'Industrial matte black aesthetic, dramatic directional beams, athlete focus in negative space, and typographic mantras.',
    deliverables: ['Weekly Workout Technique Reel Cuts', 'Member Milestone Visual Templates', 'Seasonal Training Block Reveal'],
  },
  {
    id: 'nexus-esports',
    title: 'Apex Rift Arena',
    clientType: 'Esports Arena & Gaming Lounge',
    category: 'gaming',
    categoryLabel: 'Gaming & Entertainment',
    formatType: 'Event Hype & Community Socials',
    image: '/src/assets/images/concept_gaming_arena_1791628922865.jpg',
    description: 'An immersive digital presence for a state-of-the-art gaming centre hosting weekend tournaments and casual community sessions.',
    creativeDirection: 'Electric lime and dark ambient reflections, high-tempo battle station visuals, tournament bracket graphics, and community hype.',
    deliverables: ['Weekend Tournament Countdown Motion', 'Station Setup Carousel', 'Streamer Spotlight Framework'],
  },
  {
    id: 'atelier-noir',
    title: 'Maison Forme',
    clientType: 'Contemporary Fashion & Lifestyle',
    category: 'fashion',
    categoryLabel: 'Fashion & Lifestyle',
    formatType: 'Editorial Lookbook & Capsule Launch',
    image: '/src/assets/images/concept_fashion_studio_1791629048736.jpg',
    description: 'A minimalist capsule launch for an independent fashion studio celebrating structured tailoring, neutral palettes, and architectural silhouettes.',
    creativeDirection: 'Monochrome architectural framing, crisp geometric shadows, and understated editorial typography for discerning lifestyle customers.',
    deliverables: ['10-Slide Collection Drop Carousel', 'Lookbook Video Story Series', 'Product Release Countdown Posts'],
  },
  {
    id: 'laura-patisserie',
    title: 'L’Aura Pâtisserie',
    clientType: 'Artisanal Bakery & Pâtisserie',
    category: 'food',
    categoryLabel: 'Food & Hospitality',
    formatType: 'Sensory Cravings & Brand Story',
    image: '/src/assets/images/concept_laura_patisserie_1791627846917.jpg',
    description: 'A delicate French pastry visual identity highlighting seasonal entremets, layered textures, and culinary elegance.',
    creativeDirection: 'Dark textured ceramics, warm ivory hues, and macro product shots that evoke immediate appetite and weekend visits.',
    deliverables: ['Product Storytelling Carousel', 'Seasonal Menu Reveal Creative', 'Pastry Chef Behind-the-Scenes Cut'],
  },
  {
    id: 'kohi-roasters',
    title: 'Kōhī Roasters',
    clientType: 'Specialty Coffee Bar & Roastery',
    category: 'food',
    categoryLabel: 'Food & Hospitality',
    formatType: 'Short-Form Extraction & Origin Series',
    image: '/src/assets/images/concept_kohi_roasters_1791627856987.jpg',
    description: 'Sensory short-form video concept capturing single-origin bean extraction, latte art, and coffee bar atmosphere.',
    creativeDirection: 'Rich crema macro footage, warm ambient café lighting, and sound-synced cuts celebrating coffee culture.',
    deliverables: ['3-Part Extraction Reel Blueprint', 'Origin Bean Profile Graphic', 'Barista Craft Story Series'],
  },
  {
    id: 'synapse-academy',
    title: 'Synapse Academy',
    clientType: 'Education & Executive Coaching',
    category: 'other',
    categoryLabel: 'Education & Professional Services',
    formatType: 'Authority Carousels & Leadership Series',
    image: '/src/assets/images/concept_real_estate_1791628876819.jpg',
    description: 'An executive knowledge series translating complex strategic frameworks into clean, authoritative carousel decks and founder video clips.',
    creativeDirection: 'Editorial layout with generous whitespace, structured data diagrams, and sharp typographic discipline establishing high intellectual authority.',
    deliverables: ['Weekly Framework Carousel Template', 'Keynote Video Snippet Motion', 'Quarterly Intake Announcement Posts'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, its audience, industry, and goals.',
    details: 'We dive into what makes your business tick—your products or services, target demographics, competitors, and market dynamics to build a real foundation.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Develop a content direction suited to the brand and its market.',
    details: 'We adapt our creative framework to your specific industry: defining visual aesthetic rules, content pillars, publishing frequency, and key conversion hooks.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Produce visual content and social media assets aligned with the strategy.',
    details: 'From short-form video editing and graphic carousels to sharp copy and brand assets, every deliverable is crafted with meticulous intent.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Review performance, learn from audience responses, and improve the approach.',
    details: 'We analyze what content formats and topics actually resonate with your audience, continually tuning the creative direction for sustained recognition.',
  },
];

export const WHY_POINTS = [
  {
    title: 'Industry-aware creative thinking.',
    body: 'A gym needs a different energy than a real estate firm or a boutique bakery. We adapt the tone, visuals, and messaging to match how your specific audience thinks and buys.',
  },
  {
    title: 'Strategy aligned with business goals.',
    body: 'Content for the sake of posting does nothing for your bottom line. Every visual asset and caption is tied to awareness, trust, or customer action.',
  },
  {
    title: 'Consistent visual communication.',
    body: 'No sporadic posting or disjointed aesthetics. We maintain a cohesive visual identity across platforms that builds long-term brand equity.',
  },
  {
    title: 'Flexible content solutions.',
    body: 'Whether you need full-service social management or high-impact creative campaigns for product launches, our scope adapts to your operational needs.',
  },
  {
    title: 'Clear, professional collaboration.',
    body: 'Transparent roadmaps, responsive communication, and zero fabricated vanity promises. We operate as an intentional creative partner.',
  },
];
