
import type { Resource } from "../types";

export const RESOURCES: Resource[] = [
  // --- IT Support Specialist (5) ---
  {
    title: "Google IT Support Professional Certificate (Audit Mode)",
    description: "The gold standard for entry-level IT support. You can 'Audit' the courses for free to view all content without the certificate.",
    url: "https://www.coursera.org/professional-certificates/google-it-support",
    type: "Course",
    platform: "Coursera",
    careerId: "it-support-specialist"
  },
  {
    title: "Professor Messer's CompTIA A+ Training",
    description: "Comprehensive free video series covering hardware, networking, and troubleshooting. Essential for IT support.",
    url: "https://www.youtube.com/user/professormesser",
    type: "Video",
    platform: "YouTube",
    careerId: "it-support-specialist"
  },
  {
    title: "Kevin Stratvert",
    description: "Excellent tutorials on Microsoft 365, Windows, and general office productivity tools used in helpdesk roles.",
    url: "https://www.youtube.com/c/KevinStratvert",
    type: "Video",
    platform: "YouTube",
    careerId: "it-support-specialist"
  },
  {
    title: "Microsoft 365 Fundamentals (MS-900) Prep",
    description: "Official learning path from Microsoft to understand cloud concepts and Microsoft 365 services.",
    url: "https://learn.microsoft.com/en-us/certifications/exams/ms-900/",
    type: "Documentation",
    platform: "Microsoft Learn",
    careerId: "it-support-specialist"
  },
  {
    title: "Cisco Networking Academy: IT Essentials",
    description: "Foundational course covering computer hardware, software, and advanced troubleshooting concepts.",
    url: "https://www.netacad.com/courses/os-it/it-essentials",
    type: "Course",
    platform: "Cisco NetAcad",
    careerId: "it-support-specialist"
  },

  // --- Junior Web Developer (5) ---
  {
    title: "The Odin Project",
    description: "A full stack curriculum. It's open source and widely considered the best free path to becoming a web developer.",
    url: "https://www.theodinproject.com/",
    type: "Course",
    platform: "Website",
    careerId: "junior-web-developer"
  },
  {
    title: "freeCodeCamp",
    description: "Interactive coding challenges and projects. Great for learning HTML, CSS, and JavaScript basics.",
    url: "https://www.freecodecamp.org/",
    type: "Practice",
    platform: "Website",
    careerId: "junior-web-developer"
  },
  {
    title: "MDN Web Docs",
    description: "The bible of web development. The official documentation for HTML, CSS, and JS by Mozilla.",
    url: "https://developer.mozilla.org/",
    type: "Documentation",
    platform: "Mozilla",
    careerId: "junior-web-developer"
  },
  {
    title: "Scrimba: Learn React",
    description: "A highly interactive free course where you pause the video and edit the code directly in the player. Perfect for React beginners.",
    url: "https://scrimba.com/learn/learnreact",
    type: "Course",
    platform: "Scrimba",
    careerId: "junior-web-developer"
  },
  {
    title: "Frontend Mentor",
    description: "Real-world UI challenges to improve your coding skills. Provides designs (Figma/Sketch) for you to code.",
    url: "https://www.frontendmentor.io/",
    type: "Practice",
    platform: "Website",
    careerId: "junior-web-developer"
  },

  // --- Software Engineer (5) ---
  {
    title: "CS50: Introduction to Computer Science",
    description: "Harvard's legendary intro course. It teaches you how to think like a programmer (C, Python, SQL).",
    url: "https://pll.harvard.edu/course/cs50-introduction-computer-science",
    type: "Course",
    platform: "Harvard/edX",
    careerId: "software-engineer"
  },
  {
    title: "Java Programming I & II (MOOC.fi)",
    description: "University of Helsinki's legendary free course. The best way to learn Object-Oriented Programming (OOP) deeply.",
    url: "https://java-programming.mooc.fi/",
    type: "Course",
    platform: "University of Helsinki",
    careerId: "software-engineer"
  },
  {
    title: "Roadmap.sh",
    description: "Visual roadmaps showing exactly what skills to learn for Backend, Frontend, and DevOps roles.",
    url: "https://roadmap.sh/",
    type: "Documentation",
    platform: "Website",
    careerId: "software-engineer"
  },
  {
    title: "NeetCode",
    description: "The best resource for understanding data structures and algorithms (essential for technical interviews).",
    url: "https://neetcode.io/",
    type: "Practice",
    platform: "YouTube/Site",
    careerId: "software-engineer"
  },
  {
    title: "Clean Code: A Handbook of Agile Software Craftsmanship (Summaries)",
    description: "Concepts from Robert C. Martin's book are essential for engineers. Read summaries or watch talks to understand maintainable code.",
    url: "https://gist.github.com/wojteklu/73c6914cc446146b8b533c0988cf8d29",
    type: "Documentation",
    platform: "GitHub",
    careerId: "software-engineer"
  },

  // --- Junior QA Tester (5) ---
  {
    title: "Guru99 QA Testing Course",
    description: "Extensive text-based tutorials covering Manual Testing, Automation, and Tools.",
    url: "https://www.guru99.com/software-testing.html",
    type: "Course",
    platform: "Website",
    careerId: "junior-qa-tester"
  },
  {
    title: "Test Automation University",
    description: "Free courses on everything from Selenium, Cypress, Appium to API testing, taught by industry experts.",
    url: "https://testautomationuniversity.applitools.com/",
    type: "Course",
    platform: "Applitools",
    careerId: "junior-qa-tester"
  },
  {
    title: "Ministry of Testing",
    description: "A community-driven platform with articles, podcasts, and resources for software testers.",
    url: "https://www.ministryoftesting.com/",
    type: "Documentation",
    platform: "Community",
    careerId: "junior-qa-tester"
  },
  {
    title: "Automation Step by Step",
    description: "Easy to follow video tutorials on Selenium, API testing, and CI/CD tools.",
    url: "https://www.youtube.com/c/AutomationStepByStep",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-qa-tester"
  },
  {
    title: "ISTQB Glossary",
    description: "Standard definitions of testing terms. Essential for understanding the professional vocabulary of QA.",
    url: "https://glossary.istqb.org/en/search/",
    type: "Documentation",
    platform: "ISTQB",
    careerId: "junior-qa-tester"
  },

  // --- Junior Data Analyst (5) ---
  {
    title: "Alex The Analyst",
    description: "The most practical YouTube channel for becoming a Data Analyst. Covers SQL, Excel, PowerBI, and Portfolio building.",
    url: "https://www.youtube.com/channel/UC7cs8q-gJRlGwj4A8OmCmXg",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-data-analyst"
  },
  {
    title: "Microsoft Power BI Data Analyst Associate",
    description: "Free learning modules from Microsoft covering data modeling, visualization, and DAX.",
    url: "https://learn.microsoft.com/en-us/certifications/power-bi-data-analyst-associate/",
    type: "Course",
    platform: "Microsoft Learn",
    careerId: "junior-data-analyst"
  },
  {
    title: "Kaggle",
    description: "Free courses on Python and Pandas, plus thousands of real datasets to practice on.",
    url: "https://www.kaggle.com/learn",
    type: "Practice",
    platform: "Kaggle",
    careerId: "junior-data-analyst"
  },
  {
    title: "W3Schools SQL Tutorial",
    description: "The quickest way to learn SQL syntax interactively.",
    url: "https://www.w3schools.com/sql/",
    type: "Documentation",
    platform: "Website",
    careerId: "junior-data-analyst"
  },
  {
    title: "Tableau Public",
    description: "Free software that allows you to connect to a spreadsheet or file and create interactive data visualizations.",
    url: "https://public.tableau.com/en-us/s/",
    type: "Practice",
    platform: "Tableau",
    careerId: "junior-data-analyst"
  },

  // --- Junior Network Technician (5) ---
  {
    title: "Jeremy's IT Lab (CCNA)",
    description: "A complete, free course for the Cisco CCNA. Even if you don't take the exam, this teaches you everything about networking.",
    url: "https://www.youtube.com/c/JeremysITLab",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-network-technician"
  },
  {
    title: "Practical Networking",
    description: "Crystal clear explanations of how data moves through a network (OSI Model, Switching, Routing).",
    url: "https://www.youtube.com/c/PracticalNetworking",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-network-technician"
  },
  {
    title: "Cisco Packet Tracer (via NetAcad)",
    description: "A powerful network simulation tool. You can sign up for the free 'Getting Started' course to download it.",
    url: "https://www.netacad.com/courses/packet-tracer",
    type: "Practice",
    platform: "Cisco",
    careerId: "junior-network-technician"
  },
  {
    title: "PowerCert Animated Videos",
    description: "Animated explainers that make complex hardware and network concepts easy to understand.",
    url: "https://www.youtube.com/channel/UCitcV7k1XGsU7sY-5bCK50A",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-network-technician"
  },
  {
    title: "NetworkChuck",
    description: "Energetic and accessible videos on networking basics, hacking, and cloud computing.",
    url: "https://www.youtube.com/c/NetworkChuck",
    type: "Video",
    platform: "YouTube",
    careerId: "junior-network-technician"
  },

  // --- Junior Mobile Developer (5) ---
  {
    title: "Android Developers Fundamentals",
    description: "Google's official free course for learning Android development with Kotlin.",
    url: "https://developer.android.com/courses",
    type: "Course",
    platform: "Google",
    careerId: "junior-mobile-developer"
  },
  {
    title: "Hacking with Swift (100 Days of SwiftUI)",
    description: "The best free resource for learning iOS development from scratch.",
    url: "https://www.hackingwithswift.com/100/swiftui",
    type: "Course",
    platform: "Website",
    careerId: "junior-mobile-developer"
  },
  {
    title: "Flutter Documentation & Codelabs",
    description: "Google's UI toolkit for building natively compiled applications for mobile, web, and desktop from a single codebase.",
    url: "https://docs.flutter.dev/get-started/codelab",
    type: "Documentation",
    platform: "Google",
    careerId: "junior-mobile-developer"
  },
  {
    title: "Kodeco (formerly Ray Wenderlich)",
    description: "High-quality tutorials and articles for both iOS and Android development.",
    url: "https://www.kodeco.com/",
    type: "Documentation",
    platform: "Website",
    careerId: "junior-mobile-developer"
  },
  {
    title: "Udacity: Developing Android Apps with Kotlin",
    description: "Free intermediate course built by Google to help you learn best practices.",
    url: "https://www.udacity.com/course/developing-android-apps-with-kotlin--ud9012",
    type: "Course",
    platform: "Udacity",
    careerId: "junior-mobile-developer"
  },

  // --- Cybersecurity Analyst (5) ---
  {
    title: "TryHackMe (Free Tier)",
    description: "Gamified cyber security training. The free rooms cover Linux, Network Fundamentals, and Web Hacking.",
    url: "https://tryhackme.com/",
    type: "Practice",
    platform: "Website",
    careerId: "cybersecurity-analyst"
  },
  {
    title: "PortSwigger Web Security Academy",
    description: "Free, online web security training from the creators of Burp Suite. Essential for web application security.",
    url: "https://portswigger.net/web-security",
    type: "Practice",
    platform: "PortSwigger",
    careerId: "cybersecurity-analyst"
  },
  {
    title: "OverTheWire (Bandit)",
    description: "A wargame to learn Linux command line and security concepts. Hard but incredibly effective.",
    url: "https://overthewire.org/wargames/bandit/",
    type: "Practice",
    platform: "Website",
    careerId: "cybersecurity-analyst"
  },
  {
    title: "Professor Messer's Security+",
    description: "Free video training for the Security+ certification, the baseline for cyber careers.",
    url: "https://www.professormesser.com/security-plus/sy0-601/sy0-601-video-training/",
    type: "Video",
    platform: "Website",
    careerId: "cybersecurity-analyst"
  },
  {
    title: "OWASP Top 10",
    description: "The standard awareness document for developers and web application security. Critical knowledge.",
    url: "https://owasp.org/www-project-top-ten/",
    type: "Documentation",
    platform: "OWASP",
    careerId: "cybersecurity-analyst"
  },

  // --- Technical Support BPO (5) ---
  {
    title: "Call Centre Helper",
    description: "Tips on communication, handling difficult customers, and support metrics.",
    url: "https://www.callcentrehelper.com/",
    type: "Documentation",
    platform: "Website",
    careerId: "technical-support-bpo"
  },
  {
    title: "English Speaking Success",
    description: "YouTube channel focused on improving English fluency, specifically helpful for BPO interviews.",
    url: "https://www.youtube.com/c/EnglishSpeakingSuccess",
    type: "Video",
    platform: "YouTube",
    careerId: "technical-support-bpo"
  },
  {
    title: "HubSpot Academy: Customer Service",
    description: "Free certification course on customer support fundamentals and helping customers succeed.",
    url: "https://academy.hubspot.com/courses/customer-service",
    type: "Course",
    platform: "HubSpot",
    careerId: "technical-support-bpo"
  },
  {
    title: "EF Standard English Test (EF SET)",
    description: "A free online English test to assess your reading and listening skills, similar to what BPOs use.",
    url: "https://www.efset.org/",
    type: "Practice",
    platform: "EF",
    careerId: "technical-support-bpo"
  },
  {
    title: "TypingClub",
    description: "Improve your typing speed and accuracy, a critical skill for chat support and data entry roles.",
    url: "https://www.typingclub.com/",
    type: "Practice",
    platform: "Website",
    careerId: "technical-support-bpo"
  }
];
