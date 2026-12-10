export type SkillCategory = 'all' | 'core' | 'web-db';
export type ProjectCategory = 'all' | 'web' | 'systems' | 'frontend';

export interface ProfileInfo {
  name: string;
  shortName: string;
  degree: string;
  university: string;
  location: string;
  headline: string;
  summary: string;
  aboutParagraphs: string[];
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focus: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  architectureNote: string;
  techStack: string[];
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  galleryImages?: ProjectScreenshot[];
  repoStructure: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focusArea: string;
  issuedDate: string;
  credentialMeta: string;
  credentialId?: string;
  verifyUrl?: string;
  pdfUrl: string;
  previewImageUrl: string;
  description: string;
}

export interface TranscriptSubjectRow {
  name: string;
  marks: string;
  grade: string;
  credits: number;
}

export interface AcademicTranscriptItem {
  id: string;
  semesterLabel: string;
  examSession: string;
  sgpa: string;
  totalMarks: string;
  credits: number;
  result: string;
  highlights: string;
  pdfUrl: string;
  subjects: TranscriptSubjectRow[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  courseworkFocus: string[];
}

export const PROFILE: ProfileInfo = {
  name: 'Nitheesh Reddy',
  shortName: 'Nitheesh',
  degree: 'B.Tech Artificial Intelligence and Machine Learning',
  university: 'REVA University',
  location: 'Bengaluru, Karnataka',
  headline: 'Building structured software systems and web applications from first principles.',
  summary:
    'Undergraduate specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, with a practical foundation across Python, C, Data Structures & Algorithms, React.js, and MySQL.',
  aboutParagraphs: [
    'I am Nitheesh Reddy, an undergraduate pursuing a B.Tech in Artificial Intelligence and Machine Learning at REVA University in Bengaluru, Karnataka.',
    'My engineering focus sits at the intersection of core algorithmic problem-solving and modern web development. Working with Python, C Programming, and Data Structures & Algorithms gives me a disciplined foundation in memory, complexity, and structured logic, while HTML, CSS, JavaScript, React.js, and MySQL allow me to turn those ideas into responsive, data-backed user interfaces.',
  ],
  email: 'nitheesh.d07@gmail.com',
  phone: '8247078281',
  githubUrl: 'https://github.com/nitheeshd07-gif',
  linkedinUrl: 'https://lnkd.in/p/dR2_vsgE',
};

export const EDUCATION: EducationItem = {
  id: 'reva-btech-aiml',
  degree: 'B.Tech Artificial Intelligence and Machine Learning',
  institution: 'REVA University',
  location: 'Bengaluru, Karnataka',
  courseworkFocus: [
    'Python Programming',
    'C Programming',
    'Data Structures and Algorithms',
    'Database Management with MySQL',
    'Web Application Engineering',
  ],
};

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'core',
    categoryLabel: 'Core Language',
    focus: 'Algorithmic problem solving, scripting, and foundational AI/ML coursework.',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'core',
    categoryLabel: 'Systems Language',
    focus: 'Structured procedural programming, pointers, file handling, and CLI utilities.',
  },
  {
    id: 'dsa',
    name: 'Data Structures and Algorithms',
    category: 'core',
    categoryLabel: 'Computer Science',
    focus: 'Arrays, linked lists, stacks, queues, trees, sorting, and time/space analysis.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web-db',
    categoryLabel: 'Web Markup',
    focus: 'Semantic document architecture and accessible form structures.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web-db',
    categoryLabel: 'Styling & Layout',
    focus: 'Responsive grid systems, Flexbox layouts, and dark-mode visual precision.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web-db',
    categoryLabel: 'Web Scripting',
    focus: 'DOM orchestration, asynchronous state updates, and client-side validation.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'web-db',
    categoryLabel: 'UI Framework',
    focus: 'Reusable component architecture, state hooks, and interactive single-page views.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'web-db',
    categoryLabel: 'Relational Database',
    focus: 'Normalized table schemas, relational joins, and structured CRUD queries.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    category: 'web',
    categoryLabel: 'Web Application',
    summary:
      'Match-day ticket reservation web interface enabling fans to browse stadium fixtures, inspect stand tiers, select seats, and review booking summaries cleanly.',
    architectureNote:
      'Built with structured front-end state management and relational booking schema design for matches, stands, and seat allocations.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'MySQL'],
    highlights: [
      'Fixture browser with venue and match timing details',
      'Interactive stand and seat selection with live fare calculation',
      'Validated booking summary and confirmation workflow',
    ],
    imageUrl: '/src/assets/images/chepauk_stadium_night_1796884302706.jpg',
    imageAlt: 'Floodlit M. A. Chidambaram Chepauk Stadium night match view representing the IPL Ticket Booking Website',
    repoStructure: [
      'src/components/MatchSchedule.tsx',
      'src/components/SeatMatrix.tsx',
      'src/components/BookingSummary.tsx',
      'database/ipl_booking_schema.sql',
    ],
  },
  {
    id: 'school-bus-tracking',
    title: 'School Bus Tracking System',
    category: 'web',
    categoryLabel: 'Full-Stack System',
    summary:
      'Transit monitoring application designed to organize school bus routes, scheduled pickup stops, driver assignments, and live route status visibility for parents and coordinators.',
    architectureNote:
      'Combines a responsive web interface with structured MySQL tables linking buses, stops, and student transport schedules.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
    highlights: [
      'Route directory with ordered stop checkpoints and timing windows',
      'Bus and route assignment lookup by route number or stop',
      'Clear status indicators for scheduled, en-route, and arrived checkpoints',
    ],
    imageUrl: '/src/assets/images/aesthetic_school_bus_1796884302960.jpg',
    imageAlt: 'Aesthetic yellow school bus on a twilight avenue representing the School Bus Tracking System',
    repoStructure: [
      'app/routes_service.py',
      'app/db_connection.py',
      'frontend/route_dashboard.js',
      'database/bus_tracking_tables.sql',
    ],
  },
  {
    id: 'campus-facility-finder',
    title: 'Campus Facility Finder',
    category: 'frontend',
    categoryLabel: 'Web Directory',
    summary:
      'Searchable REVA University campus navigation and directory application helping students locate academic blocks, rooms, laboratories, and walking directions across campus.',
    architectureNote:
      'Focuses on fast client-side filtering, interactive campus map exploration, building floor directories, and route guidance across REVA University.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    highlights: [
      'Campus workspace overview with search bar, quick categories, and live campus map',
      'Search facilities & rooms by room number, building block, floor, or department',
      'Buildings & floors directory with walking directions between campus blocks',
    ],
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.39_AM__1__8fa9ea37.jpeg',
    imageAlt: 'Campus Facility Finder overview dashboard showing REVA University search and campus map',
    galleryImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.39_AM__1__8fa9ea37.jpeg',
        label: 'Overview Dashboard',
        alt: 'Campus Facility Finder overview screen with quick category search and REVA University campus map',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.40_AM_56368d0a.jpeg',
        label: 'Explore Campus Map',
        alt: 'Explore Campus view with interactive REVA University map and campus node filters',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.40_AM__1__1fca0b5e.jpeg',
        label: 'Search Facilities & Rooms',
        alt: 'Search facilities and rooms view showing matching rooms across campus blocks',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.39_AM_11658606.jpeg',
        label: 'Buildings & Floors',
        alt: 'Buildings and floors directory listing REVA University blocks and room counts',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.02.38_AM_e6c786bc.jpeg',
        label: 'Walking Directions',
        alt: 'Walking directions route planner between REVA University campus blocks',
      },
    ],
    repoStructure: [
      'src/data/facilities.ts',
      'src/components/FacilitySearchBar.tsx',
      'src/components/FacilityCard.tsx',
      'src/components/FloorDirectoryModal.tsx',
    ],
    liveDemoUrl: 'https://campus-facility-finder-alpha.vercel.app/',
  },
  {
    id: 'c-student-time-manager',
    title: 'C Student Time Manager',
    category: 'systems',
    categoryLabel: 'C & DSA Utility',
    summary:
      'Console-based student schedule and task organizer engineered in C to manage daily study blocks, assignment priorities, and deadline sorting.',
    architectureNote:
      'Implements structured records, priority ordering, and persistent file storage using core C memory and data structure fundamentals.',
    techStack: ['C Programming', 'Data Structures and Algorithms'],
    highlights: [
      'Structured task records with priority, duration, and deadline fields',
      'Algorithmic sorting and conflict detection across scheduled blocks',
      'File-backed persistence for saving and reloading student schedules',
    ],
    imageUrl: '/src/assets/images/student_timer_desk_1796884303137.jpg',
    imageAlt: 'Minimalist dark desk flip timer and mechanical stopwatch representing the C Student Time Manager',
    repoStructure: [
      'src/main.c',
      'src/scheduler.c',
      'include/scheduler.h',
      'data/tasks_store.dat',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    focusArea: 'Data Structures & Algorithms',
    issuedDate: 'Nov 20, 2026',
    credentialMeta: '46.5 Hours · Instructor: Elshad Karimov',
    credentialId: 'UC-ca056425-ec06-4e08-8a43-e719ef9e7655',
    verifyUrl: 'https://ude.my/UC-ca056425-ec06-4e08-8a43-e719ef9e7655',
    pdfUrl: '/assets/aistudio/Udeme_Certificate__1__436f26af.pdf',
    previewImageUrl: '/assets/certificates/udemy-dsa-python.png',
    description:
      'Comprehensive 46.5-hour curriculum covering recursion, linked lists, trees, graphs, sorting algorithms, and time/space complexity analysis in Python.',
  },
  {
    id: 'ibm-python-101',
    title: 'Python 101 for Data Science',
    issuer: 'IBM SkillsBuild',
    focusArea: 'Python Foundations & Data Science',
    issuedDate: 'Apr 25, 2026',
    credentialMeta: 'Course Code: PY0101EN · Cognitive Class',
    credentialId: '0eda522765704d06aa2f0dd57b497e70',
    verifyUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/0eda522765704d06aa2f0dd57b497e70',
    pdfUrl: '/assets/aistudio/IBM_PY0101EN_Certificate___IBM_SkillsBuild_260507184249_3839f6cb.pdf',
    previewImageUrl: '/assets/certificates/ibm-python-101.png',
    description:
      'Foundational IBM SkillsBuild certification covering Python data structures, control flow, functions, file handling, and data science arrays.',
  },
  {
    id: 'ibm-dv-python',
    title: 'Data Visualization with Python',
    issuer: 'IBM SkillsBuild',
    focusArea: 'Data Visualization & Analytics',
    issuedDate: 'Apr 25, 2026',
    credentialMeta: 'Course Code: DV0101EN · IBM Developer Skills Network',
    credentialId: '26be3aa430a748dda7a1b4ce817108fd',
    verifyUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/26be3aa430a748dda7a1b4ce817108fd',
    pdfUrl: '/assets/aistudio/IBM_DV0101EN_Certificate___IBM_SkillsBuild_260507184342_ef8a3b61.pdf',
    previewImageUrl: '/assets/certificates/ibm-dv-python.png',
    description:
      'Focused on exploratory plots, statistical charts, and interactive visual storytelling using Python visualization libraries.',
  },
  {
    id: 'wadhwani-ignite',
    title: 'Ignite India 5.0 Program',
    issuer: 'Wadhwani Foundation',
    focusArea: 'Entrepreneurship & Venture Practice',
    issuedDate: 'Jan 23, 2026',
    credentialMeta: '42 Hours Training · Practice Venture',
    pdfUrl: '/assets/aistudio/Wadhwani_Foundation_Certificate_-_69739d9b97eccf17bca96435__1___1__a8381696.pdf',
    previewImageUrl: '/assets/certificates/wadhwani-ignite.png',
    description:
      'Completed 42 hours of hands-on entrepreneurial coursework, structured assessments, and a Practice Venture at REVA University.',
  },
];

