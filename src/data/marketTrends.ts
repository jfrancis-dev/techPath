
export interface TrendPoint {
  period: string; // e.g., "2015"
  count: number;  // Estimated job listings (Annual Total)
}

export interface CareerTrend {
  id: string;
  name: string;
  category: 'Development' | 'Support' | 'Infrastructure' | 'Data & QA';
  history: TrendPoint[];
  currentDemand: 'Very High' | 'High' | 'Moderate';
  description: string;
}

export interface MarketInsight {
  title: string;
  summary: string;
  source: string;
  url: string;
  year: string;
  image?: string;
}

// Estimated Annual Job Listings in Philippines (Historical Data + Forecast)
const PERIODS = [
  "2015", "2016", "2017", "2018", "2019", "2020", 
  "2021", "2022", "2023", "2024", "2025", "2026"
];

export const CAREER_TRENDS: CareerTrend[] = [
  {
    id: "technical-support-bpo",
    name: "Tech Support (BPO)",
    category: "Support",
    currentDemand: "Very High",
    description: "The volume king of PH Tech. Consistent massive demand due to the BPO industry, shifting towards specialized SaaS support.",
    history: [
      { period: "2015", count: 18000 }, { period: "2016", count: 20000 }, 
      { period: "2017", count: 22000 }, { period: "2018", count: 24000 }, 
      { period: "2019", count: 26000 }, { period: "2020", count: 23000 }, 
      { period: "2021", count: 28000 }, { period: "2022", count: 32000 }, 
      { period: "2023", count: 34000 }, { period: "2024", count: 35500 }, 
      { period: "2025", count: 37000 }, { period: "2026", count: 39500 }
    ]
  },
  {
    id: "junior-data-analyst",
    name: "Data Analyst",
    category: "Data & QA",
    currentDemand: "Very High",
    description: "Niche in 2015, now essential. The 'AI Era' is driving a massive vertical spike in data roles for 2026.",
    history: [
      { period: "2015", count: 1500 }, { period: "2016", count: 2000 }, 
      { period: "2017", count: 3200 }, { period: "2018", count: 4800 }, 
      { period: "2019", count: 6500 }, { period: "2020", count: 7200 }, 
      { period: "2021", count: 9000 }, { period: "2022", count: 11000 }, 
      { period: "2023", count: 13500 }, { period: "2024", count: 15500 }, 
      { period: "2025", count: 17500 }, { period: "2026", count: 20500 }
    ]
  },
  {
    id: "junior-web-developer",
    name: "Web Developer",
    category: "Development",
    currentDemand: "Very High",
    description: "Exploded post-2020 as every local business went online. React/Next.js demand drives the 2026 forecast.",
    history: [
      { period: "2015", count: 4500 }, { period: "2016", count: 5200 }, 
      { period: "2017", count: 6800 }, { period: "2018", count: 8500 }, 
      { period: "2019", count: 10200 }, { period: "2020", count: 9800 }, 
      { period: "2021", count: 12500 }, { period: "2022", count: 14200 }, 
      { period: "2023", count: 15800 }, { period: "2024", count: 16500 }, 
      { period: "2025", count: 17800 }, { period: "2026", count: 19500 }
    ]
  },
  {
    id: "it-support-specialist",
    name: "IT Support Specialist",
    category: "Support",
    currentDemand: "Very High",
    description: "The backbone of operations. Steady growth tracking with new office openings and hybrid work setups.",
    history: [
      { period: "2015", count: 8500 }, { period: "2016", count: 9200 }, 
      { period: "2017", count: 9800 }, { period: "2018", count: 10500 }, 
      { period: "2019", count: 11200 }, { period: "2020", count: 10800 }, 
      { period: "2021", count: 12000 }, { period: "2022", count: 13500 }, 
      { period: "2023", count: 14200 }, { period: "2024", count: 15000 }, 
      { period: "2025", count: 15800 }, { period: "2026", count: 16800 }
    ]
  },
  {
    id: "software-engineer",
    name: "Software Engineer",
    category: "Development",
    currentDemand: "High",
    description: "High-value enterprise roles. Slower volume growth than Web Dev, but extremely stable and high paying.",
    history: [
      { period: "2015", count: 5500 }, { period: "2016", count: 6000 }, 
      { period: "2017", count: 6500 }, { period: "2018", count: 7200 }, 
      { period: "2019", count: 7800 }, { period: "2020", count: 7500 }, 
      { period: "2021", count: 8500 }, { period: "2022", count: 9500 }, 
      { period: "2023", count: 10500 }, { period: "2024", count: 11500 }, 
      { period: "2025", count: 12500 }, { period: "2026", count: 13800 }
    ]
  },
  {
    id: "junior-qa-tester",
    name: "QA Tester / Engineer",
    category: "Data & QA",
    currentDemand: "High",
    description: "Shifted from manual testing to automation. Volume is increasing as companies prioritize software quality.",
    history: [
      { period: "2015", count: 3000 }, { period: "2016", count: 3500 }, 
      { period: "2017", count: 4200 }, { period: "2018", count: 5500 }, 
      { period: "2019", count: 6800 }, { period: "2020", count: 7000 }, 
      { period: "2021", count: 8500 }, { period: "2022", count: 9800 }, 
      { period: "2023", count: 10800 }, { period: "2024", count: 11500 }, 
      { period: "2025", count: 12200 }, { period: "2026", count: 13500 }
    ]
  },
  {
    id: "cybersecurity-analyst",
    name: "Cybersecurity Analyst",
    category: "Infrastructure",
    currentDemand: "High",
    description: "The fastest percentage grower. From a niche role in 2015 to a top priority in 2026 due to compliance.",
    history: [
      { period: "2015", count: 500 },  { period: "2016", count: 800 }, 
      { period: "2017", count: 1200 }, { period: "2018", count: 1800 }, 
      { period: "2019", count: 2500 }, { period: "2020", count: 3200 }, 
      { period: "2021", count: 4500 }, { period: "2022", count: 6000 }, 
      { period: "2023", count: 7800 }, { period: "2024", count: 9500 }, 
      { period: "2025", count: 11000 }, { period: "2026", count: 13200 }
    ]
  },
  {
    id: "junior-mobile-developer",
    name: "Mobile Developer",
    category: "Development",
    currentDemand: "Moderate",
    description: "Steady growth driven by the app economy. React Native and Flutter have consolidated demand.",
    history: [
      { period: "2015", count: 2500 }, { period: "2016", count: 3200 }, 
      { period: "2017", count: 4500 }, { period: "2018", count: 5800 }, 
      { period: "2019", count: 6500 }, { period: "2020", count: 6200 }, 
      { period: "2021", count: 6800 }, { period: "2022", count: 7500 }, 
      { period: "2023", count: 8200 }, { period: "2024", count: 8800 }, 
      { period: "2025", count: 9200 }, { period: "2026", count: 9900 }
    ]
  },
  {
    id: "junior-network-technician",
    name: "Network Technician",
    category: "Infrastructure",
    currentDemand: "Moderate",
    description: "Infrastructure is critical. Fiber expansion and 5G rollouts in PH keep this role steady.",
    history: [
      { period: "2015", count: 3500 }, { period: "2016", count: 3800 }, 
      { period: "2017", count: 4200 }, { period: "2018", count: 4500 }, 
      { period: "2019", count: 4800 }, { period: "2020", count: 4500 }, 
      { period: "2021", count: 5200 }, { period: "2022", count: 5800 }, 
      { period: "2023", count: 6500 }, { period: "2024", count: 7200 }, 
      { period: "2025", count: 7800 }, { period: "2026", count: 8500 }
    ]
  }
];

