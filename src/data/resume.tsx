import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Yernur Kuandykov",
  initials: "YK",
  url: "https://yourwebsite.com",
  location: "Hong Kong SAR",
  locationLink: "https://www.google.com/maps/place/Hong+Kong",
  description:
    "Data Science undergraduate at Lingnan University — building AI-driven solutions across research, fintech, and healthcare.",
  summary:
    "I was born in a small city called Kulsary in Kazakhstan. Graduated from the top math school in Kazakhstan. Ranked top 1% nationally. Passionate about AI, building products, and problem-solving.",
  avatarUrl: "/IMG_2482.jpg",

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],

  contact: {
    email: "yernurkuandykov@gmail.com",
    tel: "+852-93522600",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yrnrkv",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/yernur-kuandykov/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:yernurkuandykov@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  education: [
    {
      school: "Lingnan University",
      href: "https://www.ln.edu.hk/",
      degree: "BSc in Data Science",
      logoUrl: "/university-logo.png",
      start: "Sep 2023",
      end: "May 2027",
      location: "Hong Kong SAR",
    },
    {
      school: "Peking University",
      href: "https://www.pku.edu.cn/",
      degree: "Summer Exchange — Financial Engineering",
      logoUrl: "/university-logo.png",
      start: "Jun 2024",
      end: "Jul 2024",
      location: "Beijing, China",
    },
  ],

  technicalExperience: [
    {
      company: "StarryCraze Limited",
      href: "https://starrycraze.com",
      badges: [],
      location: "Hong Kong SAR",
      title: "AI Engineer Intern",
      logoUrl: "/company-logo.png",
      start: "Feb 2026",
      end: "Present",
      bullets: [
        "Developed embedding-based semantic search across 50,000+ entertainment records, boosting content retrieval relevance by 55%.",
        "Fine-tuned open-source language models on domain-specific entertainment datasets, improving intent classification accuracy by 32% and reducing irrelevant responses by 45%.",
        "Built and deployed a Telegram chatbot with multi-turn conversational memory using LangChain and a vector store (FAISS/Pinecone), cutting average query response time to under 1.5 seconds.",
      ],
    },
    {
      company: "Lingnan University",
      href: "https://www.ln.edu.hk/",
      badges: [],
      location: "Hong Kong SAR",
      title: "Research Assistant",
      logoUrl: "/university-logo.png",
      start: "Dec 2025",
      end: "Present",
      bullets: [
        "Architected multi-agent agentic AI system with LangGraph to disambiguate QA tasks, implementing Condition Architect and Verifier agents that dynamically identify constraints and validate citation relevance—reducing hallucination rates by targeted 11-20% per CondAmbigQA framework.",
        "Designed dropout prediction pipeline leveraging MOOCCubeX (10,000+ student records) using early behavioral and knowledge acquisition signals.",
        "Prototyped end-to-end agentic loop enabling multi-agent negotiation of query interpretations, advancing beyond static RAG frameworks to handle conditional ambiguity in educational QA scenarios.",
      ],
    },
    {
      company: "Hong Kong Aircraft Engineering Co.",
      href: "https://www.haeco.com/",
      badges: [],
      location: "Hong Kong SAR",
      title: "Data Analyst Intern",
      logoUrl: "/company-logo.png",
      start: "Jun 2025",
      end: "Aug 2025",
      bullets: [
        "Built a Qualification Management Platform in Excel Power Query + Power BI consolidating training and licence records for 1,500 mechanics and engineers, giving line managers real-time compliance dashboards.",
        "Automated data-merging/cleaning pipelines, cutting manual spreadsheet effort by 70% and raising data accuracy to 99%.",
        "Implemented proactive DAX alerts for expiring approvals, lowering last-minute compliance renewals by 40% and improving operational readiness.",
      ],
    },
    {
      company: "O2EZ Limited",
      href: "#",
      badges: [],
      location: "Hong Kong SAR",
      title: "Data Scientist Intern",
      logoUrl: "/company-logo.png",
      start: "Jun 2024",
      end: "Aug 2024",
      bullets: [
        "Prototyped ML-driven MVP using AWS SageMaker, reducing deployment time by 30% (4 weeks) and securing client approval for IBS product launch.",
        "Built predictive models for supply chain and inventory, cutting operational costs by 40% (HKD 50K savings) using Python (Pandas, Scikit-learn).",
        "Boosted model accuracy by 25% for 1TB+ datasets via advanced feature engineering, enabling 10% faster data-driven decisions.",
      ],
    },
    {
      company: "Istark AI Limited",
      href: "#",
      badges: [],
      location: "Hong Kong SAR",
      title: "Software Developer Intern",
      logoUrl: "/company-logo.png",
      start: "Mar 2024",
      end: "Apr 2024",
      bullets: [
        "Automated data cleaning of 50,000+ CAD STEP files using PyTorch and OpenCV, ensuring 99.7% data integrity and saving 100+ hours in manual AI training prep.",
        "Co-built text-to-CAD generative AI using Transformer-based models, reducing engineering design time by 60% (200 hours/month).",
        "Delivered stable AIGC modules within Agile sprints, debugging 15+ edge cases with 6 developers to improve system reliability for 6 engineering teams.",
      ],
    },
    {
      company: "Lingnan University",
      href: "https://www.ln.edu.hk/",
      badges: [],
      location: "Hong Kong SAR",
      title: "Research Assistant",
      logoUrl: "/university-logo.png",
      start: "Oct 2023",
      end: "Jan 2024",
      bullets: [
        "Curated 80+ scholarly posters on Azure VM (Linux), achieving 92% summarization accuracy (ROUGE-L), saving researchers 50+ hours of manual review.",
        "Optimized GPT-3.5-based academic summarizer, reducing latency by 25% (2 seconds per query) and enhancing experience for 100+ academic users.",
      ],
    },
  ],

  projects: [
    {
      title: "Pure Aura AI",
      href: "https://github.com/saya-zhandev/PureAura-AI",
      dates: "Jan 2026 – Present",
      active: true,
      description:
        "AI-Powered Indoor Air Quality Protection for subdivided unit residents. Architected ML pipeline for hyperlocal air quality risk prediction using Random Forest models, fine-tuned with Hong Kong EPIC air quality APIs to calculate real-time Personalized Risk Index (PRI).",
      technologies: ["Python", "Random Forest", "XGBoost", "LSTM", "SHAP", "LIME", "Next.js"],
      links: [
        {
          type: "Source",
          href: "https://github.com/saya-zhandev/PureAura-AI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "FinQuest",
      href: "https://github.com/yrnrkv/finquest",
      dates: "Aug 2025 – Present",
      active: true,
      description:
        "Gamified AI-Powered Financial Education Platform. Full-stack app with Next.js 16 + React 19, AWS Aurora PostgreSQL, and Polygon blockchain for NFT certificate minting. Achieved Top 20 teams globally in Draper University competition (100K HKD funding).",
      technologies: ["Next.js", "React", "AWS Aurora", "PostgreSQL", "Polygon", "Blockchain", "Tailwind CSS"],
      links: [
        {
          type: "Source",
          href: "https://github.com/yrnrkv/finquest",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Multi-LLM System",
      href: "https://github.com/yrnrkv/multi-llm-system",
      dates: "Sep 2025 – Dec 2025",
      active: false,
      description:
        "Accessible AI Model Selection for Non-Technical Users. Simple, accessible multi-LLM framework enabling elderly, disabled, and non-technical users to discover and leverage the most suitable AI model for their needs without technical expertise. IIF Lingnan Funding — 30K HKD.",
      technologies: ["Python", "LangChain", "LLMs", "Streamlit"],
      links: [
        {
          type: "Source",
          href: "https://github.com/yrnrkv/multi-llm-system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "CareNest",
      href: "https://github.com/yrnrkv/CareNest",
      dates: "Jan 2025 – May 2025",
      active: false,
      description:
        "AI-Powered Baby Incubator Monitoring. End-to-end scripts for data generation, feature engineering, and failure-mode classification with Random Forest (95% accuracy) alongside CNN-LSTM hybrid. Built Isolation Forest anomaly detector on time-series sensor streams.",
      technologies: ["Python", "Random Forest", "CNN-LSTM", "Isolation Forest", "NumPy", "Matplotlib"],
      links: [
        {
          type: "Source",
          href: "https://github.com/yrnrkv/CareNest",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Video",
          href: "https://www.youtube.com/watch?v=UfDwtlJGAL4",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],

  awards: [
    {
      title: "International Blockchain Olympiad 2024",
      description: "Merit Award — Inholland University of Applied Sciences",
      date: "Nov 2023",
    },
    {
      title: "PwC Capture The Flag Hong Kong",
      description: "Winning Award",
      date: "Oct 2023",
    },
    {
      title: "AP Scholar Award with Honor",
      description: "AP Calculus BC, Physics C, Computer Science A, Statistics",
      date: "Jul 2023",
    },
    {
      title: "National Finance and Economics Olympiad",
      description: "Bronze Medal — AIFC",
      date: "Jun 2022",
    },
    {
      title: "National Natural Sciences and Math Junior Olympiad",
      description: "Gold Medal, Top 1% — Kazakhstan",
      date: "Apr 2020",
    },
  ],

  skills: [
    {
      category: "Programming Languages & Frameworks",
      items: "Python (NumPy, Pandas, Matplotlib, Seaborn, PYMC3, TensorFlow, Keras, Scikit-Learn, OpenCV, BeautifulSoup), PyTorch, R, SQL (MySQL, Google BigQuery), HTML, CSS",
    },
    {
      category: "AI & Machine Learning",
      items: "Logistic Regression, XGBoost, Random Forests, SVM, CNNs, NLP (spaCy, LangChain), Bayesian Modeling, Time Series (ARIMA, Dickey-Fuller)",
    },
    {
      category: "Development Tools",
      items: "Git, Docker, Jupyter Notebooks, GitHub, GitLab, Google Colab, Streamlit",
    },
    {
      category: "Data Management & Visualization",
      items: "Excel (Pivot Tables, Macros), Tableau, PowerBI, Vega-Lite (JS), DOMO, Salesforce, Azure",
    },
    {
      category: "Cloud Platforms",
      items: "AWS, Google Cloud (BigQuery, Cloud Storage, ML APIs)",
    },
    {
      category: "Big Data & Databases",
      items: "Hadoop, Spark, SQL Databases, MongoDB",
    },
    {
      category: "Soft Skills",
      items: "Leadership, Communication, Adaptability, Work Ethic, Emotional Intelligence",
    },
  ],
} as const;
