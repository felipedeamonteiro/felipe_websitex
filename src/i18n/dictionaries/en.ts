import type { Dictionary } from './pt-BR';

const en = {
  meta: {
    glassTitle: 'Felipe Monteiro | Full-Stack Engineer',
    glassDescription:
      'Portfolio of Felipe de Alcântara Monteiro, a full-stack engineer specializing in React, Node and React Native.',
    cyberTitle: 'Felipe Monteiro | 3D Portfolio',
    parallaxTitle: 'Felipe Monteiro | Neon City',
  },
  nav: {
    primary: 'Main navigation',
    home: 'Home',
    about: 'About',
    services: 'Services',
    experience: 'Experience',
    projects: 'Projects',
    tools: 'Tools',
    process: 'Process',
    contact: 'Contact',
    connect: "Let's talk",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mobileMenu: 'Navigation menu',
    language: 'Language',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    social: 'Social media',
    backToTop: 'Back to top',
    backHome: 'Back to portfolio',
  },
  hero: {
    kicker: 'Full-Stack Engineer',
    taglineStart: 'I build web and mobile experiences at the intersection of',
    taglineCode: 'code',
    taglineJoin: '+',
    taglineDesign: 'design',
    taglineEnd: '.',
    stack: 'React · Node · React Native',
    viewProjects: 'View projects',
    aboutMe: 'About me',
    statusLabel: 'Status',
    statusValue: 'Online',
    skillsPanel: 'Skills',
    scroll: 'Scroll',
    photoAlt: 'Photo of Felipe Monteiro',
  },
  stats: {
    devYears: 'Years as a dev',
    companies: 'Companies',
    projects: 'Projects',
    technologies: 'Technologies',
  },
  about: {
    label: 'About me',
    titleStart: 'I turn ideas into',
    titleHighlight: 'digital solutions.',
    paragraphs: [
      "I'm a full-stack engineer with a degree in Mechanical Engineering from Unicamp and a long road through industry, education and software.",
      "I'm passionate about technology and about building. But building what? Smart solutions to all kinds of problems.",
    ],
    cta: "Want to know more? Let's grab a coffee",
    terminalTitle: 'whoami.ts',
    educationTitle: 'Education',
    educationSubtitle: "A solid foundation at one of Brazil's top universities",
    degrees: [
      {
        course: "Bachelor's in Mechanical Engineering",
        detail: 'UNICAMP',
        status: 'Completed in 2014',
      },
      {
        course: "Master's in Computer Science",
        detail: 'Artificial Intelligence and Robotics · UNICAMP',
        status: 'Discontinued in 2019',
      },
      {
        course: "Bachelor's in Electrical Engineering",
        detail: 'Software development and AI · UNICAMP',
        status: 'In progress since 2021',
      },
    ],
    unicampAlt: 'Unicamp logo',
  },
  services: {
    label: 'Services',
    title: 'What I do',
    items: [
      {
        title: 'Web front-end',
        description:
          'Fast, accessible and responsive interfaces with React and Next.js.',
      },
      {
        title: 'Mobile apps',
        description:
          'Cross-platform apps with React Native from a single codebase.',
      },
      {
        title: 'Back-end & APIs',
        description:
          'APIs and integrations with Node.js and Python, from database to deploy.',
      },
      {
        title: 'E-commerce',
        description:
          'Building and maintaining international e-commerce platforms.',
      },
    ],
  },
  experience: {
    label: 'Experience',
    title: 'Career path',
    subtitle: 'Career milestones, from engineering to software',
    items: [
      {
        period: '2009 – 2010',
        description:
          'Member of the brakes division, where we designed the entire brake system of the F-2009 car. We finished in 5th place.',
      },
      {
        period: '2011 – 2013',
        description:
          'Undergraduate research in mechanical vibrations with a CNPq scholarship. I studied vibration phenomena in planetary gears of automatic transmissions.',
      },
      {
        period: '2nd half of 2013',
        description: 'Worked as a teacher at an evening technical school.',
      },
      {
        period: 'Jun – Dec 2014',
        description:
          'Internship in LMS software, now Simcenter, used for simulation and testing in engineering projects.',
      },
      {
        period: 'Jan 2015 – Mar 2016',
        description:
          'Technical pre- and post-sales for Preactor, a software for production scheduling and planning in industry.',
      },
      {
        period: 'Mar – Jun 2017',
        description:
          'Customer relationship analyst in the Bills and Chargeback departments.',
      },
      {
        period: 'Jun 2016 – Oct 2019',
        description:
          'Founder of this education startup, offering private tutoring in math, science and programming.',
      },
      {
        period: 'Jan – Sep 2020',
        description:
          "Front-end developer across the company's projects: design system, HubSpot integration, bug fixing, code maintenance and building a back office.",
      },
      {
        period: 'Feb 2021 – Nov 2023',
        description:
          'React front-end developer on international projects, with clients and teammates around the world, focused on building and maintaining e-commerce platforms.',
      },
      {
        period: 'Jun 2024 – Jan 2025',
        description:
          "Full-stack engineer with React, React Native and Node.js. We built an app for SDAMed that connects over Bluetooth to its veterinary-care hardware. We also worked on a Visa project with São Paulo City Hall at Itaú's CUBO hub to implement a new payment system for public transportation.",
      },
      {
        period: 'Jan 2025 – Sep 2026',
        description:
          'Full-stack engineer on several international projects: 8 months at eBay, 3 months on the Momeaze app for Ninja Concepts and then 4 months at ZeroHash, a cryptocurrency company.',
      },
      {
        period: 'Since Aug 2021',
        description:
          "What began as a personal project is now a startup with a launched MVP. DojoFind is a platform for the martial arts ecosystem, with a gym finder, social network, marketplace, events board and 4 different user types. I am the company's CEO and CTO. It includes a web platform, its own app, a back office for staff and a full DevOps infrastructure I built with the help of AI.",
      },
    ],
    academic: 'Academic',
    current: 'Current',
  },
  projects: {
    label: 'Projects',
    title: 'Featured projects',
    subtitle:
      'Complete products, from database to interface, on web and mobile',
    items: [
      {
        title: 'DojoFind Web + API',
        role: 'CEO/CTO · Full-Stack',
        description:
          'A live platform connecting martial arts practitioners, gyms, health professionals and stores.',
        alt: 'DojoFind home page',
        details:
          'Social network, gym search on a map, events with paid registration, a marketplace with protected payments and gym management in one product. Next.js front end and a Fastify API on PostgreSQL, real-time messaging over WebSocket, 4 languages and more than a thousand automated test files.',
      },
      {
        title: 'DojoFind App',
        role: 'CEO/CTO · Mobile',
        description:
          'DojoFind in your pocket: an iOS and Android app on the same API as the web version.',
        alt: 'Three DojoFind app screens: marketplace, gym map and dashboard',
        details:
          'React Native and Expo app with a gym map, social feed, marketplace, events, QR code check-in and push notifications. It shares its API with the web, speaks 4 languages and has hundreds of automated test files.',
      },
      {
        title: 'DojoFind Backoffice',
        role: 'CEO/CTO · Full-Stack',
        description:
          "The admin panel that runs DojoFind's operation: users, payments, events and support.",
        alt: 'DojoFind admin panel with demo data',
        details:
          'Brings metrics, subscriptions, coupons, refunds, payouts, disputes, reports and support tickets into one panel. It has access levels, an activity log and sessions with secure token rotation. Built with Next.js, TanStack Query and Recharts. The image uses fictional data.',
      },
      {
        title: 'Miosótis ABC',
        role: 'Full-Stack',
        description:
          'Website and management platform for a Masonic lodge, with content editable without touching code.',
        alt: 'Home page of the Miosótis ABC demo site',
        details:
          'Public site with calendar, news, library and music collection, plus a custom CMS and a treasury with a double-entry ledger, bank reconciliation and reports in PDF, CSV and XLSX. Currently a demo version, with fictional data and hundreds of test files.',
      },
      {
        title: 'The Resident Zombie',
        role: 'Full-Stack',
        description:
          'Python API and cyberpunk dashboard for a survivor network to trade resources and track infections.',
        alt: 'The Resident Zombie dashboard with survivor metrics',
        details:
          'Open-source full-stack challenge. The Django REST API checks trades by points and runs them atomically: either everything happens or nothing changes. The Next.js front end adds filters and reports. It runs on Docker, ships with sample data and has 66 automated tests.',
      },
      {
        title: 'This portfolio',
        role: 'Front-end · Design',
        description:
          'The site you are looking at: real-time 3D, parallax and 4 languages, with open code.',
        alt: 'Home page of this portfolio',
        details:
          'Next.js with Three.js scenes that load only as they come near the screen, a neon city generated in SVG, light and dark themes and a contact form validated on client and server. It respects reduced-motion preferences and works from the keyboard.',
      },
    ],
    earlier: {
      title: 'Earlier work',
      subtitle: 'Hiring challenges that show the foundations of my work.',
      items: [
        {
          title: 'Venturus · Squad manager',
          role: 'Front-end',
          description:
            'Build a soccer team by dragging players onto the field, with 10 formations and search in a real football data API. The dashboard compares teams by average age.',
        },
        {
          title: 'Credere · Mars probe',
          role: 'Full-Stack',
          description:
            "API that drives a probe on a 5×5 grid: it reads the commands, blocks moves off the terrain and stores each pilot's position. With unit tests and continuous deployment through GitHub Actions.",
        },
        {
          title: 'Conta Simples · Banking API',
          role: 'Back-end',
          description:
            'Business account API with JWT login, balance, cards, and debit and credit transactions that respect balance and limit. Organised by domain, with dependency injection.',
        },
        {
          title: 'Caos Focado · Clinics',
          role: 'Front-end',
          description:
            'Clinic list with sorting and a sign-up form that fills in the address from the postal code, with input masks and validation.',
        },
      ],
    },
    open: 'Open project',
    code: 'View code',
    demo: 'View demo',
    private: 'Private',
    details: 'Details',
    back: 'Back',
    detailsOf: 'View details of',
  },
  tools: {
    label: 'Tools',
    title: 'Tools I use',
  },
  workstation: {
    label: 'Workstation',
    title: 'Where ideas become code',
    text: 'A setup built for shipping web and mobile products end to end, from the design system to the deploy. These are the tools I use every day.',
    stageLabel: '3D model of a gaming desktop PC on a neon grid',
  },
  process: {
    label: 'Process',
    title: 'How I work',
    steps: [
      {
        title: 'Discovery',
        description: 'Understand the goals, the audience and the real problem.',
      },
      {
        title: 'Planning',
        description: 'Well-defined architecture, scope and priorities.',
      },
      {
        title: 'Design',
        description: 'Clear, accessible and consistent interfaces.',
      },
      {
        title: 'Development',
        description: 'Clean, typed and tested code.',
      },
      {
        title: 'Delivery',
        description: 'Deploy, monitoring and continuous improvement.',
      },
    ],
  },
  contact: {
    label: 'Contact',
    titleStart: "Let's build something",
    titleHighlight: 'extraordinary',
    subtitle: "Leave a message and let's have a chat.",
    locationLabel: 'Location',
    locationValue: 'Brazil',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    globeCaption: 'From Brazil to the world',
    formLabel: 'Contact form',
    fields: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
    },
    send: 'Send message',
    sending: 'Sending...',
    success: 'Message sent successfully!',
    error: 'Could not send your message. Please try again.',
    tooMany: 'Too many messages in a short time. Please try again later.',
    errors: {
      nameMin: 'Please enter your name.',
      nameMax: 'Name must be at most 100 characters.',
      emailInvalid: 'Please enter a valid email.',
      emailMax: 'Email must be at most 254 characters.',
      subjectMin: 'Please enter a subject.',
      subjectMax: 'Subject must be at most 120 characters.',
      messageMin: 'Message must be at least 10 characters.',
      messageMax: 'Message must be at most 5000 characters.',
    },
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Designed and built with Next.js and Tailwind CSS',
    modelCredits: '3D models (CC BY 4.0):',
  },
  original: {
    title: 'Felipe Monteiro | Portfolio',
    home: 'HOME',
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      about: 'About me',
      contact: 'Contact',
    },
    heroRole: 'FULL-STACK ENGINEER',
    heroStack: 'REACT, NODE & REACT NATIVE',
    experienceTitle: 'Professional Experience',
    experienceSubtitle: 'Milestones of my career',
    projectsTitle: 'Projects',
    projectsSubtitle:
      'Complete products, from database to interface, on web and mobile',
    aboutTitle: 'About me',
    photoAlt: 'Photo of Felipe',
    whoAmI: 'Who am I?',
    aboutLines: [
      'I am a full-stack engineer.',
      'I am passionate about technology and about building!',
    ],
    aboutQuestion: 'But building what?',
    aboutAnswer: 'Smart solutions for all kinds of problems.',
    aboutCta: "Want to know more? Get in touch and let's grab a coffee.",
    skillsLabel: 'Skill levels',
    educationTitle: 'EDUCATION',
    educationSubtitle:
      "Solid academic background at one of Brazil's most renowned universities",
    contactTitle: 'Contact',
    contactSubtitle: "Leave me a message and let's chat",
    send: 'Send',
  },
  cyber: {
    kicker: "Hi, I'm",
    role: 'Full-stack engineer building 3D, web and mobile interfaces.',
    introLabel: 'Introduction',
    introTitle: 'Overview',
    techLabel: 'Stack',
    techTitle: 'Technologies',
    loading: 'Loading',
    contactTitle: 'Get in touch',
    drag: 'Drag to rotate',
    noWebgl: "Your browser doesn't support WebGL, so the 3D scene was hidden.",
  },
  parallax: {
    kicker: 'Welcome to the neon city',
    title: 'Code that glows in the dark',
    subtitle: 'Scroll to cross the city.',
    scroll: 'Scroll',
    signA: '未来',
    signB: 'CODE',
    chapters: [
      {
        label: '01 · Origin',
        title: 'From engineering to software',
        text: 'Mechanical engineering at Unicamp, Fórmula SAE brakes, vibrations and industrial simulation. The analytical foundation that now turns into code.',
      },
      {
        label: '02 · Build',
        title: 'Front-end with purpose',
        text: 'React, Next.js and React Native to create fast, accessible products that are a pleasure to use.',
      },
      {
        label: '03 · Today',
        title: 'From code to product',
        text: 'CEO and CTO of DojoFind, a platform for the martial arts ecosystem, backed by international projects such as eBay and ZeroHash.',
      },
    ],
    ctaTitle: 'Enjoyed the ride?',
    ctaText: 'Check out the full portfolio or get in touch.',
    ctaGlass: 'View portfolio',
    ctaContact: 'Contact',
  },
} satisfies Dictionary;

export default en;