export const INSIGHTS: MarketInsight[] = [
  {
    title: "PH Tech Jobs & Salary",
    year: "Latest Report",
    summary: "TTEC highlights the most in-demand roles in the Philippines, including Data Analysts and DevOps, with competitive salary benchmarks.",
    source: "TTEC Jobs",
    url: "https://www.ttecjobs.com/en/it-and-tech-jobs-in-the-philippines-most-in-demand-roles-and-salary-expectations",
    image:"src/assets/1.jpeg"
  },
  {
    title: "DICT: 8M Digital Jobs",
    year: "Gov Projection",
    summary: "The DICT targets 8 million digital jobs by 2028, emphasizing the massive national push for digital upskilling and tech talent.",
    source: "PNA / DICT",
    url: "https://www.pna.gov.ph/articles/1255056",
    image:"src/assets/2.jpg"
  },
  {
    title: "Top 20 IT Companies",
    year: "Industry List",
    summary: "A comprehensive list of the leading IT employers in the Philippines, ranging from global consulting firms to local tech giants.",
    source: "CloudConsole PH",
    url: "https://cloudconsole.ph/top-it-companies-in-the-philippines/",
    image:"src/assets/3.webp" 
  },
  {
    title: "ICT Market Overview",
    year: "Trade Guide",
    summary: "Official U.S. International Trade Administration guide on the Philippines' ICT sector, covering software services and BPO growth.",
    source: "Trade.gov",
    url: "https://www.trade.gov/country-commercial-guides/philippines-information-and-communications-technology",
    image:"src/assets/4.jpg"
  },
  {
    title: "PH Tech Startup Map",
    year: "Ecosystem Report",
    summary: "Endeavor's extensive mapping of the Philippine tech ecosystem, highlighting the rapid growth of fintech, e-commerce, and digital entrepreneurship.",
    source: "Endeavor",
    url: "https://endeavor.org/stories/philippinetechmap/",
    image:"src/assets/5.png"
  },
  {
    title: "10 Emerging Tech Trends",
    year: "Future Outlook",
    summary: "OED's analysis of upcoming technology waves in the Philippines, including AI adoption, cloud computing, and digital transformation trends.",
    source: "OED / AMA",
    url: "https://oed.com.ph/emerging-tech-trends-philippines/",
    image:"src/assets/6.avif"
  }
];
