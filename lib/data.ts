/**
 * ALL editable content lives here: links, skills, projects, experience.
 * Everything below comes from Shivam's resume and original portfolio files.
 */
export const LINKS = {
  email: "kshivams6474@gmail.com",
  phone: "+91-7488419879",
  // Taken from the resume. Open it once and confirm it is your exact profile URL.
  linkedin: "https://linkedin.com/in/shivam-singh",
  github: "https://github.com/shivams6637-collab",
  resume: "/resume/Shivam_Singh_Resume_v5.pdf",
};

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export const stats = [
  { value: 3, suffix: "", label: "Years of BCA", sub: "2024 – 2027" },
  { value: 2, suffix: "", label: "Hands-on roles", sub: "Intern + Volunteer" },
  { value: 3, suffix: "", label: "Projects on GitHub", sub: "Python · APIs · Databases" },
  { value: 4, suffix: "", label: "Core tools", sub: "Excel · Power BI · SQL · Python" },
];

export const skills = [
  { name: "Python", note: "Data cleaning and chatbot logic" },
  { name: "SQL", note: "Extract, filter and summarise data" },
  { name: "Pandas", note: "Cleaning and structuring datasets" },
  { name: "NumPy", note: "Numerical work in Python" },
  { name: "Power BI", note: "Interactive KPI dashboards" },
  { name: "Data Visualization", note: "Charts, dashboards, summaries" },
  { name: "Excel", note: "Cleaning, tracking and charts" },
  { name: "Matplotlib", note: "Charts in Python" },
  { name: "Data Cleaning", note: "From raw data to analysis-ready" },
];

export const alsoSkills = ["HTML", "CSS", "MS Office", "Communication", "Teamwork", "Leadership"];

export const workflow = [
  {
    n: "01",
    title: "COLLECT",
    text: "Gather raw data from spreadsheets, files and relational databases, and be clear about the question the data needs to answer.",
  },
  {
    n: "02",
    title: "CLEAN",
    text: "Fix missing values, duplicates and messy formats with Excel and Python (Pandas, NumPy) so the data is ready to trust.",
  },
  {
    n: "03",
    title: "ANALYZE",
    text: "Use SQL queries and Python to filter, summarise and look for the patterns that matter.",
  },
  {
    n: "04",
    title: "VISUALIZE",
    text: "Turn the numbers into Power BI dashboards and clear charts that are easy to read at a glance.",
  },
  {
    n: "05",
    title: "INSIGHT",
    text: "Explain what the data says in plain language so it can support a real decision.",
  },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    org: "Codex Technology",
    points: [
      "Cleaned and structured raw datasets using Excel and Python (Pandas, NumPy) for analysis and reporting.",
      "Built interactive Power BI dashboards to track key performance metrics and present clear insights.",
      "Wrote SQL queries to extract, filter, summarise and organise data from relational databases.",
    ],
  },
  {
    role: "Campus Data Volunteer",
    org: "Chandigarh Group of Colleges",
    points: [
      "Maintained and updated student event data in Excel, improving the accuracy of participation records.",
      "Created simple charts and summaries to help faculty coordinators track event outcomes.",
    ],
  },
];

export const education = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    place: "Chandigarh Group of Colleges, Jhanjeri, Mohali",
    years: "2024 – 2027",
  },
  {
    title: "Intermediate (Science)",
    place: "Macha Swami +2 High School, Ekawana Kuiyan",
    years: "2022",
  },
  {
    title: "High School",
    place: "Macha Swami +2 High School, Ekawana Kuiyan",
    years: "2020",
  },
];

export interface Project {
  id: string;
  number: string;
  title: string;
  kind: string;
  description: string;
  tech: string[];
  github: string;
  live?: string; // add a URL here and a "Live Demo" button appears automatically
  featured?: boolean;
}

/**
 * To add a project: copy one object below, fill in REAL details, and add it to the list.
 */
export const projects: Project[] = [
  {
    id: "stockviz",
    number: "01",
    title: "StockViz – Real-Time Stock Market Platform",
    kind: "Featured Project",
    description:
      "Developed a real-time stock market visualization platform featuring interactive stock charts, historical market data, technical indicators, stock screening, market heatmaps, financial news, authentication and paper trading.",
    tech: ["React.js", "Python", "FastAPI", "MongoDB", "WebSockets"],
    github: "https://github.com/shivams6637-collab/StockViz-Real-Time-Stock-Market",
    featured: true,
  },
  {
    id: "srms",
    number: "02",
    title: "Student Record Management System",
    kind: "Academic Project",
    description:
      "A system to manage student records: personal details, attendance tracking and fee management, with a database structure designed to store and retrieve that data efficiently. Supports adding, updating and searching records to simplify administrative work.",
    tech: ["Database design", "Attendance", "Fee management", "Search & update"],
    github: "https://github.com/shivams6637-collab/student-record-management-system",
  },
  {
    id: "chatbot",
    number: "03",
    title: "AI Chatbot",
    kind: "Personal Project",
    description:
      "A small AI-powered chatbot that holds conversations with users. Python handles the chatbot logic and the user's input and responses, with a focus on a simple, natural-feeling interaction.",
    tech: ["Python", "Conversation logic", "User input handling"],
    github: "https://github.com/shivams6637-collab/Ai-chatbot",
  },
];
