import wvwImage from '../assets/images/wvw.png';
import taurgoImage from '../assets/images/taurgo.png';
import exmindPoster from '../assets/projects/exmind/poster.jpg';
import exmindCaseStudy from '../assets/projects/exmind/casestudy.png';
import exmindArchitecture from '../assets/projects/exmind/system-architecture.jpg';
import exmindComponents from '../assets/projects/exmind/components.jpg';
import exmindTypography from '../assets/projects/exmind/typography.jpg';
import bradfordAfterImage from '../assets/images/redesign_by_Sachin_RS.jpg';
import bradfordBeforeImage from '../assets/images/orignal.png';
import redesignImage from '../assets/images/redesignview.png';
import saralImage from '../assets/images/saral.png';
import waterWorldImage from '../assets/images/screencapture-localhost-3000-2024-12-08-03_31_59.png';
import fit4LifeImage from '../assets/images/fit4life.png';
import lotteryGameImage from '../assets/images/LotteryGameApp.png';


export interface Project {
  slug: string;
  title: string;
  category: string;
  tags: string;
  client: string;
  timeline: string;
  role: string;
  deliverables: string;
  heroImage: string | null;
  galleryImages: { src: string; caption?: string }[];
  challenge: string;
  solution: string;
  outcome?: string;
  technologies: string;
}

