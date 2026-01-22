
import type { CareerDetail } from "../types";

export const CAREERS: CareerDetail[] = [
  {
    id: "it-support-specialist",
    title: "IT Support Specialist / Helpdesk",
    description: "The first line of defense for computer systems. You solve hardware and software issues for employees or clients.",
    skills: ["Troubleshooting", "Windows/MacOS OS", "Active Directory", "Customer Service", "Office 365"],
    salary: {
      entry: { metro: "₱20,000 - ₱30,000", province: "₱15,000 - ₱20,000" },
      midLevel: "₱35,000 - ₱50,000",
      seniorLevel: "₱60,000 - ₱90,000"
    },
    difficulty: "Low",
    demand: "Very High",
    topCompanies: ["Accenture", "DXC Technology", "Fujitsu", "Stefanini", "Emerson"],
    responsibilities: [
      "Diagnose and resolve hardware/software faults.",
      "Install and configure computer systems.",
      "Manage user accounts and permissions.",
      "Maintain ticket logs for issues."
    ],
    futurePaths: ["System Administrator", "IT Manager", "DevOps Engineer"],
    adjacentPaths: ["Technical Support (BPO)", "Junior Network Technician"],
    relatedPathId: "junior-network-technician",
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "technical-support-bpo",
    title: "Technical Support (BPO / SaaS Support)",
    description: "Specialized support for specific products or software, often communicating directly with external customers.",
    skills: ["Product Knowledge", "Communication (English)", "CRM Tools", "Basic Networking", "Remote Desktop Tools"],
    salary: {
      entry: { metro: "₱22,000 - ₱35,000", province: "₱16,000 - ₱25,000" },
      midLevel: "₱40,000 - ₱60,000",
      seniorLevel: "₱70,000 - ₱100,000+"
    },
    difficulty: "Low",
    demand: "Very High",
    topCompanies: ["Concentrix", "TTEC", "Foundever", "Telus International", "TaskUs"],
    responsibilities: [
      "Guide customers through problem-solving steps.",
      "Escalate complex bugs to engineering teams.",
      "Document knowledge base articles.",
      "Handle multi-channel support (Chat/Voice/Email)."
    ],
    futurePaths: ["Customer Success Manager", "Implementation Specialist", "QA Tester"],
    adjacentPaths: ["IT Support Specialist", "Junior QA Tester"],
    relatedPathId: "it-support-specialist",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "junior-web-developer",
    title: "Junior Web Developer",
    description: "Builds and maintains websites. You write the code that makes websites look good and function correctly.",
    skills: ["HTML/CSS", "JavaScript", "React/Vue", "Git", "Basic API usage"],
    salary: {
      entry: { metro: "₱25,000 - ₱40,000", province: "₱18,000 - ₱28,000" },
      midLevel: "₱50,000 - ₱90,000",
      seniorLevel: "₱100,000 - ₱180,000+"
    },
    difficulty: "Medium",
    demand: "Very High",
    topCompanies: ["Accenture", "Yondu", "Pointwest", "Indra Philippines", "Reed Elsevier"],
    responsibilities: [
      "Convert designs (Figma) into code.",
      "Fix bugs in existing web applications.",
      "Ensure websites are responsive (mobile-friendly).",
      "Collaborate with backend developers on APIs."
    ],
    futurePaths: ["Senior Frontend Developer", "Full Stack Developer", "UI/UX Engineer"],
    adjacentPaths: ["Software Engineer", "Junior Mobile Developer"],
    relatedPathId: "software-engineer",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "software-engineer",
    title: "Software Engineer (Entry-Level)",
    description: "A broader role focusing on application logic, backend systems, or desktop applications.",
    skills: ["Java/C# or Python", "SQL / Databases", "Object-Oriented Programming", "REST APIs", "Git"],
    salary: {
      entry: { metro: "₱30,000 - ₱45,000", province: "₱20,000 - ₱30,000" },
      midLevel: "₱60,000 - ₱110,000",
      seniorLevel: "₱120,000 - ₱200,000+"
    },
    difficulty: "High",
    demand: "High",
    topCompanies: ["Samsung R&D", "Oracle NetSuite", "ING Hubs", "Macquarie Group", "Infor"],
    responsibilities: [
      "Write clean, maintainable code for applications.",
      "Design database schemas.",
      "Optimize application performance.",
      "Participate in code reviews."
    ],
    futurePaths: ["Senior Software Engineer", "Software Architect", "Engineering Manager"],
    adjacentPaths: ["Junior Web Developer", "Junior Data Analyst"],
    relatedPathId: "junior-web-developer",
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "junior-qa-tester",
    title: "Junior QA Tester / QA Engineer",
    description: "Ensures software quality by identifying bugs and verifying that applications work as intended.",
    skills: ["Manual Testing", "Test Case Creation", "Jira/Bug Tracking", "Basic SQL", "Attention to Detail"],
    salary: {
      entry: { metro: "₱22,000 - ₱32,000", province: "₱16,000 - ₱24,000" },
      midLevel: "₱45,000 - ₱75,000",
      seniorLevel: "₱80,000 - ₱140,000"
    },
    difficulty: "Low",
    demand: "High",
    topCompanies: ["Pointwest", "Navitaire", "Finastra", "Willis Towers Watson", "Accenture"],
    responsibilities: [
      "Execute test cases manually.",
      "Report defects clearly in tracking systems.",
      "Verify fixes from developers.",
      "Learn basic automation tools (Selenium/Cypress)."
    ],
    futurePaths: ["Automation Engineer", "QA Lead", "Product Owner"],
    adjacentPaths: ["Technical Support", "Junior Web Developer"],
    relatedPathId: "technical-support-bpo",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "junior-data-analyst",
    title: "Junior Data Analyst",
    description: "Interprets data to help companies make better decisions. You turn numbers into reports and dashboards.",
    skills: ["Excel (Advanced)", "SQL", "PowerBI or Tableau", "Basic Python/R", "Data Visualization"],
    salary: {
      entry: { metro: "₱25,000 - ₱38,000", province: "₱18,000 - ₱26,000" },
      midLevel: "₱50,000 - ₱90,000",
      seniorLevel: "₱100,000 - ₱160,000"
    },
    difficulty: "Medium",
    demand: "High",
    topCompanies: ["FactSet", "NielsenIQ", "Accenture", "Globe Telecom", "Savant Technologies"],
    responsibilities: [
      "Clean and organize raw data.",
      "Create dashboards for management.",
      "Generate weekly/monthly performance reports.",
      "Identify trends and anomalies in data."
    ],
    futurePaths: ["Data Scientist", "Data Engineer", "Business Intelligence Manager"],
    adjacentPaths: ["Software Engineer", "Marketing Analyst"],
    relatedPathId: "software-engineer",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "junior-network-technician",
    title: "Junior Network Technician / Infrastructure",
    description: "Focused on connectivity. You ensure internet, routers, switches, and servers are running smoothly.",
    skills: ["LAN/WAN knowledge", "Cabling / Crimping", "Router/Switch Config", "Basic Linux", "TCP/IP"],
    salary: {
      entry: { metro: "₱20,000 - ₱30,000", province: "₱15,000 - ₱22,000" },
      midLevel: "₱40,000 - ₱70,000",
      seniorLevel: "₱80,000 - ₱130,000"
    },
    difficulty: "Medium",
    demand: "Medium",
    topCompanies: ["PLDT", "Dimension Data", "Trends & Tech", "Converge ICT", "Globe Telecom"],
    responsibilities: [
      "Monitor network performance.",
      "Install physical cabling and hardware.",
      "Configure basic firewalls and routers.",
      "Troubleshoot connectivity outages."
    ],
    futurePaths: ["Network Engineer", "Cloud Engineer", "Cybersecurity Analyst"],
    adjacentPaths: ["IT Support Specialist", "Cybersecurity Analyst"],
    relatedPathId: "cybersecurity-analyst",
    image: "https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "junior-mobile-developer",
    title: "Junior Mobile Developer",
    description: "Develops apps for Android or iOS devices.",
    skills: ["Java/Kotlin or Swift", "Flutter or React Native", "Mobile UI Design", "API Integration", "Publishing to Stores"],
    salary: {
      entry: { metro: "₱25,000 - ₱40,000", province: "₱18,000 - ₱28,000" },
      midLevel: "₱60,000 - ₱100,000",
      seniorLevel: "₱110,000 - ₱190,000"
    },
    difficulty: "High",
    demand: "High",
    topCompanies: ["Samsung R&D", "Yondu", "Stratpoint", "GCash (Mynt)", "Maya"],
    responsibilities: [
      "Build screens for mobile applications.",
      "Test apps on different devices.",
      "Fix crashes and performance issues.",
      "Update apps for new OS versions."
    ],
    futurePaths: ["Senior Mobile Engineer", "Mobile Architect", "Product Manager"],
    adjacentPaths: ["Junior Web Developer", "Software Engineer"],
    relatedPathId: "junior-web-developer",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst / SOC Analyst",
    description: "Protects systems from threats. You monitor for attacks and ensure security protocols are followed.",
    skills: ["Network Security", "Linux Command Line", "SIEM Tools", "Vulnerability Scanning", "Incident Response"],
    salary: {
      entry: { metro: "₱30,000 - ₱50,000", province: "₱22,000 - ₱35,000" },
      midLevel: "₱70,000 - ₱120,000",
      seniorLevel: "₱130,000 - ₱250,000+"
    },
    difficulty: "High",
    demand: "Very High",
    topCompanies: ["Trend Micro", "Kroll", "IBM", "NCC Group", "Chevron"],
    responsibilities: [
      "Monitor security logs for suspicious activity.",
      "Perform vulnerability scans.",
      "Assist in incident response handling.",
      "Manage user access controls and firewalls."
    ],
    futurePaths: ["Penetration Tester", "Security Architect", "CISO"],
    adjacentPaths: ["Junior Network Technician", "System Administrator"],
    relatedPathId: "junior-network-technician",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800"
  }
];
