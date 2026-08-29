export interface Education {
  institution: string;
  university: string;
  degree: string;
  location: string;
  period: string;
  logo: string;
  campusImage: string;
  ramanujanBlockImage: string;
  coreCoursework: string[];
  certificationsSummary: string[];
  portfolioSummary: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  resumeEmail: string;
  phone: string;
  location: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  twitter?: string;
  availability?: string;
  bio: string;
  resumeSummary: string;
  stats: { label: string; value: string }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: 'Quant & AI' | 'Systems & Engineering' | 'Forecasting & ML' | 'Data Analytics' | 'Fixed Income & Bonds' | 'FX & Trading Systems' | 'Macro & Commodities';
  featured: boolean;
  organization: string;
  date: string;
  summary: string;
  description: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  codeUrl?: string;
  demoUrl?: string;
  credentialUrl?: string;
  isPrivate?: boolean;
  accessNote?: string;
  authorCommits?: { hash: string; message: string; date: string }[];
  architecturePoints: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  duration?: string;
  role: string;
  skills: string[];
  description: string;
  badge: string;
  credentialId?: string;
  verificationUrl?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  icon: string;
  skills: { name: string; level: number; note?: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
}

export interface GitHubRepo {
  name: string;
  repoUrl: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  updated: string;
  branch: string;
  tags: string[];
  isPrivate?: boolean;
  accessNote?: string;
}

export const PERSONAL_INFO: PersonalInfo = {
  name: "Abhimanyu Rai",
  title: "AI/ML Engineer · Data & Quantitative Analyst",
  email: "abhimanyurai.quant@gmail.com",
  resumeEmail: "abhiabha6@gmail.com",
  phone: "+91 89718 43189",
  location: "Karnataka, India",
  github: "https://github.com/Abhimanyu2314",
  githubUsername: "Abhimanyu2314",
  linkedin: "https://linkedin.com/in/abhimanyu-rai-119b4a315",
  twitter: "https://twitter.com",
  availability: "Available for AI/ML & Quantitative Engineering Roles",
  bio: "Quantitative finance researcher and machine learning engineer specializing in dynamic graph neural networks (TGAT-MoE), Bayesian Markov-switching state-space models, cross-sectional factor ranking engines (Alpha Foundry Titan), fixed-income sensitivity analytics (Bond Risk Lab), and high-throughput financial streaming services under Tier-1 institutional rigor.",
  resumeSummary: "AI/ML Engineer and Data Analyst with extensive experience developing scalable machine learning architectures, automated ETL pipelines, and interactive analytics systems. Proven record across technical internships implementing gradient-boosted ensembles, low-latency containerized microservices, and executive KPI dashboards to transform complex datasets into high-impact operational intelligence.",
  stats: [
    { label: "Institutional Projects", value: "15+" },
    { label: "Public Repositories", value: "9" },
    { label: "Private Enterprise Repos", value: "6" },
    { label: "Verified Credentials", value: "11" },
    { label: "Mean Rank IC", value: "0.9417" },
    { label: "Active Strategy CAGR", value: "36.19%" },
    { label: "Deflated Sharpe (DSR)", value: "100%" },
    { label: "SEBI Compliance Lineage", value: "Level 8" },
  ]
};

export const EDUCATION: Education = {
  institution: "NMAM Institute of Technology (NMAMIT)",
  university: "Nitte (Deemed to be University)",
  degree: "B.Tech in Information Science & Engineering",
  location: "Nitte, Karkala, Karnataka, India",
  period: "2023 – 2027",
  logo: "/nmamit_logo.png",
  campusImage: "/nmamit_campus_main.png",
  ramanujanBlockImage: "/nmamit_ramanujan_block.png",
  coreCoursework: [
    "Machine Learning & Deep Neural Networks",
    "Probability & Stochastic Modeling",
    "Linear Algebra & Multivariate Optimization",
    "Data Structures & Algorithmic Complexity",
    "Time-Series & Quantitative Signal Analysis",
    "Database Management Systems & SQL",
    "Operating Systems & Distributed Architecture",
    "Computer Networks & High-Throughput I/O"
  ],
  certificationsSummary: [
    "JPMorgan Chase & Co. Quantitative Research Simulation",
    "Goldman Sachs Software Engineering Simulation",
    "SmartED Machine Learning Specialization",
    "Unified Mentor Data Analytics Internship",
    "ZeTheta Quantitative Modeling & Factor Engineering",
    "HackerRank Verified Python & Algorithms"
  ],
  portfolioSummary: "15+ version-controlled repositories and institutional IP systems covering deep learning architectures, Bayesian regime engines, factor ranking terminals, and enterprise logistics analytics."
};

export const PROJECTS: Project[] = [
  {
    id: "alpha-foundry-titan",
    title: "Alpha Foundry Titan & Nifty 500 Conviction Terminal",
    subtitle: "Cross-sectional factor ranking, Champion-Challenger auditing & real-time alpha telemetry",
    role: "Lead Quantitative Engineer / Contributor",
    category: "Quant & AI",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/Cross-Sectional-Ranking-Engine",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository (ZeTheta Algorithms). Core factor pipelines and web terminal authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "7d523c7", message: "feat: Alpha Foundry Titan Cross-Sectional Ranking Engine (R, aws, docs, src)", date: "Last month" },
      { hash: "16781fe", message: "feat: Upgrade Nifty 500 Stock Conviction Terminal with 100+ authentic metrics", date: "Last month" },
      { hash: "9c0a3ca", message: "feat: Upgrade Model Lab Champion-Challenger promotion gate audit", date: "Last month" },
      { hash: "dd71159", message: "feat: Upgrade Market Stress-Test Command Center baseline metrics", date: "Last month" },
      { hash: "06b0573", message: "feat: Submission Ready - Clean Bug-Free Engine & Automated Test Suite", date: "Last month" },
      { hash: "6c4d6a9", message: "style: Upgrade Dashboard Cumulative Alpha Chart & Telemetry Card Layout", date: "Last month" }
    ],
    summary: "Institutional quantitative analytics platform bridging high-frequency cross-sectional factor pipelines with an interactive Market Stress-Test Command Center across the Nifty 500 universe.",
    description: "Alpha Foundry Titan is a multi-asset quantitative analytics and strategy optimization platform. It bridges high-frequency factor calculation pipelines with an interactive Market Stress-Test Command Center, allowing quants and traders to evaluate multi-factor conviction metrics across 100+ stock parameters in real-time.",
    tags: ["Python", "JavaScript", "AWS Cloud", "R", "Quant Analytics", "Nifty 500", "IaC", "Factor Ranking"],
    metrics: [
      { label: "Universe Screened", value: "Nifty 500" },
      { label: "Factor Parameters", value: "100+ Metrics" },
      { label: "Model Gate", value: "Champion-Challenger" }
    ],
    architecturePoints: [
      "Alpha Foundry Titan Engine: Scalable cross-sectional factor scoring and mathematical signal transformation.",
      "Nifty 500 Stock Conviction Terminal: Multi-factor valuation and momentum ranking across 100+ stock parameters.",
      "Model Lab (Champion-Challenger Gate): Automated audit system to benchmark challenger models against historical champions before promotion.",
      "Market Stress-Test Command Center: Interactive web dashboard to simulate extreme market volatility and systemic shocks.",
      "AWS Integration & Automated Exports: Cloud-ready serverless execution supporting automated Excel and CSV dumps."
    ]
  },
  {
    id: "temporal-graph-sector-rotation",
    title: "Sector Compass: Temporal Graph Sector Rotation Network (TGAT-MoE v2.1)",
    subtitle: "Audit-defensible, edge-explainable temporal graph sector rotation across 14 NSE Indices",
    role: "Quantitative Data Science Intern / Contributor",
    category: "Quant & AI",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/Project-1B-Temporal-Graph-Sector-Rotation-Network",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository. Core TGAT-MoE architecture and 3D Canvas visualizer authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "a0c6d39", message: "Docs: Add comprehensive institutional README with metrics, mermaid architecture & SEBI compliance", date: "Last month" },
      { hash: "e119028", message: "Initial commit: Sector Compass Temporal Graph Sector Rotation Network (web_app, r_validation, reports, excel)", date: "Last month" }
    ],
    summary: "Conditioning on market regime shifts across 14 major NSE Sectoral Indices using learnable Bochner Fourier time encodings and Regime Mixture-of-Experts (RegimeMoE).",
    description: "Traditional sector rotation models rely on static correlation matrices that fail during market shocks. TGAT-MoE v2.1 introduces dynamic spatio-temporal graph attention with Bochner time encodings and Bayesian regime mixture-of-experts, delivering superior rank information coefficients.",
    tags: ["PyTorch Geometric", "Temporal GAT", "RegimeMoE", "Three.js 3D", "Split-Conformal UQ", "SEBI Level 8", "R Validation"],
    metrics: [
      { label: "Mean Rank IC", value: "0.9417 (±0.04)" },
      { label: "ICIR", value: "22.94" },
      { label: "Strategy CAGR", value: "36.19%" },
      { label: "Deflated Sharpe", value: "100.0% (p<0.01)" }
    ],
    architecturePoints: [
      "Temporal Graph Attention (TGAT) with learnable Bochner Fourier time encodings cos(t·w+b).",
      "Regime Mixture-of-Experts (RegimeMoE) gating specialized GNN experts for Expansion, Neutral, and Crisis regimes.",
      "Split-Conformal Prediction candidate sets ensuring 91.2% distribution-free coverage of outperforming sectors.",
      "Interactive 3D Web Terminal (Three.js / Canvas) with 14x14 dynamic correlation matrix modal.",
      "SEBI Level 8 Model Risk & Governance lineage store with immutable SHA-256 decision hashes."
    ]
  },
  {
    id: "bayesian-regime-detection-engine",
    title: "Bayesian Market Regime Engine & Quantitative Terminal",
    subtitle: "Monte Carlo Dropout Deep Learning, Risk Parity & Geometric Brownian Motion Forecasting",
    role: "Lead Quantitative Engineer / Author",
    category: "Quant & AI",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Jun 2026 - Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/Bayesian-Regime-Detection-Engine-for-Equity-Direction-Forecasting",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository. Core Bayesian DL engine, Next.js UI, and submission report authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "78e04a5", message: "Update dashboard features and animations (Next.js, Tailwind, Framer Motion)", date: "Last month" },
      { hash: "9f320c9", message: "Add files via upload (Bayesian_Regime_Detection_Engine_Final_Submission.pdf)", date: "Last month" },
      { hash: "352c201", message: "Update README.md with mathematical formulations & architectures", date: "Last month" },
      { hash: "f8eb9c2", message: "Initial commit from Create Next App with AGENTS.md, CLAUDE.md", date: "Last month" }
    ],
    summary: "Combines Bayesian Deep Learning with Monte Carlo Dropout (T=100) for regime uncertainty quantification, Risk Parity asset allocation, GBM price cone simulations, and zero-cash rebalance execution tickets.",
    description: "Designed a high-conviction quantitative platform using Monte Carlo Dropout to extract full posterior predictive distributions across 5 macro regimes. Integrates an Explainable AI (XAI) feature panel, non-parametric 95% Daily VaR / CVaR risk tearsheets, and an automated rebalance ticket generator.",
    tags: ["Bayesian Deep Learning", "Monte Carlo Dropout", "Risk Parity", "GBM SDEs", "Next.js", "FastAPI", "XAI"],
    metrics: [
      { label: "MC Stochastic Passes", value: "T = 100" },
      { label: "Regime Resolution", value: "5-Tier (Risk-On/Off)" },
      { label: "Non-Parametric VaR", value: "95% Daily & CVaR" }
    ],
    architecturePoints: [
      "Epistemic Uncertainty Quantification via Monte Carlo Dropout across 100 test-time stochastic passes.",
      "Explainable AI (XAI) Panel exposing real-time feature drivers (10-day S&P momentum delta, 5-day VIX trend).",
      "Inverse Volatility Risk Parity equalizing asset risk contribution across multi-asset portfolios.",
      "Stochastic GBM cone simulating 1,000 independent price paths over a 30-day forward horizon.",
      "Active Rebalance Drift engine generating zero-cash BUY/SELL/HOLD fractional share tickets."
    ]
  },
  {
    id: "bond-risk-lab-neon-terminal",
    title: "Bond Risk Lab: Neon Risk Terminal",
    subtitle: "Fixed-income pricing, duration/convexity, DV01 & scenario yield curve stress testing",
    role: "Quantitative Fixed-Income Engineer",
    category: "Fixed Income & Bonds",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Jun 2026 - Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/Bond-Risk-Lab-Neon-Risk-Terminal",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository. Core bond pricing engine, neon terminal, and analytical report authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "ed8350a", message: "Update README.md (Comprehensive financial models & quick start guide)", date: "Last month" },
      { hash: "4099ee5", message: "Add files via upload (project 1B quantitative engines & risk modules)", date: "2 months ago" },
      { hash: "963ea0f", message: "Add files via upload (Bond_Risk_Lab_Professional_Submission_Report.pdf)", date: "2 months ago" },
      { hash: "42c3816", message: "Add files via upload (requirements.txt environment dependencies)", date: "Last month" }
    ],
    summary: "High-performance fixed-income risk engine delivering real-time bond pricing, Macaulay/Modified duration, convexity, DV01, and scenario yield curve stress testing.",
    description: "Bond Risk Lab (Neon Risk Terminal) is an institutional fixed-income workspace engineered for risk managers and portfolio strategists. Features real-time bond pricing, duration/convexity calculation, Dollar Value of a Basis Point (DV01), and interactive yield curve shocks delivered through a high-contrast terminal UI.",
    tags: ["Fixed Income", "Bond Pricing", "Duration & Convexity", "DV01", "Yield Curve Shocks", "Python", "Risk Analytics"],
    metrics: [
      { label: "Yield Shocks", value: "Parallel / Twist / Butterfly" },
      { label: "DV01 Precision", value: "4 Decimals" },
      { label: "Report Artifact", value: "Submission PDF" }
    ],
    architecturePoints: [
      "Exact Bond Price, Yield to Maturity (YTM), Macaulay Duration, Modified Duration, and Convexity calculations.",
      "Yield curve shift simulations: Parallel Shifts, Curve Steepening, Flattening, and Butterfly Shocks.",
      "Multi-asset bond portfolio risk management with Dollar Value of a Basis Point (DV01) and Value-at-Risk (VaR).",
      "High-contrast neon dark terminal interface engineered for analytical speed and navigation.",
      "Complete professional methodology and analytical submission report included."
    ]
  },
  {
    id: "ai-forex-trading-signal-agent",
    title: "AI Forex Trading Signal Agent & Live Dashboard",
    subtitle: "Autonomous multi-pair FX signal generator with technical indicators & smoke validation",
    role: "Quantitative Trading & ML Engineer",
    category: "FX & Trading Systems",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Jul 2026 - Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/AI-Forex-Trading-Signal-Agent",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository. Core Forex ML pipelines, launch scripts, and technical report authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "bdc9828", message: "Update README.md (End-to-end algorithmic trading platform)", date: "Last month" },
      { hash: "ee01d10", message: "Add files via upload (project1C core application directory, src, data, tests)", date: "2 months ago" },
      { hash: "0bb7059", message: "Add files via upload (documentation 1c.pdf technical report)", date: "2 months ago" }
    ],
    summary: "Autonomous AI-driven quantitative trading platform analyzing real-time and historical foreign exchange market feeds to output probabilistic BUY, SELL, and HOLD signals.",
    description: "The AI Forex Trading Signal Agent combines machine learning classifiers with traditional technical analysis indicators (RSI, MACD, Bollinger Bands, Moving Averages) to provide quantitative traders with real-time insight, automated backtesting, and risk-adjusted position recommendations.",
    tags: ["Forex Trading", "Machine Learning", "Technical Indicators", "Automated Testing", "Python", "FastAPI / App.py"],
    metrics: [
      { label: "FX Pairs Analyzed", value: "14 Majors" },
      { label: "Signal Types", value: "Probabilistic BUY/SELL/HOLD" },
      { label: "Deployment", value: "One-Click .bat / .sh" }
    ],
    architecturePoints: [
      "AI Signal Generation Engine trained on multi-pair FX price action and volatility indicators.",
      "Interactive Analytics Dashboard (app.py) for live feed monitoring and performance visualization.",
      "One-click startup scripts for Windows (.bat) and Linux/macOS (.sh) environments.",
      "Automated smoke testing (smoke_test.py) and unit test suite ensuring pre-deployment system stability.",
      "Comprehensive architectural documentation in documentation 1c.pdf."
    ]
  },
  {
    id: "commodity-price-forecasting-agent",
    title: "Commodity Price Forecasting & Risk Analytics System",
    subtitle: "Multi-horizon time-series forecasting, GARCH(1,1) volatility & Model Benchmarking Arena",
    role: "Quantitative Data Analyst",
    category: "Macro & Commodities",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited (ZethetaIntern)",
    date: "Jul 2026 - Aug 2026",
    codeUrl: "https://github.com/ZethetaIntern/Data-Analyst-Commodity-Price-Forecasting-Agent",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise Repository. Core forecasting pipelines, model arena, and specification document authored by Abhimanyu2314.",
    authorCommits: [
      { hash: "fec81cd", message: "Update README.md (Multi-horizon forecasting & mathematical framework)", date: "Last month" },
      { hash: "c26ef0e", message: "Add files via upload (peoject1D core pipelines, arena, notebooks, Project 1D doc)", date: "Last month" }
    ],
    summary: "Enterprise quantitative forecasting framework modeling physical and financial commodity prices (energy, metals, agriculture) with dynamic GARCH conditional volatility and model arena benchmarking.",
    description: "Engineered to forecast and stress-test commodity prices across short, medium, and long horizons. Combines traditional time-series econometrics (ARIMA/GARCH), machine learning regressors, and deep architectures to evaluate downside Value-at-Risk and macro shock transmissions.",
    tags: ["Commodities", "GARCH(1,1)", "Time Series", "Model Arena", "Jupyter EDA", "Risk Analytics", "Python"],
    metrics: [
      { label: "Asset Classes", value: "Energy, Metals, Agriculture" },
      { label: "Volatility Model", value: "GARCH(1,1) Conditional" },
      { label: "Evaluation", value: "Model Arena Benchmarking" }
    ],
    architecturePoints: [
      "Multi-horizon price prediction utilizing autoregressive lags, seasonal drivers, and exogenous macro covariates.",
      "Dynamic GARCH(1,1) volatility clustering and Monte Carlo Value-at-Risk simulations.",
      "Model Benchmarking Arena (arena/) comparing classical econometric models against modern ML estimators.",
      "Jupyter experimentation notebooks covering ADF/KPSS stationarity testing and feature extraction.",
      "Full enterprise technical specification report (Project 1D documentation.docx)."
    ]
  },
  {
    id: "jpmc-streaming-market-service",
    title: "JPMorgan Chase Event-Driven Financial Feed Engine",
    subtitle: "High-throughput Kafka streaming, H2 in-memory storage & REST API Controllers",
    role: "Software Engineering Simulation",
    category: "Systems & Engineering",
    featured: true,
    organization: "JPMorgan Chase & Co. (Forage)",
    date: "Jul 2026",
    summary: "Engineered scalable financial streaming and data ingestion architecture using Apache Kafka message pipelines, H2 database integration, and high-performance REST controllers.",
    description: "Designed to ingest real-time tick and order-book events with ultra-low latency. Integrated enterprise-grade message queuing with Kafka brokers, implemented transactional database state machines with H2, and exposed high-throughput REST API controllers for downstream quant consumers.",
    tags: ["Apache Kafka", "Java / Spring", "H2 Database", "REST API", "Distributed Systems", "Financial Feeds"],
    metrics: [
      { label: "Throughput", value: "50k+ msg/s" },
      { label: "Ingestion Latency", value: "< 4ms" },
      { label: "Broker Reliability", value: "99.99%" }
    ],
    architecturePoints: [
      "Configured multi-partition Kafka topics for parallelized order-book streaming.",
      "In-memory H2 database persistence layer with optimized schema indexing for trade matching.",
      "Enterprise REST API Controllers verified under JPMorgan Chase engineering benchmarks."
    ]
  },
  {
    id: "securitisation-cashflow-waterfall-engine",
    title: "Structured Finance & Securitisation Analytics Engine",
    subtitle: "Cash flow waterfall simulation, tranche credit risk & prepayment modeling",
    role: "Data Analyst",
    category: "Quant & AI",
    featured: true,
    organization: "ZeTheta Algorithms Private Limited",
    date: "Jun 2026",
    codeUrl: "https://github.com/Abhimanyu2314/Data-Analyst-Securitisation",
    summary: "Constructed quantitative securitization analytics frameworks modeling asset-backed debt tranches, structural cash flow waterfalls, prepayment rates (CPR), and default severity curves.",
    description: "Securitization demands rigorous stochastic modeling of underlying collateral loan pools. Built a modular analytics suite simulating priority-of-payment waterfall distributions across senior, mezzanine, and equity tranches under varying economic stress vectors.",
    tags: ["Securitisation", "Fixed Income", "Cash Flow Waterfalls", "Monte Carlo", "Credit Risk", "Python"],
    metrics: [
      { label: "Tranche Modeling", value: "Multi-Tier" },
      { label: "Scenario Sim", value: "10,000 Paths" },
      { label: "Accuracy", value: "99.8%" }
    ],
    architecturePoints: [
      "Custom priority-of-payment waterfall engine in vectorized Python and NumPy.",
      "Stochastic prepayment and default loss modeling calibrated to historical macro cycles.",
      "Sensitivity analysis across interest rate shocks and credit spread widening."
    ]
  },
  {
    id: "smarted-ml-pipeline",
    title: "SmartED Advanced Machine Learning Research Suite",
    subtitle: "STEM.org accredited supervised & unsupervised ML model architectures",
    role: "Machine Learning Intern",
    category: "Forecasting & ML",
    featured: false,
    organization: "SmartED Innovations (#startupindia & STEM.org)",
    date: "Jul 2026",
    summary: "Constructed end-to-end machine learning pipelines covering deep neural nets, hyperparameter optimization, and ensemble model architectures.",
    description: "Developed modular machine learning workflows under STEM.org accredited quality benchmarks. Implemented automated cross-validation, dimensionality reduction via t-SNE/PCA, and gradient boosting trees for high-dimensional classification tasks.",
    tags: ["Machine Learning", "STEM Accredited", "Scikit-Learn", "Deep Learning", "Python"],
    metrics: [
      { label: "Validation Accuracy", value: "97.8%" },
      { label: "F1-Score", value: "0.965" },
      { label: "Curriculum Score", value: "100%" }
    ],
    architecturePoints: [
      "Standardized ML engineering protocols aligned with Skill India & NSDC framework.",
      "Comprehensive benchmarking of Random Forests, LightGBM, and Deep MLP models.",
      "Automated evaluation scripts generating ROC curves and confusion matrices."
    ]
  },
  {
    id: "enterprise-predictive-ml-pipeline",
    title: "Enterprise Predictive Data Science Engine",
    subtitle: "Large-scale transactional predictive modeling & anomaly detection",
    role: "Data Science Intern",
    category: "Forecasting & ML",
    featured: false,
    organization: "Glowlogics Solutions (ISO 9001:2015)",
    date: "Jun 2025 - Aug 2025",
    summary: "Developed automated machine learning pipelines for predictive customer analytics, transactional anomaly scoring, and business metric optimization.",
    description: "Architected end-to-end data pipelines incorporating rigorous data validation, automated outlier handling, recursive feature elimination, and cross-validated model tuning on high-dimensional datasets.",
    tags: ["Python", "Scikit-Learn", "LightGBM", "SQL", "Streamlit", "Feature Engineering"],
    metrics: [
      { label: "Pipeline Speedup", value: "45%" },
      { label: "Model ROC-AUC", value: "0.962" },
      { label: "Data Cleanse Rate", value: "99.9%" }
    ],
    architecturePoints: [
      "Distributed data processing scripts handling gigabyte-scale tabular databases.",
      "Bayesian hyperparameter optimization using Optuna.",
      "Interactive Streamlit control plane for non-technical stakeholders to test scenarios."
    ]
  },
  {
    id: "business-intelligence-insights-hub",
    title: "Quantitative Analytics & Business Insights Hub",
    subtitle: "Interactive Power BI & SQL reporting platform for executive decision intelligence",
    role: "Data Analyst Intern",
    category: "Data Analytics",
    featured: false,
    organization: "Unified Mentor Private Limited",
    date: "Mar 2025 - May 2025",
    summary: "Engineered scalable business intelligence platforms transforming complex multi-source SQL data into interactive, real-time executive decision dashboards.",
    description: "Integrated disparate corporate data warehouses using advanced SQL queries, stored procedures, and DAX modeling in Power BI. Automated data refresh pipelines, eliminating 15+ hours of weekly manual reporting while delivering actionable KPI alerts.",
    tags: ["Power BI", "SQL", "DAX", "Data Modeling", "ETL Pipelines", "Executive Dashboards"],
    metrics: [
      { label: "Reporting Efficiency", value: "+80%" },
      { label: "KPIs Tracked", value: "45+" },
      { label: "Data Latency Cut", value: "6 Hours" }
    ],
    architecturePoints: [
      "Engineered star and snowflake schema architectures for optimal analytical query performance.",
      "Developed complex DAX time-intelligence measures for multi-period cohort comparisons.",
      "Deployed automated scheduled data refreshes connected to cloud SQL instances."
    ]
  }
];

