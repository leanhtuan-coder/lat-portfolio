/**
 * Everything the portfolio says lives here, in English only.
 * Components read from this file and hold no copy of their own.
 */

const img = (name: string) => `/assets/images/${name}`;

export const profile = {
  name: "Anh Tuan Le",
  headline: "Founder · Full-stack developer · Robotics lead",
  avatar: img("my-avatar.jpg"),
  cv: "/LAT-CV.pdf",
  email: "leanhtuan.coder@gmail.com",
  phone: { href: "tel:+84877759036", label: "(+84) 877 759 036" },
  location: "Hanoi, Vietnam",
  birthday: { iso: "2005-04-25", label: "April 25, 2005" },
};

export type SocialKey = "linkedin" | "github" | "x" | "facebook" | "instagram" | "links";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/anhtuanle05/" },
  { key: "github", label: "GitHub", href: "https://github.com/leanhtuan-coder" },
  { key: "x", label: "X", href: "https://x.com/leanhtuan_coder" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/leanhtuan.coder" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/anhtuanle_05/" },
  { key: "links", label: "All links", href: "https://beacons.ai/leanhtuan.coder" },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "recognition", label: "Recognition" },
  { id: "stories", label: "Stories" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  lead: "I build software products and robots, and I run the teams and operations around them.",
  paragraphs: [
    "I'm a third-year Software Engineering student at FPT University Hanoi, working across two tracks that reinforce each other.",
    "The first is full-stack development: React and Node.js over MySQL, with REST APIs, role-based access and real-time features. The second is business and data analysis: stakeholder coordination, event operations, sponsorship, budgeting and procurement, turned into reporting people can act on.",
    "That combination comes from building things and then having to run them. I founded the Robotics Club at FPT University Hanoi and helped start its Da Nang and Quy Nhon chapters, co-founded VEX Technology Solutions as CEO and CTO, and founded SkillPASS. Each one meant writing the software and also owning the schedule, the budget and the people around it.",
  ],
};

export const stats = [
  { value: "3+", label: "Startups founded" },
  { value: "5+", label: "Projects shipped" },
  { value: "3+", label: "Competitions run" },
  { value: "2+", label: "Years of experience" },
];

export type FocusIcon = "code" | "cpu" | "rocket" | "graduation";

export const focusAreas: { icon: FocusIcon; title: string; text: string }[] = [
  {
    icon: "code",
    title: "Software development",
    text: "Full-stack web development with React, Node.js and MySQL, taking products from idea to production.",
  },
  {
    icon: "cpu",
    title: "Robotics and IoT",
    text: "Designing and building robots with Arduino, ESP32 and C/C++, and founding robotics clubs across Vietnam.",
  },
  {
    icon: "rocket",
    title: "Startup leadership",
    text: "Co-founded VEX Technology Solutions as CEO and CTO, building software that streamlines how SMEs operate.",
  },
  {
    icon: "graduation",
    title: "EdTech",
    text: "Founded SkillPASS, an AI-powered platform where students practise and validate real-world skills.",
  },
];

export const organizations = [
  {
    name: "VEX Technology Solutions",
    logo: img("vex-logo.png"),
    href: "https://www.facebook.com/vex.technology.solutions",
  },
  {
    name: "FPTU Robotics Club",
    logo: img("frc-logo.png"),
    href: "https://www.facebook.com/fpturobotics.club",
  },
];

export const interests = ["Programming", "Robotics", "3D printing and fabrication", "Reading", "Sports", "Music"];

export type TimelineEntry = {
  title: string;
  role?: string;
  period: string;
  current?: boolean;
  text?: string;
  image?: string;
};

