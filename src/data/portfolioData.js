// ============================================================
//  portfolioData.js — single source of truth for all content
//  Icons use Lucide icon name strings (see utils/iconRegistry.js)
// ============================================================

export const personal = {
  name: "Singa Bharath Kumar Reddy",
  firstName: "Singa Bharath",
  lastName: "Kumar Reddy",
  title: "B.Tech CSE Student · AI/ML Engineer · Deep Learning Enthusiast",
  email: "singajmd@gmail.com",
  github: "https://github.com/singajmdgmailcom",
  linkedin: "https://www.linkedin.com/in/bharathsinga",
  codeSnippet: `const passion = "building things";`,
  tagline: "Turning data into decisions & ideas into interfaces.",
  about:
    "I'm a Computer Science student at Lovely Professional University, passionate about AI/ML and building smart, scalable solutions. I love bridging the gap between raw data and real-world applications.",
};

export const skills = [
  {
    title: "Languages",
    icon: "RiCodeSSlashLine",
    color: "#00C896",
    items: ["C", "C++", "Java", "Python", "JavaScript"],
  },
  {
    title: "Web Technologies",
    icon: "RiGlobalLine",
    color: "#6366F1",
    items: ["HTML5", "CSS3", "React.js", "Node.js"],
  },
  {
    title: "ML & Data Science",
    icon: "RiBrainLine",
    color: "#F59E0B",
    items: ["Scikit-learn", "Pandas", "NumPy", "Random Forest", "SVM"],
  },
  {
    title: "DB & Tools",
    icon: "RiDatabase2Line",
    color: "#EF4444",
    items: ["MySQL", "Firebase", "Git", "GitHub"],
  },
  {
    title: "Core Concepts",
    icon: "RiLightbulbFlashLine",
    color: "#8B5CF6",
    items: ["DSA", "OOP", "DBMS", "Computer Networks", "Machine Learning"],
  },
  {
    title: "Soft Skills",
    icon: "RiTeamLine",
    color: "#14B8A6",
    items: ["Problem-Solving", "Creativity", "Communication", "Teamwork"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Malicious Website Detection",
    date: "Oct 2025",
    description:
      "A machine learning system that detects phishing and malware URLs through advanced feature extraction and ensemble classification. Achieves high accuracy by analyzing URL structure, WHOIS data, and lexical features.",
    longDesc:
      "Identifies malicious websites by extracting 30+ URL-based features and feeding them through a dual-model pipeline (Random Forest + SVM). Includes a feature extraction pipeline, cross-validation, and a visual dashboard for result analysis.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    tags: ["Machine Learning", "Cybersecurity", "Python"],
    gradient: "from-green-400 to-cyan-500",
    icon: "Shield",
    github: "https://github.com/singajmdgmailcom",
  },
  {
    id: 2,
    title: "Student Voice Web",
    date: "Jul 2025",
    description:
      "An anonymous campus grievance portal that empowers students to raise concerns safely, with a role-based admin dashboard for real-time monitoring, analytics, and resolution tracking.",
    longDesc:
      "Built with React + Firebase, supporting Base64 image upload, real-time Firestore listeners, Chart.js analytics, and admin-controlled role management. Designed for privacy, transparency, and campus accountability.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Firebase", "Chart.js"],
    tags: ["Full Stack", "React", "Firebase"],
    gradient: "from-purple-400 to-pink-500",
    icon: "Megaphone",
    github: "https://github.com/singajmdgmailcom",
  },
];

export const achievements = [
  {
    id: 1,
    title: "1st Prize — Nukkad Natak",
    event: "Spectra, LPU",
    date: "Feb 2026",
    description: "Top team among 30+ competing groups in cultural competition.",
    icon: "Trophy",
    color: "#FFD700",
    type: "cultural",
  },
  {
    id: 2,
    title: "3rd Prize — Street Play",
    event: "Spectra, LPU",
    date: "Feb 2026",
    description: "Recognized for excellence among 100+ performers.",
    icon: "Award",
    color: "#CD7F32",
    type: "cultural",
  },
  {
    id: 3,
    title: "47th Rank — COD-A-FEST X",
    event: "HackerRank",
    date: "Jan 2024",
    description: "Competitive coding contest with 100+ participants.",
    icon: "Terminal",
    color: "#00C896",
    type: "technical",
  },
  {
    id: 4,
    title: "5th Place — Web Hackathon",
    event: "Code OFF DUTY",
    date: "Mar 2024",
    description: "Top 10% among 50+ competing teams.",
    icon: "Rocket",
    color: "#6366F1",
    type: "technical",
  },
];