export const ACADEMIC_TRANSCRIPTS: AcademicTranscriptItem[] = [
  {
    id: 'reva-sem-2',
    semesterLabel: 'Semester II',
    examSession: 'April 2026 Examination',
    sgpa: '8.31',
    totalMarks: '654 / 850',
    credits: 21,
    result: 'PASS',
    highlights: 'Python for Data Science, Advanced C Programming, Probability & Statistics, AI Foundations',
    pdfUrl: '/assets/aistudio/in.edu.reva-DGMST-2026R25EA073IIAPRIL_7fa1298e.pdf',
    subjects: [
      { name: 'Probability and Statistics', marks: '67 / 100', grade: 'B+', credits: 3 },
      { name: 'Fundamentals and Applications of Civil Engineering', marks: '83 / 100', grade: 'A+', credits: 2 },
      { name: 'Chemical Technology for Computing', marks: '90 / 100', grade: 'O', credits: 3 },
      { name: 'Advanced C Programming with Generative AI', marks: '54 / 100', grade: 'C+', credits: 3 },
      { name: 'Python for Data Science', marks: '71 / 100', grade: 'A', credits: 2 },
      { name: 'Electronics and Digital Logic', marks: '90 / 100', grade: 'O', credits: 3 },
      { name: 'Engineering Exploration', marks: '41 / 50', grade: 'A+', credits: 1 },
      { name: 'Finance and Management', marks: '38 / 50', grade: 'A', credits: 1 },
      { name: 'Python for Data Science Lab', marks: '32 / 50', grade: 'B+', credits: 1 },
      { name: 'AI Foundations for Engineers', marks: '42 / 50', grade: 'A+', credits: 1 },
      { name: 'Electronics and Digital Logic Lab', marks: '46 / 50', grade: 'O', credits: 1 },
    ],
  },
  {
    id: 'reva-sem-1',
    semesterLabel: 'Semester I',
    examSession: 'January 2026 Examination',
    sgpa: '7.95',
    totalMarks: '632 / 850',
    credits: 20,
    result: 'PASS',
    highlights: 'Multivariable Calculus & Linear Algebra, Introduction to C, Business Analysis & Software Design, IoT',
    pdfUrl: '/assets/aistudio/in.edu.reva-DGMST-2026R25EA073IJANUARY_f266ce0c.pdf',
    subjects: [
      { name: 'Multivariable Calculus and Linear Algebra', marks: '71 / 100', grade: 'A', credits: 3 },
      { name: 'Physics for Computer Science', marks: '63 / 100', grade: 'B+', credits: 3 },
      { name: 'Internet of Things', marks: '88 / 100', grade: 'A+', credits: 2 },
      { name: 'Fundamentals of Mechanical Engineering', marks: '69 / 100', grade: 'B+', credits: 3 },
      { name: 'Business Analysis and Software Design', marks: '70 / 100', grade: 'A', credits: 2 },
      { name: 'Introduction to C Programming', marks: '64 / 100', grade: 'B+', credits: 2 },
      { name: 'Communicative English', marks: '39 / 50', grade: 'A', credits: 1 },
      { name: 'Physics for Computer Science Lab', marks: '41 / 50', grade: 'A+', credits: 1 },
      { name: 'Innovation & Entrepreneurship', marks: '82 / 100', grade: 'A+', credits: 2 },
      { name: 'Introduction to C Programming Lab', marks: '45 / 50', grade: 'O', credits: 1 },
    ],
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;
