// Everything on the About page.

// Each entry is one paragraph.
export const intro = [
  "Hello! I'm Elyse Undan, a software developer and designer who loves creating digital experiences that feel intuitive, thoughtful, and authentic. I'm currently studying Computer Science at the University of Virginia, where I've been able to combine my technical background with my love for digital design, art, and the humanities.",
  "I'm especially drawn to projects that sit at the intersection of creativity and problem-solving. Whether I'm designing interfaces, exploring interaction patterns, or building out full-stack features, I'm always thinking about how people experience technology and how design choices shape the way we connect with it. I love digging into research, simplifying complex systems, and turning ideas into clean, intentional experiences.",
  "Outside of work, you'll usually find me experimenting with new visual styles, sketching, or diving into topics that explore human behavior and storytelling. I'm passionate about design that respects people, embraces curiosity, and makes everyday moments a little more meaningful. If you're working on something exciting, or just want to talk design, art, or tech, feel free to reach out!",
];

export const education = {
  school: 'University of Virginia, Charlottesville, VA',
  degree: 'B.A. in Computer Science',
  dates: 'August 2023 - May 2027',
  minor: 'Minor in Studio Art',
  coursework: [
    'Software Engineering',
    'Software Development Essentials',
    'HCI in Software Development',
    'Computer Systems and Organization I',
    'Data Structures and Algorithms I & II',
    'Discrete Math I & II',
    'Introduction to Digital Art I & II',
  ],
};

// Jobs, in the order they appear on the timeline (put the newest first).
// They alternate left and right by themselves.
export const jobs = [
  {
    title: 'UI/UX Design and iOS & Android App Development Intern',
    place: 'Uplifty AI, Remote',
    dates: 'August 2025 - Present',
    description: 'Optimized communication between 3 different teams through acting as a liaison and implementing front-end wireframe designs to code in React Native. Utilized Flask for backend development and voiced over app demo functionality to stakeholders.',
  },
  {
    title: 'Software Engineering Teaching Assistant',
    place: 'University of Virginia',
    dates: 'August 2025 - Present',
    description: 'Managed 2 teams of students as project supervisor, engaged in office hours 3 sessions per week, and reinforced proficiency in software design concepts by evaluating 11+ student exams.',
  },
  {
    title: 'Research Assistant - Valuing the Social in Computing',
    place: 'University of Virginia',
    dates: 'July 2024 - January 2025',
    description: 'Analyzed 30+ papers of qualitative data on intersections of race, gender, and social values in computing using coding and ethnographic research methods. Marketed lab research through daily website updates.',
  },
  {
    title: 'Public Relations Chair',
    place: 'Peer Advising Family Network, UVA',
    dates: 'March 2024 - Present',
    description: 'Created 50+ digitally drawn graphics, videos, and merchandise. Provided peer-mentoring resources to 250+ Asian Pacific Islander and South Asian American students.',
  },
];

// Each group is one scrolling row. Rows alternate direction by themselves.
export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'React Native', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Bootstrap'],
  },
  {
    title: 'Backend',
    skills: ['Python', 'Flask', 'Django', 'Java', 'C', 'SQL'],
  },
  {
    title: 'Tools & Databases',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Firebase', 'PostgreSQL', 'SQLite'],
  },
  {
    title: 'Design Software',
    skills: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Procreate', 'Canva'],
  },
];
