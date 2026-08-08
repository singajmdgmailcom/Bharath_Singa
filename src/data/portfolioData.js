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
  phone: "+91-6305229756",
  github: "https://github.com/singajmdgmailcom",
  linkedin: "https://www.linkedin.com/in/bharathsinga",
  codeSnippet: `const passion = "building things";`,
  tagline: "Turning data into decisions & ideas into interfaces.",
  about:
    "I'm a Computer Science student at Lovely Professional University, passionate about AI/ML, NLP, and building smart, scalable solutions. I love bridging the gap between raw data and real-world applications.",
};

export const skills = [
  {
    title: "Languages",
    icon: "RiCodeSSlashLine",
    color: "#00C896",
    items: ["C", "C++", "Java", "Python", "JavaScript (ES6+)"],
  },
  {
    title: "Web Technologies",
    icon: "RiGlobalLine",
    color: "#6366F1",
    items: ["HTML5", "CSS3", "React.js", "Node.js", "Spring Boot"],
  },
  {
    title: "Databases & Tools",
    icon: "RiDatabase2Line",
    color: "#EF4444",
    items: ["MySQL", "Firebase", "Git", "GitHub", "Postman"],
  },
  {
    title: "Core Concepts",
    icon: "RiLightbulbFlashLine",
    color: "#8B5CF6",
    items: ["DSA", "OOP", "DBMS", "Computer Networks"],
  },
  {
    title: "Soft Skills",
    icon: "RiTeamLine",
    color: "#14B8A6",
    items: ["Problem-Solving", "Creativity", "Communication", "Teamwork", "Adaptability"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Unsupervised NLP for Medical Transcription Analysis",
    date: "May 2026",
    description:
      "Developed an unsupervised NLP pipeline to categorize ~5,000 medical transcriptions into themes, utilizing SentenceTransformers and UMAP for 2D visualization and dimensionality reduction.",
    longDesc:
      "Performed K-Means clustering (11 clusters) with strong statistical validation (Silhouette: 0.53, Chi-Square p-value: 0.000) to uncover key medical transcription patterns.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "spaCy",
      "Sentence-Transformers",
      "UMAP",
      "Matplotlib",
      "Seaborn",
    ],
    tags: ["NLP", "Machine Learning", "Python", "Clustering"],
    gradient: "from-blue-400 to-indigo-500",
    icon: "Brain",
    github: "https://github.com/singajmdgmailcom",
  },
  {
    id: 2,
    title: "Malicious Website Detection",
    date: "Oct 2025",
    description:
      "Built a real-time phishing and malware detection system by analysing URL patterns and content anomalies with Random Forest and SVM models.",
    longDesc:
      "Trained Random Forest and SVM models to accurately classify legitimate vs malicious domains. Engineered an automated feature extraction pipeline using lexical and domain-based attributes, outperforming static blacklist approaches.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    tags: ["Machine Learning", "Cybersecurity", "Python"],
    gradient: "from-green-400 to-cyan-500",
    icon: "Shield",
    github: "https://github.com/singajmdgmailcom",
  },
  {
    id: 3,
    title: "Student Voice Web — Grievance Portal",
    date: "Jul 2025",
    description:
      "Architected a secure anonymous reporting system enabling students to submit campus issues while preserving privacy, featuring real-time tracking.",
    longDesc:
      "Integrated Base64 image encoding for evidence upload and generated unique ticket IDs for real-time complaint tracking. Designed a role-based admin dashboard with authentication, filtering, and data visualization for efficient issue resolution.",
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
    event: "Spectra, Lovely Professional University",
    date: "Feb 2026",
    description: "Distinguished as the top-performing team among 30+ groups in a university-wide fest.",
    icon: "Trophy",
    color: "#FFD700",
    type: "cultural",
  },
  {
    id: 2,
    title: "3rd Prize — Street Play",
    event: "Spectra, Lovely Professional University",
    date: "Feb 2026",
    description: "Recognized for excellence in storytelling and impact among 100+ performers.",
    icon: "Award",
    color: "#CD7F32",
    type: "cultural",
  },
  {
    id: 3,
    title: "47th Position — COD-A-FEST X",
    event: "HackerRank (Problem Solving)",
    date: "Jan 2024",
    description: "Surpassed over 100+ participants in a competitive coding challenge on HackerRank.",
    icon: "Terminal",
    color: "#00C896",
    type: "technical",
  },
  {
    id: 4,
    title: "5th Position — 24-hr Web Hackathon",
    event: "Code OFF DUTY",
    date: "Mar 2024",
    description: "Placed in the top 10% of 50+ teams by delivering a rapid-prototype web application.",
    icon: "Rocket",
    color: "#6366F1",
    type: "technical",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Data Platform Foundations Associate",
    issuer: "Oracle",
    date: "Feb 2026",
    icon: "Bot",
    color: "#F97316",
    image: "/assets/certificates/oracle-ai.jpg",
    description: "Oracle Data Platform Foundations Associate Certification.",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=E2EEDFF1354C623AC6B037835F85B1D06B7EBB2D1A1C07EBE44EFD9809FC6B48",
  },
  {
    id: 2,
    title: "Design and Analysis of Algorithms",
    issuer: "NPTEL",
    date: "Mar 2025",
    icon: "GitBranch",
    color: "#6366F1",
    image: "/assets/certificates/nptel-daa.jpg",
    description: "NPTEL certification in Design and Analysis of Algorithms.",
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
    description: "Coursera specialization certification in Computer Communications.",
    link: "https://www.coursera.org/account/accomplishments/specialization/ISKSYZNCSNQG",
  },
  {
    id: 4,
    title: "The English Master Course",
    issuer: "Coursera",
    date: "Mar 2024",
    icon: "FileText",
    color: "#EC4899",
    image: "/assets/certificates/coursera-english.jpg",
    description: "Coursera certification in The English Master Course.",
    link: "https://coursera.org/share/b0f0ca91d7d06c4ed9d3f09f9d5d8f24",
  },
  {
    id: 5,
    title: "Summer Internship in Python",
    issuer: "Lovely Professional University (Cipher Schools)",
    date: "Jan 2024",
    icon: "Code2",
    color: "#EAB308",
    image: "/assets/certificates/cipher-python.jpg",
    description: "Summer Internship in Python at Lovely Professional University (Cipher Schools).",
    link: "https://www.cipherschools.com/certificate/preview?id=689ae2ba94c24c5a4c609e1b",
  },
  {
    id: 6,
    title: "Legacy Responsive Web Design V8 Certification",
    issuer: "Free Code Camp",
    date: "Oct 2023",
    icon: "Smartphone",
    color: "#00C896",
    image: "/assets/certificates/fcc-webdesign.jpg",
    description: "Free Code Camp certification in Legacy Responsive Web Design V8.",
    link: "https://www.freecodecamp.org/certification/Singa_Bharath/responsive-web-design",
  },
];

export const education = [
  {
    id: 1,
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    period: "Aug 2023 — Present",
    result: "CGPA: 6.85",
    icon: "GraduationCap",
    current: true,
  },
  {
    id: 2,
    institution: "Sri Chaitanya Jr. College",
    location: "Vijayawada, Andhra Pradesh",
    degree: "Intermediate (MPC)",
    period: "Apr 2021 — Mar 2023",
    result: "Percentage: 88%",
    icon: "BookOpen",
    current: false,
  },
  {
    id: 3,
    institution: "Saraswathi High School",
    location: "Jammalamadugu, Andhra Pradesh",
    degree: "Matriculation (SSC)",
    period: "Apr 2020 — Mar 2021",
    result: "Percentage: 99.83%",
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