export const experience: TimelineEntry[] = [
  {
    title: "VEX Technology Solutions",
    role: "Co-Founder, CEO and CTO",
    period: "03/2026 – Present",
    current: true,
    image: img("vex-logo.png"),
    text: "Lead company strategy, product development and business operations. Architect and supervise restaurant POS systems, document digitization platforms and custom automation built with React, Node.js, Spring Boot, MySQL, Python, AI and IoT. Manage cross-functional teams across software, robotics and product, and drive partnerships, customer engagement and roadmap planning for SME clients.",
  },
  {
    title: "SkillPASS – Prove Your Skills",
    role: "Founder and Tech Lead",
    period: "03/2026 – Present",
    current: true,
    text: "Lead technical direction and product development for a skills assessment and validation platform. Built the web application end to end with AI-assisted skill matching and assessment workflows, led UI/UX for a responsive and accessible product, and designed the backend and database schema for growth and data security.",
  },
  {
    title: "FPT GoldenToad (Robocon Vietnam)",
    role: "Team Captain and Robotics Team Lead",
    period: "10/2025 – Present",
    current: true,
    text: "Lead the first robotics team to represent FPT University at Robocon Vietnam 2026. Coordinate a 16-member team across campuses, own planning, testing schedules and competition preparation, and oversee integration across mechanical, electronics, control and AI/vision. Act as the bridge between members, mentors, university departments and organisers.",
  },
  {
    title: "Public Administration Center, Thanh Hoa",
    role: "Freelance Software Engineer",
    period: "10/2025 – Present",
    current: true,
    text: "Designed and built an automated OCR and data extraction pipeline for Land Use Right Certificates, integrated directly into the center's core management database to eliminate manual data entry.",
  },
  {
    title: "FRC FUDA – FPTU Robotics Club Da Nang",
    role: "Co-Founder and Adviser",
    period: "09/2025 – Present",
    current: true,
    text: "Co-founded the Da Nang chapter of FPTU Robotics Club and advise its core committee on community growth and technical events.",
  },
  {
    title: "FRC Quy Nhon – FPTU Robotics Club Quy Nhon",
    role: "Co-Founder and Adviser",
    period: "09/2025 – Present",
    current: true,
    text: "Co-founded the Quy Nhon chapter of FPTU Robotics Club and provide strategic and technical advice.",
  },
  {
    title: "Vietnam Robotics Alumni Manager (VRAM)",
    role: "Member",
    period: "01/2025 – Present",
    current: true,
    text: "Connect and lead Vietnam's robotics alumni community with the Vietnam Robotics Ambassador Team, and contribute to the Open Training Map.",
  },
  {
    title: "FRC – FPTU Robotics Club Hanoi",
    role: "Founder and President",
    period: "10/2024 – Present",
    current: true,
    image: img("frc.jpg"),
    text: "Established the club's structure, technical roadmap and operating procedures. Expanded it to Hanoi, Da Nang, Quy Nhon and Can Tho; ran workshops, training programmes and competitions; mentored members on Arduino, ESP32, Raspberry Pi, embedded systems, computer vision and automation; and built partnerships with education and industry groups.",
  },
  {
    title: "FIRST Tech Challenge Vietnam",
    role: "Lead Field Supervisor",
    period: "02/2026",
    image: img("ftc.jpg"),
    text: "Supervised official game field operations, ensuring strict compliance with international FIRST rules and technical guidelines.",
  },
  {
    title: "Film project “Cach Em 1 Milimet”",
    role: "Robotics Team Lead",
    period: "09/2025 – 11/2025",
    text: "Directed the robotics group that designed, built and operated a custom robot for a professional film production. Turned script requirements into a technical specification, oversaw hardware, control logic and integration, and tuned movement for camera-friendly performance. The robot ran reliably on set across every shooting session.",
  },
  {
    title: "FIRST Tech Challenge Vietnam",
    role: "Field Supervisor",
    period: "02/2025",
    image: img("ftc.jpg"),
    text: "Managed match field setups, validated robot compliance and coordinated with technical staff to keep the competition fair and safe.",
  },
  {
    title: "Unofficial Vietnam Robotics Challenge 2024",
    role: "Field Manager",
    period: "11/2024",
    image: img("uvrc.JPG"),
    text: "Ran competition field setup to robotics standards and safety protocols, and worked with referees and technical teams to resolve issues quickly.",
  },
  {
    title: "Vietnam STEAM Union (VSU)",
    role: "Technical Volunteer",
    period: "10/2024 – 10/2025",
    text: "Provided technical setup and execution support for a national alliance of high school and university STEAM and robotics organisations.",
  },
  {
    title: "Le Loi High School Robotics Club (LRAS)",
    role: "Founder and Former President",
    period: "04/2022 – 09/2023",
    image: img("lras2.JPG"),
    text: "Founded the school's first robotics organisation and FIRST Tech Challenge team. Directed strategy, robot design and programming, led the team at the Vietnam Robotics Challenge 2022 and 2023, and ran workshops that built a lasting STEM culture.",
  },
];

export const education: TimelineEntry[] = [
  {
    title: "FPT University Hanoi",
    role: "B.Sc. Software Engineering",
    period: "09/2023 – Present",
    current: true,
    image: img("fpt-certificate.jpg"),
    text: "Recipient of a 70% Talent Scholarship.",
  },
  {
    title: "Le Loi High School, Thanh Hoa",
    period: "2020 – 2023",
    text: "Founded the school's first robotics club and led the team in national competitions.",
  },
];

