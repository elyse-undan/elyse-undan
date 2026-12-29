// The projects on the homepage, in the order they appear.
// Each entry also has the facts for the project's own page.
//
// Optional settings, only needed when a card differs from the usual look:
//   imageSize: 'large'                      (usual: a medium image)
//   imageHover: 'tilt-left' or 'tilt-right' (usual: the image grows slightly)
//   shadow: 'small'                         (usual: a wider shadow)
export const projects = [
  {
    slug: 'cora', // the last part of the web address
    title: 'CoRA Extension',
    summary: 'CoRA is a tool that provides AI summaries on each course and associated professor in the UVA SIS enrollment site. Difficulty ratings and referenced links are provided as well for transparency.',
    image: '/elyse-undan/images/CoRA.png',
    cardColor: '#FFC86D',

    // Used on the project's own page
    tagline: 'AI-powered course and professor insights for UVA students',
    headerColor: '#FFC86D',
    team: ['Elyse Undan', 'Olivia Sun', 'Kayla Kim', 'Nathan Dela-Paz'],
    duration: 'Nov 2025 (12 hour Hackathon)',
    role: 'Developed a browser extension that provides AI summaries on each course and associated professor in the UVA SIS enrollment site. Integrated difficulty ratings and referenced links for transparency.', // the "What I did" text
    skills: 'Browser Extension Development / AI Integration / Web Scraping / JavaScript / User Experience Design',
    links: [
      { type: 'github', label: 'View on GitHub', url: 'https://github.com/njdelapaz/cora-extension' },
    ],
    embed: { // a presentation or video shown below the overview
      heading: 'Project Presentation',
      menuLabel: 'Presentation', // its name in the slide-out menu
      title: 'CoRA Extension Presentation', // describes it for screen readers
      url: 'https://www.canva.com/design/DAG4ywAOLO8/lfHQYO0yrjUqM5p1Y593hQ/view?embed',
    },
  },
  {
    slug: 'shelflife',
    title: 'Shelflife',
    summary: 'An intelligent inventory management system designed to track product expiration dates and optimize stock rotation. Features include automated alerts, barcode scanning, and analytics dashboard.',
    image: '/elyse-undan/images/shelflife.png',
    cardColor: '#FF8A80',
    imageHover: 'tilt-left',

    // Used on the project's own page
    tagline: 'Intelligent inventory management for reducing food waste',
    headerColor: '#FF8A80',
    team: ['Elyse Undan', 'Mahati Vedula', 'Miky Asmare', 'Saraa Kumar', 'Nick Castrillo'],
    duration: 'August 2025-December 2025',
    role: 'Designed and developed an intelligent inventory management system with automated alerts, barcode scanning, and analytics dashboard for reducing food waste.', // the "What I did" text
    skills: 'Inventory Management / Barcode Scanning / Analytics Dashboard / Mobile App Development',
    links: [
      { type: 'figma', label: 'View Figma Design', url: 'https://www.figma.com/design/izCI4xl0zeMHA9yrhjwPRV/ShelfLife?node-id=515-1931&t=C7OYp3fGnD1pePOA-1' },
    ],
    embed: {
      heading: 'Project Demo',
      menuLabel: 'Project Demo',
      title: 'Shelflife Project Demo',
      url: 'https://www.youtube.com/embed/ItDeAu0VdJo',
      size: 'medium', // optional: slightly narrower than usual
      backgroundColor: '#FFE0DD', // optional: shows while the video loads
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', // optional: browser features the video may use
    },
  },
  {
    slug: 'clothing-library',
    title: 'Clothing Library',
    summary: 'A comprehensive clothing management system designed to help users organize, track, and optimize their wardrobe. Features include outfit planning and sustainable fashion tracking.',
    image: '/elyse-undan/images/clothing_library.png',
    cardColor: '#B3E5FC',
    imageSize: 'large',

    // Used on the project's own page
    tagline: 'Sustainable wardrobe management and outfit planning system',
    headerColor: '#81D4FA',
    team: ['Elyse Undan', 'Bhargav Garre Venkata', 'Emma Ylagan', 'Pranav Goteti', 'Vikranth Nara'],
    duration: 'September 2024-Present',
    role: 'Designed and developed a comprehensive clothing management system to help users organize, track, and optimize their wardrobe with sustainable fashion practices.', // the "What I did" text
    skills: 'Wardrobe Management / Outfit Planning / Sustainable Fashion Tracking / App Development',
    links: [ // buttons under the heading; type is 'github', 'website', or 'figma'
      { type: 'github', label: 'View GitHub Repo', url: 'https://github.com/elyse-undan/clothing-library' },
      { type: 'website', label: 'Visit Live Site', url: 'https://clothinglibrary-cc94fce6e5b5.herokuapp.com/' },
    ],
  },
  {
    slug: 'ar-gallery',
    title: 'AR Gallery App',
    summary: 'Designed a site-specific AR app as a playable art installation for the Le Yeux Du Monde gallery. Explored Unity and 3 SDKs to craft an AR user experience with 5 sculpted 3D models.',
    image: '/elyse-undan/images/ar_app.png',
    cardColor: '#C8E6C9',
    imageHover: 'tilt-right',
    shadow: 'small',

    // Used on the project's own page
    tagline: 'Site-specific AR art installation for Le Yeux Du Monde gallery',
    headerColor: '#81C784',
    team: ['Elyse Undan'],
    duration: 'Fall 2024',
    role: 'Designed a site-specific AR app as a playable art installation. Explored Unity and 3 SDKs to craft an AR user experience with 5 sculpted 3D models.', // the "What I did" text
    skills: 'Unity / AR Development / 3D Modeling / Mobile App Development',
  },
  {
    slug: 'hoos-housing',
    title: 'Hoos Housing Haven',
    summary: 'WICS 2025 Hackathon project. Drafted and designed front end website using Canva and Figma, built UI with React and collaborated in a team to connect React frontend to Flask backend.',
    image: '/elyse-undan/images/hoos_housing.png',
    cardColor: '#FFB74D',

    // Used on the project's own page
    tagline: 'WICS 2025 Hackathon housing solution platform',
    headerColor: '#FFB74D',
    team: ['Elyse Undan', 'Mousa Cheema', 'Chadhury Abrar Ibne Sajed'],
    duration: 'January 2025',
    role: 'Drafted and designed front end website using Canva and Figma, built UI with React and collaborated to connect React frontend to Flask backend.', // the "What I did" text
    skills: 'React / Flask / Canva / Figma / Full-stack Development / Team Collaboration',
  },
];