export const certificates = [
  {
    id: 1,
    title: "AI Foundations Associate",
    issuer: "Oracle",
    date: "Feb 2026",
    icon: "Bot",
    color: "#F97316",
    image: "/assets/certificates/oracle-ai.jpg",
    description: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate. Certified on March 16, 2026 by Oracle University.",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=E2EEDFF1354C623AC6B037835F85B1D06B7EBB2D1A1C07EBE44EFD9809FC6B48",
  },
  {
    id: 2,
    title: "Design & Analysis of Algorithms",
    issuer: "NPTEL — IIT Madras",
    date: "Mar 2025",
    icon: "GitBranch",
    color: "#6366F1",
    image: "/assets/certificates/nptel-daa.jpg",
    description: "8-week NPTEL course. Scored 53% overall (22.5/25 assignments, 30/75 exam). 2–3 credits recommended by IIT Madras.",
    link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS23S44230023601383005",
  },
  {
    id: 3,
    title: "Computer Communications",
    issuer: "Coursera",
    date: "Nov 2024",
    icon: "Globe",
    color: "#14B8A6",
    image: "/assets/certificates/coursera-comms.jpg",
    description: "4-course specialization from University of Colorado. Completed Nov 29, 2024. Instructor: Prof. Xiaobo Zhou.",
    link: "https://www.coursera.org/account/accomplishments/specialization/ISKSYZNCSNQG",
  },
  {
    id: 4,
    title: "Learn English: Beginning Grammar",
    issuer: "Coursera — UC Irvine",
    date: "May 2024",
    icon: "FileText",
    color: "#EC4899",
    image: "/assets/certificates/coursera-english.jpg",
    description: "Comprehensive English language mastery specialization covering grammar, tenses, and communication skills through Coursera.",
    link: "https://coursera.org/share/b0f0ca91d7d06c4ed9d3f09f9d5d8f24",
  },
  {
    id: 5,
    title: "Python Development",
    issuer: "CipherSchools",
    date: "Jul 2025",
    icon: "Code2",
    color: "#EAB308",
    image: "/assets/certificates/cipher-python.jpg",
    description: "70 hours of Python Development training from CipherSchools (June–July 2025). Performance assessed as Satisfactory.",
    link: "https://www.cipherschools.com/certificate/preview?id=689ae2ba94c24c5a4c609e1b",
  },
  {
    id: 6,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Oct 2023",
    icon: "Smartphone",
    color: "#00C896",
    image: "/assets/certificates/fcc-webdesign.jpg",
    description: "FreeCodeCamp Responsive Web Design certification covering HTML, CSS, Flexbox, Grid, and accessibility. ~300 hours.",
    link: "https://www.freecodecamp.org/certification/Singa_Bharath/responsive-web-design",
  },
];



export const education = [
  {
    id: 1,
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "B.Tech — Computer Science & Engineering",
    period: "Aug 2023 — Present",
    result: "CGPA: 6.62",
    icon: "GraduationCap",
    current: true,
  },
  {
    id: 2,
    institution: "Sri Chaitanya Jr. College",
    location: "Vijayawada, Andhra Pradesh",
    degree: "Intermediate (MPC)",
    period: "Apr 2021 — Mar 2023",
    result: "88%",
    icon: "BookOpen",
    current: false,
  },
  {
    id: 3,
    institution: "Saraswathi High School",
    location: "Jammalamadugu, Andhra Pradesh",
    degree: "Matriculation (SSC)",
    period: "Apr 2020 — Mar 2021",
    result: "99.3%",
    icon: "Building2",
    current: false,
  },
];

export const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education",    href: "#education" },
  { label: "Contact",      href: "#contact" },
];