export const activities: TimelineEntry[] = [
  {
    title: "FPTU AI & Robotics Challenge",
    role: "Technical Director",
    period: "06/2025 – 08/2025",
    image: img("IMG_7233.JPG"),
    text: "Owned the technical side of a robotics competition for high school students across five FPT University campuses and the national final.",
  },
  {
    title: "STEM For Kids",
    role: "Head of Organizing Committee",
    period: "01/2023 – Present",
    current: true,
    image: img("stem-for-kids.JPG"),
    text: "Organise STEM learning activities at the SOS Children's Village in Thanh Hoa, and raise funds for children in difficult circumstances.",
  },
  {
    title: "Le Loi High School Robotics Team",
    role: "Team Captain",
    period: "04/2022 – 08/2023",
    image: img("lras.JPG"),
    text: "Competed twice in the Vietnam Robotics Challenge, the national high school competition run by Maker Vietnam and FPT University.",
  },
];

export type Project = {
  title: string;
  role: string;
  period: string;
  current?: boolean;
  text: string;
  stack: string[];
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Land Use Right Certificate digitization",
    role: "Developer",
    period: "10/2025 – Present",
    current: true,
    text: "Automatically extracts and standardizes data from Land Use Right Certificates with OCR and computer vision, integrated into a Public Administration Center's data platform.",
    stack: ["Python", "OCR", "Computer vision"],
  },
  {
    title: "Restaurant POS system",
    role: "Full-stack developer",
    period: "09/2025 – Present",
    current: true,
    text: "Order management, inventory tracking, reporting dashboards and role-based access control, with VNPay payments and live order updates.",
    stack: ["React", "Node.js", "MySQL", "Socket.io", "VNPay"],
  },
  {
    title: "National exam results lookup",
    role: "Developer",
    period: "2024 – 01/2025",
    text: "A high-performance site that lets students nationwide check their national high school exam results quickly and reliably.",
    stack: ["React", "Node.js", "MySQL"],
    image: img("tracuudiem.jpg"),
  },
  {
    title: "Face recognition attendance",
    role: "Developer",
    period: "08/2022 – 01/2023",
    text: "Automates student attendance with a facial-embedding pipeline backed by a MySQL database.",
    stack: ["Python", "OpenCV", "dlib", "MySQL"],
    image: img("attendance-system.jpg"),
  },
  {
    title: "Personal voice assistant",
    role: "Developer",
    period: "06/2022 – 01/2023",
    text: "Handles reminders, weather updates and general questions by voice, using speech recognition, NLP and external APIs.",
    stack: ["Python", "NLP", "Speech recognition"],
  },
];

export const skillGroups: { title: string; skills: { name: string; value: number }[] }[] = [
  {
    title: "Full-stack development",
    skills: [
      { name: "React", value: 75 },
      { name: "JavaScript / TypeScript", value: 75 },
      { name: "Node.js", value: 70 },
      { name: "MySQL", value: 65 },
    ],
  },
  {
    title: "Robotics and hardware",
    skills: [
      { name: "Robotics and automation", value: 60 },
      { name: "Python", value: 65 },
      { name: "C", value: 60 },
      { name: "C++", value: 65 },
      { name: "Arduino", value: 60 },
    ],
  },
  {
    title: "Design and CAD",
    skills: [
      { name: "Adobe Photoshop", value: 70 },
      { name: "Adobe Premiere Pro", value: 65 },
      { name: "Adobe Illustrator", value: 60 },
      { name: "AutoCAD", value: 50 },
      { name: "SketchUp", value: 50 },
      { name: "Autodesk Fusion", value: 50 },
    ],
  },
  {
    title: "Leadership and business",
    skills: [
      { name: "Team leadership", value: 85 },
      { name: "Project management", value: 75 },
      { name: "Startup development", value: 70 },
      { name: "Strategic planning", value: 70 },
    ],
  },
];

export const toolkit: { title: string; items: string[] }[] = [
  {
    title: "Data and analytics",
    items: ["Excel / Google Sheets", "PivotTable", "XLOOKUP / VLOOKUP", "SUMIFS / COUNTIFS", "Data cleaning", "Charts and dashboards", "SQL / MySQL", "Survey consolidation"],
  },
  {
    title: "Embedded and robotics",
    items: ["Arduino", "ESP32", "Raspberry Pi", "DC and servo motor drivers", "PWM control", "Ultrasonic, IR and line sensors", "Mecanum drive calibration", "Prototype wiring", "OpenCV"],
  },
  {
    title: "Backend and platform",
    items: ["REST APIs", "Input validation", "Rate limiting", "Role-based access control", "Schema design", "WebSocket (Socket.io)", "VNPay integration", "Admin tools"],
  },
  {
    title: "Mechanical and fabrication",
    items: ["Mechanical design", "Robot chassis and drivetrain", "Mechanism prototyping", "3D printing", "CAD (AutoCAD, Fusion, SketchUp)", "System integration"],
  },
  {
    title: "Design and UX",
    items: ["UI/UX design", "User research", "Concept to prototype", "Responsive, accessible interfaces", "Photoshop", "Illustrator", "Premiere Pro"],
  },
  {
    title: "Operations and delivery",
    items: ["Scheduling", "Meeting minutes", "SOPs and documentation", "Reporting", "Budgeting", "Procurement and vendors", "Inventory tracking", "Event logistics", "Run of show"],
  },
  {
    title: "Communication",
    items: ["Proposal writing", "Email correspondence", "Presentation", "Community coordination", "Stakeholder coordination"],
  },
  {
    title: "Tools",
    items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Google Workspace", "Canva", "CapCut"],
  },
];

