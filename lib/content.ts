import type { PortfolioContent } from "@/types/portfolio";

export const portfolioContent: PortfolioContent = {
  profile: {
    name: "Jatin Gupta",
    role: "Aspiring Data Analyst and BI Engineer",
    tagline: "Final-year B.Tech (ECE) student turning business questions into clear, actionable insights.",
    location: "New Delhi, India",
    availability: "Actively seeking entry-level Data Analytics and Business Intelligence roles in 2026",
    email: "jatinengineer4@gmail.com",
    bio: "Analytical and detail-oriented, with hands-on experience in data analysis, SQL querying, KPI reporting, and business-focused storytelling.",
    avatar: "/profile-photo.png",
    resumeUrl: "/Resume.pdf",
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com/in/jatingupta4" },
      { label: "GitHub", href: "https://github.com/Jatin04070" },
      { label: "Call", href: "tel:+919315506463" }
    ]
  },
  about: [
    "I enjoy breaking down complex business requirements into analytical workflows that teams can use for faster and better decisions.",
    "During my Data Analyst internship at Beta Soft Technology, I cleaned and preprocessed structured datasets, wrote SQL queries for reporting, and ran exploratory data analysis to uncover trends and operational insights.",
    "I am focused on building a strong career in analytics and BI, combining SQL, Python, and stakeholder communication to turn raw data into practical outcomes."
  ],
  experience: [
    {
      role: "Data Analyst Intern",
      company: "Beta Soft Technology (BST)",
      duration: "Sep 2024 - Nov 2024",
      location: "New Delhi, India",
      summary: "Supported reporting workflows through data cleaning, SQL analysis, documentation, and stakeholder-aligned tasks during a hands-on analytics internship.",
      image: "/project-3.svg",
      href: "https://linkedin.com/in/jatingupta4",
      tools: ["Python", "SQL", "EDA", "Reporting", "Documentation"],
      highlights: [
        "Performed data cleaning and preprocessing on structured datasets using Python and SQL.",
        "Wrote SQL queries using JOIN, GROUP BY, and aggregate functions for reporting needs.",
        "Conducted exploratory data analysis to identify trends, patterns, and operational insights."
      ]
    }
  ],
  projects: [
    {
      title: "Business Intelligence Sales Dashboard",
      summary: "Built an interactive dashboard to monitor revenue, orders, AOV, and customer trends with SQL-backed KPIs.",
      image: "/project-1.svg",
      href: "https://github.com/Jatin04070/bi-sales-dashboard",
      stack: ["Python", "SQL", "SQLite", "Pandas", "Plotly", "Streamlit"],
      impact: "Modeled 5,000+ transactions and implemented month-over-month and regional performance analysis."
    },
    {
      title: "Customer Churn Prediction Model",
      summary: "Developed a machine learning pipeline to identify customers likely to discontinue services.",
      image: "/project-2.svg",
      href: "https://github.com/Jatin04070/Churn-prediction-model",
      stack: ["Python", "Pandas", "scikit-learn", "SQL"],
      impact: "Compared Logistic Regression and Random Forest models using train-test split and confusion matrix evaluation."
    },
    {
      title: "HireLens | Job Market Skill Gap Analyzer",
      summary: "Built a job market analytics project that maps analyst and BI hiring demand against my current skill profile.",
      image: "/project-4.svg",
      href: "/projects/hirelens",
      stack: ["Python", "SQL", "SQLite", "HTML", "CSS", "JavaScript"],
      impact: "Analyzed 180 job postings to identify top skills, best-fit roles, city opportunity clusters, and a 3-month upskilling roadmap."
    }
  ],
  skills: [
    { category: "Programming", items: ["Python", "SQL", "Object-Oriented Programming (OOP)"] },
    { category: "Data and BI", items: ["Exploratory Data Analysis (EDA)", "KPI Reporting", "MySQL", "SQLite"] },
    { category: "Tools and Workflow", items: ["Git", "Jupyter Notebook", "VS Code", "Agile Methodology", "Stakeholder Communication"] }
  ],
  contactIntro:
    "If your team is hiring for Data Analytics or BI, I would be glad to contribute with structured analysis and reliable reporting."
};