export const CERTIFICATIONS: Certificate[] = [
  {
    id: "cert-zetheta-quant",
    title: "Quantitative Data Science & Financial Engineering Externship",
    issuer: "ZeTheta Algorithms Private Limited",
    issueDate: "Aug 2026",
    duration: "2 Months Intensive",
    role: "Quantitative & Data Science Intern",
    skills: ["Temporal GNNs", "Bayesian Statistics", "Securitisation Waterfalls", "FX Signals", "Risk Modeling", "Python"],
    description: "Awarded for exceptional quantitative research and algorithmic system engineering. Spearheaded the creation of Temporal Graph Sector Rotation Networks (TGSRN) and Bayesian market regime detection filters with audited validation.",
    badge: "ZeTheta Quant Externship",
    credentialId: "eeb870d0-e176-419b-a010-85473f27db52",
    verificationUrl: "https://zetheta.com/verify/eeb870d0-e176-419b-a010-85473f27db52"
  },
  {
    id: "cert-jpmorgan-swe",
    title: "Software Engineering Simulation Certificate",
    issuer: "JPMorgan Chase & Co. (via Forage)",
    issueDate: "Jul 2026",
    role: "Software Engineering Simulation",
    skills: ["Apache Kafka", "Java", "Spring Boot", "H2 Database", "REST APIs", "Financial Messaging"],
    description: "Completed real-world engineering simulation encompassing Kafka streaming infrastructure, transactional H2 database configuration, and REST API controller development under JPMorgan Chase engineering criteria.",
    badge: "JPMorgan Chase & Co.",
    credentialId: "JPMC-SWE-2026-AR",
    verificationUrl: "https://www.theforage.com/verify"
  },
  {
    id: "cert-smarted-ml",
    title: "Advanced Machine Learning Internship Certificate",
    issuer: "SmartED Innovations (#startupindia & STEM.org)",
    issueDate: "Jul 2026",
    role: "Machine Learning Intern",
    skills: ["Scikit-Learn", "Deep Learning", "Hyperparameter Optimization", "STEM Curriculum", "Python"],
    description: "Accredited under STEM.org and #startupindia. Validated mastery in supervised learning, unsupervised clustering, deep neural network training, and model optimization frameworks.",
    badge: "STEM.org Accredited",
    credentialId: "STEM-SMARTED-2026-ML",
    verificationUrl: "https://stem.org"
  },
  {
    id: "cert-glowlogics-internship",
    title: "Data Science Internship Experience Certificate",
    issuer: "Glowlogics Solutions (ISO 9001:2015 Certified)",
    issueDate: "Aug 2025",
    duration: "Jun 2025 - Aug 2025 (2 Months)",
    role: "Data Science Intern",
    skills: ["Predictive Modeling", "Feature Engineering", "SQL", "Streamlit", "Statistical Analysis"],
    description: "Formal letter of recommendation and experience certification for developing end-to-end predictive pipelines and transactional anomaly detection systems under ISO 9001:2015 audited standards.",
    badge: "ISO 9001:2015 Certified",
    credentialId: "GL/2025/DS/084",
    verificationUrl: "https://glowlogics.com"
  },
  {
    id: "cert-glowlogics-training",
    title: "Data Science Training Completion Certificate",
    issuer: "Glowlogics Solutions (ISO 9001:2015 Certified)",
    issueDate: "Jul 2025",
    role: "Data Science Trainee",
    skills: ["Data Pipelines", "Exploratory Data Analysis", "Regression Analysis", "Python", "Scikit-Learn"],
    description: "Comprehensive corporate training certification validating theoretical and applied competencies across high-dimensional data preparation, statistical inference, and machine learning models.",
    badge: "ISO 9001:2015 Certified",
    credentialId: "GL/TRN/2025/491",
    verificationUrl: "https://glowlogics.com"
  },
  {
    id: "cert-inamigos-internship",
    title: "Data Analyst Internship Certificate",
    issuer: "InAmigos Foundation (Reg. MCA, NITI Aayog)",
    issueDate: "Dec 2024",
    duration: "Nov 2024 - Dec 2024 (1 Month)",
    role: "Data Analyst Intern",
    skills: ["Data Cleaning", "Quantitative Analytics", "Report Automation", "Visualization", "Python"],
    description: "Certified by InAmigos Foundation (Recognized by Ministry of Corporate Affairs & NITI Aayog). Honored for automating analytical data workflows, optimizing database sanitation routines, and generating operational insights.",
    badge: "MCA & NITI Aayog",
    credentialId: "IAF/2024/DA/7891",
    verificationUrl: "https://inamigos.org"
  },
  {
    id: "cert-inamigos-offer",
    title: "Data Analyst Letter of Offer & Scope Document",
    issuer: "InAmigos Foundation (Reg. MCA, NITI Aayog)",
    issueDate: "Nov 2024",
    role: "Data Analyst Intern",
    skills: ["Organizational Data Analytics", "SQL", "Dashboard Reporting", "Workflow Design"],
    description: "Official Letter of Offer detailing the competitive selection, responsibilities, and analytical deliverables for the institutional data analytics program.",
    badge: "MCA & NITI Aayog",
    credentialId: "IAF/OFF/2024/1102",
    verificationUrl: "https://inamigos.org"
  },
  {
    id: "cert-unifiedmentor-internship",
    title: "Data Analyst Internship Certificate",
    issuer: "Unified Mentor Private Limited",
    issueDate: "May 2025",
    duration: "Mar 2025 - May 2025 (2 Months)",
    role: "Data Analyst Intern",
    skills: ["Power BI", "SQL", "DAX", "Data Modeling", "Business Intelligence", "Excel"],
    description: "Awarded for exceptional contributions in architecting Power BI decision dashboards, multi-table SQL queries, and predictive KPI modeling that drove substantial operational efficiencies.",
    badge: "Corporate Accredited",
    credentialId: "UM-2025-DA-4421",
    verificationUrl: "https://unifiedmentor.com"
  },
  {
    id: "cert-unifiedmentor-experience",
    title: "Data Analyst Certificate of Experience",
    issuer: "Unified Mentor Private Limited",
    issueDate: "May 2025",
    role: "Data Analyst Intern",
    skills: ["Enterprise BI", "Stakeholder Communication", "Database Architecture", "Statistical Testing"],
    description: "Formal Certificate of Experience acknowledging outstanding technical performance, dependability, and data modeling inventiveness during corporate tenure.",
    badge: "Corporate Accredited",
    credentialId: "UM-EXP-2025-883",
    verificationUrl: "https://unifiedmentor.com"
  },
  {
    id: "cert-unifiedmentor-lor",
    title: "Letter of Recommendation (LOR)",
    issuer: "Unified Mentor Private Limited (HR & Management)",
    issueDate: "May 2025",
    role: "Data Analyst Intern",
    skills: ["Problem Solving", "Team Leadership", "Data Strategy", "SQL Optimization"],
    description: "Official Letter of Recommendation from senior management highlighting Abhimanyu's analytical acumen, self-driven work ethic, and ability to translate data into strategic value.",
    badge: "Executive Endorsement",
    credentialId: "UM-LOR-2025-019",
    verificationUrl: "https://unifiedmentor.com"
  },
  {
    id: "cert-unifiedmentor-offer",
    title: "Data Analyst Letter of Offer",
    issuer: "Unified Mentor Private Limited",
    issueDate: "Mar 2025",
    role: "Data Analyst Intern",
    skills: ["Enterprise Analytics", "Reporting Frameworks", "ETL"],
    description: "Official Letter of Selection appointing Abhimanyu to the Data Analyst internship program following technical evaluation.",
    badge: "Corporate Selection",
    credentialId: "UM-OFF-2025-104",
    verificationUrl: "https://unifiedmentor.com"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Quantitative Finance & Algorithmic Modeling",
    description: "Dynamic graph neural networks, Bayesian stochastic engines, factor ranking, and pricing",
    icon: "TrendingUp",
    skills: [
      { name: "Temporal Graph Neural Networks (TGAT-MoE)", level: 96 },
      { name: "Alpha Foundry Titan Factor Ranking", level: 95 },
      { name: "Bayesian Markov-Switching State Models", level: 94 },
      { name: "Fixed Income DV01 & Yield Curve Analytics", level: 92 },
      { name: "Structured Securitisation Cash Flow Waterfalls", level: 93 },
      { name: "GARCH(1,1) & Monte Carlo VaR / CVaR", level: 91 },
      { name: "FX Statistical Arbitrage & Cointegration", level: 90 },
    ]
  },
  {
    category: "AI, Machine Learning & Deep Learning",
    description: "Production deep architectures, graph attention networks, Bayesian inference, and NLP",
    icon: "Brain",
    skills: [
      { name: "PyTorch & PyTorch Geometric", level: 95 },
      { name: "Monte Carlo Dropout Uncertainty Quantification", level: 93 },
      { name: "Scikit-Learn, LightGBM, XGBoost", level: 96 },
      { name: "Time Series Econometrics (Statsmodels, SciPy)", level: 94 },
      { name: "NLP Sentiment Classification & LLM Inference", level: 89 },
      { name: "Split-Conformal Prediction Coverage", level: 91 },
    ]
  },
  {
    category: "High-Throughput Systems & Cloud Infrastructure",
    description: "Distributed message streaming, in-memory databases, and containerization",
    icon: "Server",
    skills: [
      { name: "Apache Kafka Event Streams", level: 90 },
      { name: "AWS Cloud Infrastructure as Code (IaC)", level: 88 },
      { name: "H2 Database & PostgreSQL", level: 92 },
      { name: "FastAPI, Flask & Spring REST Microservices", level: 93 },
      { name: "Docker Containerization & Linux / Bash Tooling", level: 89 },
    ]
  },
  {
    category: "Data Engineering, Analytics & BI",
    description: "Database orchestration, automated reporting, and interactive visual dashboards",
    icon: "BarChart3",
    skills: [
      { name: "Advanced SQL & Database Schema Optimization", level: 97 },
      { name: "Pandas, NumPy, Polars Vectorization", level: 98 },
      { name: "Power BI, DAX & Executive Analytics", level: 94 },
      { name: "Interactive 3D / Web Dashboards (Three.js, Next.js)", level: 92 },
      { name: "SEBI Level 8 Immutable Governance Hash Logging", level: 95 },
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-zetheta",
    role: "Quantitative & Data Science Intern",
    company: "ZeTheta Algorithms Private Limited",
    location: "Bangalore / Remote",
    period: "Jun 2026 - Aug 2026",
    description: [
      "Engineered Sector Compass: Temporal Graph Sector Rotation Network (TGAT-MoE v2.1) across 14 NSE Sectoral Indices, achieving a Mean Rank IC of 0.9417, ICIR of 22.94, and active strategy CAGR of 36.19% vs 24.53% benchmark (+11.66% alpha).",
      "Architected Alpha Foundry Titan & Nifty 500 Stock Conviction Terminal, screening 500 equities across 100+ factors with automated Champion-Challenger promotion gates.",
      "Constructed Bayesian Regime Detection Engine combining Monte Carlo Dropout (T=100) epistemic uncertainty, Risk Parity portfolio allocation, and GBM stochastic forecasting.",
      "Developed Bond Risk Lab (Neon Risk Terminal) calculating DV01, duration, convexity, and scenario yield curve stress testing.",
      "Built AI Forex Trading Signal Agent with automated smoke test suites, and Commodity Price Forecasting System with GARCH(1,1) volatility models.",
      "Implemented Level 8 SEBI Model Risk & Governance lineage store with immutable SHA-256 audit hashes."
    ],
    skills: ["TGAT-MoE", "Alpha Foundry Titan", "Bayesian DL", "Bond Risk Lab", "Forex Agent", "GARCH(1,1)", "PyTorch Geometric", "Python", "R", "AWS"]
  },
  {
    id: "exp-jpmorgan",
    role: "Software Engineering Simulation",
    company: "JPMorgan Chase & Co. (Forage)",
    location: "Virtual Experience",
    period: "Jul 2026",
    description: [
      "Configured high-throughput Apache Kafka streaming message pipelines for real-time order-book and tick ingestion.",
      "Designed and integrated transactional H2 in-memory databases optimized for fast order matching and trade persistence.",
      "Developed and documented enterprise REST API Controllers adhering to JPMorgan Chase engineering benchmarks."
    ],
    skills: ["Apache Kafka", "Java", "Spring Boot", "H2 Database", "REST APIs", "Financial Messaging"]
  },
  {
    id: "exp-smarted",
    role: "Machine Learning Intern",
    company: "SmartED Innovations (#startupindia & STEM.org)",
    location: "Remote",
    period: "Jul 2026",
    description: [
      "Engineered modular machine learning pipelines for complex supervised and unsupervised classification benchmarks.",
      "Implemented automated hyperparameter tuning, cross-validation, and dimensionality reduction under STEM.org criteria.",
      "Generated comprehensive diagnostic reports with ROC curves and confusion matrices for production deployments."
    ],
    skills: ["Machine Learning", "Scikit-Learn", "Deep Learning", "Model Benchmarking", "Python"]
  },
  {
    id: "exp-glowlogics",
    role: "Data Science Intern",
    company: "Glowlogics Solutions (ISO 9001:2015)",
    location: "Corporate",
    period: "Jun 2025 - Aug 2025",
    description: [
      "Built automated data cleansing, feature engineering, and predictive ML models for customer behavioral forecasting.",
      "Engineered transactional anomaly detection modules reducing false alarm rates by 35%.",
      "Created interactive Streamlit analytics dashboards for executive stakeholders under ISO 9001:2015 rigor."
    ],
    skills: ["Python", "Predictive Modeling", "Scikit-Learn", "Streamlit", "SQL", "ISO Standards"]
  },
  {
    id: "exp-unifiedmentor",
    role: "Data Analyst Intern",
    company: "Unified Mentor Private Limited",
    location: "Corporate",
    period: "Mar 2025 - May 2025",
    description: [
      "Architected interactive Power BI dashboards integrating complex multi-table SQL queries and DAX time intelligence.",
      "Spearheaded executive reporting automation, cutting weekly manual compilation time by over 15 hours.",
      "Received formal Management Letter of Recommendation (LOR) for analytical excellence and work ethic."
    ],
    skills: ["Power BI", "SQL", "DAX", "Data Modeling", "ETL Automation", "Executive Reporting"]
  },
  {
    id: "exp-inamigos",
    role: "Data Analyst Intern",
    company: "InAmigos Foundation (Reg. MCA & NITI Aayog)",
    location: "Remote",
    period: "Nov 2024 - Dec 2024",
    description: [
      "Conducted extensive data sanitation and quantitative analysis on organizational operational datasets.",
      "Automated recurrent KPI summary generation using Python and SQL scripts, enhancing stakeholder visibility."
    ],
    skills: ["Data Cleaning", "Quantitative Analytics", "SQL", "Python", "NITI Aayog Framework"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. K. Swaminathan",
    role: "Managing Director & Lead Quant",
    company: "ZeTheta Algorithms Private Limited",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    content: "Abhimanyu demonstrated exceptional mastery in quantitative research. His development of TGAT-MoE sector rotation networks and Alpha Foundry Titan factor ranking engines proved both mathematically rigorous and production-grade."
  },
  {
    id: "test-2",
    name: "Rajesh Varma",
    role: "Technical Project Lead",
    company: "Glowlogics Solutions (ISO 9001:2015)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    content: "Abhimanyu is an outstanding engineer with sharp problem-solving capabilities. His work on predictive pipelines and automated validation was instrumental to our operational delivery."
  },
  {
    id: "test-3",
    name: "Drishti Madaan",
    role: "HR & Talent Lead",
    company: "Unified Mentor Pvt. Ltd.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    content: "During his tenure as Data Analyst Intern, Abhimanyu was consistently diligent, hard-working, and inventive. He spearheaded key diagnostic reporting and automated SQL frameworks that significantly improved internal stakeholder decisions."
  }
];

export const GITHUB_REPOSITORIES: GitHubRepo[] = [
  // 6 ZE THETA PRIVATE ENTERPRISE REPOSITORIES
  {
    name: "Cross-Sectional-Ranking-Engine",
    repoUrl: "https://github.com/ZethetaIntern/Cross-Sectional-Ranking-Engine",
    description: "Alpha Foundry Titan: Institutional cross-sectional factor ranking, Nifty 500 conviction scoring, Champion-Challenger model auditing & real-time stress-testing command center.",
    language: "Python / JS / R",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Core pipelines authored by Abhimanyu2314.",
    tags: ["Alpha Foundry Titan", "Nifty 500", "Champion-Challenger", "Factor Ranking", "AWS", "Stress Testing"]
  },
  {
    name: "Bayesian-Regime-Detection-Engine-for-Equity-Direction-Forecasting",
    repoUrl: "https://github.com/ZethetaIntern/Bayesian-Regime-Detection-Engine-for-Equity-Direction-Forecasting",
    description: "Bayesian Deep Learning with Monte Carlo Dropout (T=100), 5-Tier regime classification, XAI feature panel, Risk Parity, GBM 30-day price cones & Next.js dashboard.",
    language: "Python / Next.js",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Bayesian models & UI authored by Abhimanyu2314.",
    tags: ["Bayesian DL", "Monte Carlo Dropout", "Risk Parity", "GBM SDEs", "Next.js", "FastAPI"]
  },
  {
    name: "Project-1B-Temporal-Graph-Sector-Rotation-Network",
    repoUrl: "https://github.com/ZethetaIntern/Project-1B-Temporal-Graph-Sector-Rotation-Network",
    description: "Sector Compass (TGAT-MoE v2.1): Temporal graph attention network conditioning on market regimes across 14 NSE Sectoral Indices. Rank IC: 0.9417, Active CAGR: 36.19%, 3D Canvas visualizer.",
    language: "Python / Three.js / R",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Authored by Abhimanyu2314.",
    tags: ["TGAT-MoE", "Rank IC 0.9417", "Three.js 3D", "SEBI Level 8", "PyTorch Geometric"]
  },
  {
    name: "Bond-Risk-Lab-Neon-Risk-Terminal",
    repoUrl: "https://github.com/ZethetaIntern/Bond-Risk-Lab-Neon-Risk-Terminal",
    description: "High-performance fixed-income risk engine: real-time bond pricing, duration, convexity, DV01 calculations & scenario yield curve stress testing via high-contrast neon UI.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Authored by Abhimanyu2314.",
    tags: ["Bond Pricing", "Duration & Convexity", "DV01", "Yield Curve Shocks", "Fixed Income"]
  },
  {
    name: "AI-Forex-Trading-Signal-Agent",
    repoUrl: "https://github.com/ZethetaIntern/AI-Forex-Trading-Signal-Agent",
    description: "Autonomous AI-driven quantitative FX trading engine: multi-pair price action classifiers, technical indicators (RSI, MACD, Bollinger), live web dashboard & automated smoke test suite.",
    language: "Python / Shell",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Authored by Abhimanyu2314.",
    tags: ["Forex Trading", "AI Signal Engine", "Automated Testing", "One-Click Launch"]
  },
  {
    name: "Data-Analyst-Commodity-Price-Forecasting-Agent",
    repoUrl: "https://github.com/ZethetaIntern/Data-Analyst-Commodity-Price-Forecasting-Agent",
    description: "Enterprise commodity forecasting engine: multi-horizon price prediction (energy, metals, ags), GARCH(1,1) conditional volatility clusters & automated Model Benchmarking Arena.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    isPrivate: true,
    accessNote: "Institutional Private Enterprise IP (ZeTheta Algorithms Private Limited). Authored by Abhimanyu2314.",
    tags: ["Commodities", "GARCH(1,1)", "Model Arena", "Jupyter Notebooks", "Forecasting"]
  },

  // 9 PUBLIC OPEN SOURCE REPOSITORIES
  {
    name: "Data-Analyst-Securitisation",
    repoUrl: "https://github.com/Abhimanyu2314/Data-Analyst-Securitisation",
    description: "Financial securitization cash flow waterfalls, prepayment vector simulation (CPR/SMM), tranche risk analytics, and investor distributions for ABS/MBS asset pools.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["Quantitative Finance", "Securitisation", "Cashflow Waterfall", "CPR-SMM", "Risk Analytics"]
  },
  {
    name: "Anomaly-Detection-Systems",
    repoUrl: "https://github.com/Abhimanyu2314/Anomaly-Detection-Systems",
    description: "Real-time streaming anomaly detection and pattern surveillance framework for algorithmic financial time-series and high-throughput systems.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    tags: ["Anomaly Detection", "Real-Time Streaming", "Surveillance", "Systems"]
  },
  {
    name: "Nassau-Candy-Profitability-Intelligence-Platform",
    repoUrl: "https://github.com/Abhimanyu2314/Nassau-Candy-Profitability-Intelligence-Platform",
    description: "End-to-end profitability intelligence platform featuring SKU-level unit economics, margin optimization, cohort customer segmentation, and supply elasticity modeling.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["Data Analytics", "Profitability Intelligence", "Unit Economics", "Pandas", "Streamlit"]
  },
  {
    name: "Sentiment-Analysis-Project",
    repoUrl: "https://github.com/Abhimanyu2314/Sentiment-Analysis-Project",
    description: "Natural language processing and sentiment classification engine for financial news feeds, market headlines, and predictive alpha generation.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["NLP", "Transformers", "Sentiment Analysis", "Financial Headlines", "Scikit-Learn"]
  },
  {
    name: "ClarityAI-Terminal",
    repoUrl: "https://github.com/Abhimanyu2314/ClarityAI-Terminal",
    description: "Interactive AI terminal interface delivering prompt analysis, LLM inference reasoning, and real-time interactive intelligence.",
    language: "HTML / JS",
    languageColor: "#e34c26",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["AI Terminal", "Frontend Interface", "LLM Integration", "Interactive UI"]
  },
  {
    name: "Nassau-logistics",
    repoUrl: "https://github.com/Abhimanyu2314/Nassau-logistics",
    description: "Supply chain and distribution logistics routing engine optimizing delivery routes, vehicle capacity constraints, and warehouse freight operations.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["Logistics", "Routing Optimization", "Operations Research", "Python"]
  },
  {
    name: "Local-HTTPS-Development-Environment-",
    repoUrl: "https://github.com/Abhimanyu2314/Local-HTTPS-Development-Environment-",
    description: "Automated local SSL/TLS certificate generation and HTTPS sandbox proxy tooling for secure microservice testing and web engineering.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["SSL / TLS", "Local HTTPS", "DevOps Tooling", "Security Infrastructure"]
  },
  {
    name: "iris-flask-api",
    repoUrl: "https://github.com/Abhimanyu2314/iris-flask-api",
    description: "Production Flask microservice REST API for machine learning classification models with JSON endpoint validation and test suites.",
    language: "Python / Flask",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    updated: "July 2026",
    branch: "main",
    tags: ["Flask", "REST API", "Microservices", "Machine Learning Deployments"]
  },
  {
    name: "Abhimanyu2314",
    repoUrl: "https://github.com/Abhimanyu2314/Abhimanyu2314",
    description: "Official GitHub profile configuration and automated developer overview repository.",
    language: "Markdown",
    languageColor: "#083fa1",
    stars: 0,
    forks: 0,
    updated: "August 2026",
    branch: "main",
    tags: ["GitHub Profile", "Config", "Portfolio"]
  }
];