export type Recognition = { title: string; issuer?: string; date: string; image?: string };

export const awards: Recognition[] = [
  {
    title: "Consolation Prize, System Software",
    issuer: "Thanh Hoa Youth Innovation Contest",
    date: "11/2023",
    image: img("award4.JPG"),
  },
  {
    title: "Fourth Prize, System Software",
    issuer: "Thanh Hoa Science and Engineering Innovation Contest",
    date: "12/2022",
    image: img("award3.jpg"),
  },
  {
    title: "Third Prize in Media",
    issuer: "Vietnam Robotics Challenge 2022",
    date: "06/2022",
    image: img("award2.jpg"),
  },
  {
    title: "Second Prize, System Software",
    issuer: "Thanh Hoa Science and Engineering Innovation Contest",
    date: "01/2022",
    image: img("award1.jpg"),
  },
];

const coursera = img("Courseraweb.png");

export const certificates: Recognition[] = [
  { title: "Software Engineering: Implementation and Testing", issuer: "Coursera", date: "2025", image: coursera },
  { title: "UX Design: From Concept to Prototype", issuer: "Coursera", date: "2025", image: coursera },
  { title: "Introduction to User Experience Principles and Processes", issuer: "Coursera", date: "2025", image: coursera },
  { title: "Understanding User Needs", issuer: "Coursera", date: "2025", image: coursera },
  { title: "Generative AI in Software Development", issuer: "Coursera", date: "2025", image: coursera },
  { title: "Web Design for Everybody", issuer: "Coursera", date: "01/2025", image: coursera },
  { title: "AI For Everyone", issuer: "DeepLearning.AI", date: "01/2025", image: img("ai-certificate.jpg") },
  { title: "Microsoft Office Specialist: Associate (Office 2019)", issuer: "Microsoft", date: "12/2024", image: img("certificate1.jpg") },
  { title: "Microsoft Word (Office 2019)", issuer: "Microsoft", date: "12/2024", image: img("certificate2.jpg") },
  { title: "Microsoft Excel (Office 2019)", issuer: "Microsoft", date: "12/2024", image: img("certificate3.jpg") },
  { title: "Microsoft PowerPoint (Office 2019)", issuer: "Microsoft", date: "12/2024", image: img("certificate4.jpg") },
];

export type Story = {
  title: string;
  tag: string;
  date: string;
  dateIso: string;
  summary: string;
  body: string[];
  credit?: string;
  cover: string;
  gallery: string[];
};

export const stories: Story[] = [
  {
    title: "Defending the proposal to found a club",
    tag: "Robotics",
    date: "Feb 20, 2025",
    dateIso: "2025-02-20",
    summary: "The club defended its founding proposal before the IC-PDP department, a milestone for our robotics community.",
    body: [
      "The club successfully defended its proposal before the IC-PDP department, an important milestone in its journey.",
      "Next comes a three-month trial period before official recognition as a school club. During that time the club must organise at least two events or competitions, giving members the chance to work together, get to know each other and build stronger connections, while the IC-PDP department and the university evaluate it and make the final decision.",
    ],
    credit: "Defense team: Anh Tuan Le, Ha Phuong Hoang, Minh Tuan Ta, Quoc Minh Nguyen.",
    cover: img("frc.jpg"),
    gallery: [img("frc1.jpg"), img("frc2.jpg")],
  },
  {
    title: "FIRST Tech Challenge Vietnam 2024–2025",
    tag: "Competition",
    date: "Feb 22–23, 2025",
    dateIso: "2025-02-22",
    summary: "Two days on the field at the largest international robotics competition for high school students in Vietnam.",
    body: ["Moments from two days as a field supervisor at FIRST Tech Challenge Vietnam."],
    cover: img("ftc.jpg"),
    gallery: [
      "ftc2.jpg", "ftc16.jpg", "ftc1.jpg", "ftc3.jpg", "ftc4.JPG", "ftc5.jpg", "ftc6.JPG", "ftc17.jpeg", "ftc7.JPG",
      "ftc18.JPG", "ftc8.JPG", "ftc9.jpg", "ftc10.JPG", "ftc11.jpg", "ftc12.jpg", "ftc13.jpg", "ftc14.jpg", "ftc15.jpg",
    ].map(img),
  },
];

export const emailjs = {
  publicKey: "NM9cW87bP_AWGCteu",
  serviceId: "service_wrk2ofm",
  templateId: "template_9ypxpmz",
};