export const projects: Project[] = [
  {
    slug: 'exmind',
    title: 'ExMind',
    category: 'AI SaaS',
    tags: 'AI, SaaS, UI/UX',
    client: 'Taurgo, UK',
    timeline: 'Mar 2026 — Present',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Research, Design System, UI Design, Frontend Development',
    heroImage: exmindPoster,
    galleryImages: [
      { src: exmindCaseStudy, caption: 'Product Case Study' },
      { src: exmindArchitecture, caption: 'System Architecture' },
      { src: exmindComponents, caption: 'Component Library' },
      { src: exmindTypography, caption: 'Visual Identity & Typography' },
    ],
    technologies: 'Flutter (Dart), Next.js API Routes, Supabase PostgreSQL, Tesseract.js, Gemini AI, Python (Flask), Prisma ORM',
    challenge:
      'ExMind is an AI-powered expiry and renewal management system (BSc Undergraduate Project) that automates the tracking lifecycle for documents such as passports, licences, and insurance. Survey data showed 80% of participants experience difficulty tracking deadlines — existing solutions suffered from a "manual entry bottleneck" and lacked context-aware notifications. The challenge was designing a unified system with three key capabilities: AI-powered document ingestion, smart context-aware notifications, and collaborative role-based management.',
    solution:
      'I designed and developed a cross-platform mobile-first system using Flutter for the client, a Next.js serverless API with JWT-based middleware, and Supabase PostgreSQL for persistence. A two-stage OCR + LLM pipeline (Tesseract.js + Gemini) automates data entry from document scans. A Python/Flask ML microservice predicts the optimal renewal visit hour based on location triggers. Role-based workspaces (RBAC) allow teams to collaboratively manage shared documents.',
    outcome:
      '100% pass rate across 27 formal test cases covering Authentication, Document Upload & OCR, Reminder & Notification, Workspace & Collaboration, and Reminder Intelligence. User acceptance testing rated 4.2/5 overall satisfaction — users specifically praised the "human-in-the-loop" review screen for boosting confidence in OCR accuracy.',
  },
  {
    slug: 'apple-tree-tots',
    title: 'Apple Tree Tots',
    category: 'Web Application',
    tags: 'Web App, UX',
    client: 'Apple Tree Tots Preschool',
    timeline: '2025',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Research, Wireframing, UI Design, Frontend Development',
    heroImage: null,
    galleryImages: [],
    technologies: 'Figma, React, Tailwind CSS, Node.js, MySQL',
    challenge:
      'Apple Tree Tots needed a digital platform to handle preschool management and admissions end-to-end. Parents expected a smooth, reassuring experience when registering their children, while staff needed an efficient back-end to manage applications, waitlists, and enrolment — all in one place.',
    solution:
      'I designed a parent-facing portal with a warm, approachable visual language that builds trust from the first touchpoint. The admissions flow was broken into clear, guided steps with progress indicators to reduce drop-off. The staff dashboard provided sortable waitlists, application status tracking, and one-click approvals to minimise administrative overhead.',
    outcome:
      'The platform streamlined the admissions process for both parents and staff, reducing back-and-forth communication and cutting application processing time significantly.',
  },
  {
    slug: 'feldenkrais-institute',
    title: 'Feldenkrais Institute',
    category: 'Learning & Wellness',
    tags: 'Web, UI/UX',
    client: 'Feldenkrais Institute',
    timeline: '2025',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Audit, Redesign, UI Design, Frontend Development',
    heroImage: null,
    galleryImages: [],
    technologies: 'Figma, React, Next.js, Tailwind CSS, Supabase',
    challenge:
      'The Feldenkrais Institute needed a learning and wellness platform that could host courses, schedules, and practitioner information in a way that reflected the mindful, intentional nature of the Feldenkrais Method. The existing scheduling and timetable system was hard to navigate for both students and practitioners.',
    solution:
      'I redesigned the timetable and session management interface with colour-coded day cards and a clear index system, making it easy for practitioners and students to find sessions at a glance. The visual design uses calming typography, generous whitespace, and a structured layout that brings order to a complex schedule without feeling clinical.',
    outcome:
      'The redesign improved session discoverability and created a digital experience that genuinely reflects the brand\'s values of mindfulness, movement, and structured learning.',
  },
  {
    slug: 'ai-automation-platform',
    title: 'AI Automation Platform',
    category: 'Full-Stack Application',
    tags: 'AI, Full-Stack',
    client: 'Internal / Taurgo',
    timeline: '2025 — 2026',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Research, System Design, UI Design, Frontend & Backend Development',
    heroImage: null,
    galleryImages: [],
    technologies: 'Figma, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, Supabase, GitHub Actions',
    challenge:
      'A web and desktop workflow automation platform that integrates AI to handle repetitive business processes. The challenge was designing an interface where non-technical users could configure, trigger, and monitor automation workflows — including document OCR processing and user permission management — without writing any code.',
    solution:
      'I designed a workspace-and-collaboration model where users build automation pipelines visually. The intelligence and constraints panel allowed power users to fine-tune AI behaviour per document type. The OCR upload flow guided users step-by-step through document processing. Role-based access controls were surfaced clearly in the user management dashboard.',
    outcome:
      'The platform successfully bridged the gap between technical automation capability and non-technical accessibility, enabling teams to automate document-heavy workflows without developer involvement.',
  },
  {
    slug: 'taurgo',
    title: 'Taurgo',
    category: 'SaaS — PropTech',
    tags: 'PropTech, AI, UI/UX',
    client: 'Taurgo Technologies, UK',
    timeline: 'Aug 2024 — Feb 2025',
    role: 'UX/UI Designer',
    deliverables: 'UX Research, Design System, UI Design, Prototyping',
    heroImage: taurgoImage,
    galleryImages: [
      { src: taurgoImage, caption: 'Platform Overview' },
    ],
    technologies: 'Figma, React, Node.js, PostgreSQL, Docker, AWS',
    challenge:
      'Taurgo needed a sophisticated SaaS interface for AI-powered RICS survey and property inventory reporting. The platform had to handle complex data — room-by-room reports, AI-generated descriptions, and condition assessments — while remaining approachable and fast for property professionals who needed to complete reports in the field.',
    solution:
      'Working as UX/UI Designer, I led the design of responsive web components that streamlined multi-step workflows. I contributed to a design system that maintained visual consistency across the platform, and worked closely with developers to ensure feasibility. Particular focus was placed on reducing the number of steps required to generate a report and making the dashboard scannable at a glance.',
    outcome:
      'The improved UX reduced report generation time significantly. The design system became the foundation for all future Taurgo product interfaces, including ExMind.',
  },
  {
    slug: 'water-villa-world',
    title: 'Water Villa World',
    category: 'Travel & Hospitality',
    tags: 'Web, Booking, UI/UX',
    client: 'Water Villa Resorts',
    timeline: 'December 2024',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Research, Wireframes, UI Design, Frontend Development',
    heroImage: wvwImage,
    galleryImages: [
      { src: wvwImage, caption: 'Booking Platform' },
    ],
    technologies: 'React, Node.js, MongoDB, Stripe API',
    challenge:
      'Design a comprehensive luxury travel booking platform for water villa accommodations. The challenge was to communicate the premium, serene nature of the properties while keeping the booking flow intuitive and frictionless — particularly on mobile, where most travel research happens.',
    solution:
      'I created an immersive, visually rich interface with large photography, subtle parallax effects, and a clean navigation structure. The booking flow was simplified to three core steps — browse, select dates, and confirm — with clear pricing transparency and trust signals at every stage.',
    outcome:
      'The platform received excellent feedback for its ease of use and visual quality. Associate Technical Lead Padula Guruge noted: "The UI/UX design is clean, modern, and user-friendly, making it easy for travelers to navigate and book their stays."',
  },
  {
    slug: 'dr-perkins-redesign',
    title: 'Dr. Perkins Homepage Redesign',
    category: 'Website Redesign',
    tags: 'Website Redesign, Figma, React',
    client: 'Voxal, LLC (for Dr. Bradford Perkins – Transform Wellness)',
    timeline: 'July 2025',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'Research, Wireframing, UI Design, Prototype, Frontend',
    heroImage: bradfordAfterImage,
    galleryImages: [
      { src: bradfordBeforeImage, caption: 'Before — original site' },
      { src: bradfordAfterImage, caption: 'After — redesigned homepage' },
    ],
    technologies: 'Figma, Adobe XD, HTML, CSS, JavaScript, React',
    challenge:
      'Redesign the homepage of Dr. Bradford Perkins (Transform Wellness) to create a premium, minimal, and inviting digital experience that emphasises precision medicine, longevity, and holistic personalised care. The existing site felt clinical and generic — it needed to communicate like a luxury wellness brand while maintaining credibility and trust.',
    solution:
      'I developed a clean, editorial layout inspired by high-end wellness brands. The design uses generous whitespace, a refined typographic hierarchy, and a muted neutral palette to convey calm and trust. Key sections — hero, services, philosophy, and CTA — were restructured to guide visitors through a clear narrative that reduces cognitive load and increases conversion intent.',
    outcome:
      'The redesign replaced a clinical-looking medical site with a luxury wellness aesthetic that resonates with Dr. Perkins\' target audience. Visual consistency and a clear content hierarchy were achieved across all breakpoints.',
  },
  {
    slug: 'saral-edu',
    title: 'Saral.edu UI Design',
    category: 'Education',
    tags: 'Education, UI/UX, React',
    client: 'Saral Education Ltd.',
    timeline: 'October 2024',
    role: 'UI/UX Designer',
    deliverables: 'UX Research, Wireframing, UI Design, Interactive Prototype',
    heroImage: saralImage,
    galleryImages: [
      { src: saralImage, caption: 'Platform Interface' },
    ],
    technologies: 'React, Material-UI, Chart.js, REST API',
    challenge:
      'Design an educational platform that simplifies online learning for students from diverse backgrounds. The interface needed to feel welcoming and not intimidating — with easy navigation, clear progress tracking, and interactive learning modules that engage students across different age groups and technical comfort levels.',
    solution:
      'I designed a student-friendly interface with a warm colour scheme, large clear typography, and a dashboard that puts the student\'s progress and next steps front and centre. The information architecture was reorganised so that finding a course, resuming a lesson, or checking a grade took no more than two taps. WCAG 2.1 AA accessibility standards were followed throughout.',
    outcome:
      'The design improved discoverability of learning resources and reduced drop-off in the onboarding flow. The interactive prototype tested positively in usability sessions.',
  },
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    category: 'Non-profit',
    tags: 'Non-profit, Web, UI/UX',
    client: 'Community Care Foundation (Theravada Buddhist cultural platform, UK)',
    timeline: 'November 2024',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UX Audit, Redesign, Frontend Development, CMS Integration',
    heroImage: redesignImage,
    galleryImages: [
      { src: redesignImage, caption: 'Redesigned website' },
    ],
    technologies: 'React, CSS3, Firebase, Payment Gateway',
    challenge:
      'A UK-based non-profit working with Theravada Buddhist monks, academics, and scholars needed a complete website redesign. Their existing site was outdated and difficult to navigate, making it hard for visitors to find texts, articles, and donation options. The mission — to provide a communal repository for Theravada Buddhist texts and cultural articles — was not coming through clearly.',
    solution:
      'I conducted a full UX audit before redesigning the information architecture to surface content more logically. The visual design uses warm earth tones and clean serif typography to feel culturally respectful and accessible. The donation flow was streamlined to reduce friction for supporters, and a CMS integration allowed the team to update content without developer involvement.',
    outcome:
      'Senior Web Developer Hoshan Kalana Abeysiriwardana noted: "The new design is user-friendly and visually appealing, making our resources more accessible to the public and beneficial to the broader artistic development of Buddhist culture. Sachin\'s work has been invaluable in advancing our mission."',
  },
  {
    slug: 'water-world-kelaniya',
    title: 'Water World Kelaniya',
    category: 'Homepage Recreation',
    tags: 'Web, UI/UX, HTML/CSS',
    client: 'Water World Entertainment',
    timeline: 'September 2024',
    role: 'UI/UX Designer & Front-End Developer',
    deliverables: 'UI Design, Frontend Development',
    heroImage: waterWorldImage,
    galleryImages: [
      { src: waterWorldImage, caption: 'Homepage Recreation' },
    ],
    technologies: 'HTML5, CSS3, JavaScript, WordPress',
    challenge:
      'Recreate and enhance the homepage for Water World Kelaniya, a popular recreational water park. The original site lacked visual energy and failed to convey the fun, excitement, and variety of experiences the park offers. Ticket booking conversions were low and visitors were not spending enough time exploring the site.',
    solution:
      'I designed a vibrant, energetic homepage using dynamic layouts, bold colours, and interactive elements that match the spirit of the park. The visual hierarchy was restructured to surface promotions and ticket CTAs prominently. The result captures the water park atmosphere from the first scroll and guides visitors naturally toward booking.',
    outcome:
      'The redesigned homepage significantly increased visitor engagement and improved conversion rates for ticket bookings. The design successfully balanced visual excitement with clear information architecture.',
  },
  {
    slug: 'fit4life',
    title: 'Fit4Life Fitness Tracker',
    category: 'Web Application',
    tags: 'Web App, React, Full-Stack',
    client: 'Personal Project',
    timeline: 'August 2024',
    role: 'UI/UX Designer & Full-Stack Developer',
    deliverables: 'UX Research, UI Design, Full-Stack Development',
    heroImage: fit4LifeImage,
    galleryImages: [
      { src: fit4LifeImage, caption: 'Application Dashboard' },
    ],
    technologies: 'React, Express.js, PostgreSQL, Chart.js',
    challenge:
      'Build a comprehensive fitness tracking web application that helps users monitor health goals, track workouts, and maintain nutrition records. The challenge was designing an interface that motivates users to maintain consistent habits — fitness apps are notoriously prone to abandonment after the first week if the experience feels like a chore.',
    solution:
      'I designed the UI around positive reinforcement — celebrating streaks, visualising progress with clear Chart.js graphs, and reducing the friction of daily logging to under 30 seconds. The interface uses energetic but clean visuals with a dark/light mode. Social sharing capabilities were added to create accountability between users.',
    outcome:
      'The app successfully turned daily fitness tracking into an enjoyable habit. The interface design made goal-tracking approachable for users of all fitness levels.',
  },
  {
    slug: 'lottery-game-app',
    title: 'Lottery Game App Concept',
    category: 'Concept Design',
    tags: 'Concept Design, Figma, Illustration',
    client: 'Concept Design Study',
    timeline: 'January 2025',
    role: 'UI/UX Designer & Visual Designer',
    deliverables: 'UI Concept, Game Icons, Colour System, Style Guide',
    heroImage: lotteryGameImage,
    galleryImages: [
      { src: lotteryGameImage, caption: 'App Concept — Full UI' },
    ],
    technologies: 'Figma, Adobe Illustrator, Blender',
    challenge:
      'Given a wireframe and style requirements, design a lottery app concept tailored to the Indian and Southeast Asian market. Requirements included a UI colour scheme aligned with regional cultural aesthetics, a visual style inspired by traditional elements while remaining modern and user-friendly, and two detailed game icons in a realistic, textured 3D style.',
    solution:
      'I crafted a visual identity that blends kingdom-inspired aesthetics — rich jewel tones, ornate motifs, and golden accents — with a clean, legible UI layout. Fonts, iconography, and colour palettes were carefully selected to reflect the cultural theme. The 3D game icons were rendered in Blender with realistic material finishes. The overall concept balances visual richness with clear UX hierarchy so players can focus on gameplay.',
    outcome:
      'The concept demonstrated strong capability in designing for culturally specific markets while maintaining international UX standards. The icon designs showcased breadth across both 2D UI and 3D visual design disciplines.',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
