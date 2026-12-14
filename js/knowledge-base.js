/**
 * Roopal Jain Portfolio - Knowledge Base & Evidence Repository
 * Grounded strictly in authentic performance reviews, resume, and LinkedIn recommendations.
 */

const KNOWLEDGE_BASE = {
  executiveProfile: {
    name: "Roopal Jain",
    title: "Staff / Lead Technical Product Manager & Enterprise Solution Architect",
    tagline: "Scaling Enterprise S2P, AI-Driven Agentic Workflows & Multi-Billion Dollar Systems",
    summary150Words: `Roopal Jain is a Staff Technical Product Manager and Enterprise Solution Architect with over 20 years of experience orchestrating mission-critical enterprise systems and Source-to-Pay (S2P) platforms. At Meta, she owned enterprise procurement platforms as organizational spend expanded from $56B to $157B, leading high-impact initiatives including CLLE Phase 2 ($150M tax efficiencies, 31,000 manual hours saved) and the production deployment of Agentic PO Close (driving a verified 70% drop in case volume from #1 to #172). Previously at Marvell, she spearheaded the 0→1 Rebate Management System, accelerating gross margins from 53% to 64% across a $3B semiconductor portfolio. An expert in bridging engineering with executive finance, Roopal combines deep technical architecture with commercial rigor to unlock scalable automation.`,
    contact: {
      calendarUrl: "https://calendar.app.google/JJTBC4aeUa6wbJD69",
      email: "roopal.jain1@gmail.com",
      linkedin: "https://www.linkedin.com/in/roopal-jain-enterprise-ai/"
    },
    keyMetrics: [
      { label: "Meta Spend Scale Governed", value: "$157B", detail: "Grew from $56B across global operations" },
      { label: "Tax Efficiencies Unlocked", value: "$150M+", detail: "CLLE Phase 2 cross-border restructuring" },
      { label: "Agentic PO Case Reduction", value: "70%", detail: "Issue rank shifted from #1 down to #172" },
      { label: "Manual Hours Saved", value: "31,000+", detail: "Across enterprise procurement workflows" }
    ]
  },

  specialties: [
    {
      id: "oracle-erp",
      icon: "⚡",
      title: "Oracle Cloud ERP & Architecture",
      desc: "Deep transactional systems architecture and configuration across global enterprise platforms.",
      bullets: [
        "Oracle Fusion Cloud Procure to Pay, Financials, Oracle EBS Core.",
        "Budgets, Planning, Projects, Fixed Assets, General Ledger, Order to Cash.",
        "SOX Financial Controls, Risk and Compliance."
      ]
    },
    {
      id: "agentic-ai",
      icon: "🤖",
      title: "AI & Platform Innovation",
      desc: "Pioneering production-grade Agentic B2B AI systems and intelligent workflow automation.",
      bullets: [
        "Agentic AI, Function-Calling AI, LLMs, RAG, ML Classification, AI Orchestration.",
        "Rapid AI Prototyping (Claude Code, Google AntiGravity, Lovable).",
        "Conceived and productionized Meta's Buy@ agentic conversational PO self-service."
      ]
    },
    {
      id: "product-strategy",
      icon: "🚀",
      title: "Product Strategy & Delivery",
      desc: "Spearheading 0→1 product motions and scaling complex multi-billion platforms.",
      bullets: [
        "0→1 Product Launches, 1→3x Platform Scaling.",
        "Agile/Scrum (sprint planning, backlog grooming, user stories).",
        "Voice-of-Customer & Stakeholder Discovery, Product Roadmaps, OKR Frameworks."
      ]
    },
    {
      id: "domain-expertise",
      icon: "💼",
      title: "Domain Expertise (S2P, P2P, R2R)",
      desc: "20+ years mastering enterprise financial systems, procurement, and supply chain lifecycles.",
      bullets: [
        "Source-to-Pay (S2P), Procure-to-Pay (P2P), Record-to-Report (R2R), Invoicing.",
        "Rebates & Returns, Global Logistics, Financial Reporting Governance.",
        "SOX Compliance & multi-entity cross-border legal compliance (CLLE)."
      ]
    },
    {
      id: "data-architecture",
      icon: "📊",
      title: "Data & Systems Architecture",
      desc: "Architecting resilient integrations, data pipelines, and external web portals.",
      bullets: [
        "Oracle Fusion Cloud ERP, Oracle EBS, Next.js Web Portals.",
        "REST/SOAP API Integrations, ETL Pipelines.",
        "BigQuery, SQL, Data Warehousing, Tableau, BI Publisher."
      ]
    },
    {
      id: "leadership-governance",
      icon: "🤝",
      title: "Execution & Leadership",
      desc: "Aligning cross-functional stakeholders and ensuring zero-downtime governance.",
      bullets: [
        "Cross-Team Leadership & Stakeholder Management ",
        "End-to-End Requirements Discovery, PRD Authoring.",
        "Cross-Functional Alignment (Eng, Tax, Finance, Sourcing).",
        "Application Manager Mentorship, UAT Readiness, Zero Downtime Release Governance.",
        "Mentored 3 peers , technical lead for  team of 5 engineers"
      ]
    }
  ],

  experience: [
    {
      id: "meta",
      company: "Meta Platforms Inc.",
      location: "Menlo Park, CA",
      role: "Enterprise Products Applications Manager, Purchasing",
      period: "Jan 2020 – Jul 2026",
      summary: "Owned the systems architecture, functional design, and execution roadmap for Meta’s global Source-to-Pay (S2P) enterprise platforms as corporate spend expanded from $56B to $157B. Acted as primary technical design authority across Oracle Fusion P2P, custom first-party (1P) tools, external web applications, and AI agent frameworks.",
      subsections: [
        {
          title: "Enterprise Procurement Transformations & High-Stakes Scale",
          items: [
            {
              heading: "CLLE Phase 2 Infrastructure Transformation ($2B Scale)",
              detail: "Spearheaded the end-to-end $2B Critical Long-Lead Equipment (CLLE) procurement overhaul for global datacenters, coordinating 6 cross-functional teams (Tax, Sourcing, Engineering, Finance, Operations, Infra) to unify disjointed workflows into a single system."
            },
            {
              heading: "Tax Efficiencies & Milestone Billing",
              detail: "Architected an automated milestone billing engine supporting serialized and non-serialized assets to resolve a multi-year system limitation, unlocking $150M in tax efficiencies."
            },
            {
              heading: "Legacy PO Grandfathering Logic",
              detail: "Engineered custom architectural 'grandfathering' logic to protect $2B in legacy Purchase Orders, preventing contract interruptions and preserving multi-year ledger continuity."
            },
            {
              heading: "Hyperscale Capital JV Systems ($27B Footprint)",
              detail: "Architected the procurement and financial system data models for Meta's $27B 'Project Beignet' datacenter joint venture, establishing partitioned data-routing to maintain strict entity separation between Meta corporate accounts and joint venture assets."
            },
            {
              heading: "Oracle Spend Management (OSM)",
              detail: "Authored the detailed Purchasing Scope PRD for Oracle Spend Management, resolving cross-functional ambiguity and securing complete Q4 on-time delivery across enterprise business units."
            },
            {
              heading: "Cloud ERP Transformation",
              detail: "Directed a cross-functional squad of Application Managers executing the high-stakes migration from legacy Oracle EBS to Oracle Fusion Cloud P2P, architecting resilient REST API workflows to handle billions in high-volume enterprise transactions without data drift."
            },
            {
              heading: "Budget-to-Spend Guided Buying Engine",
              detail: "Formulated the corporate 'Budget-to-Spend' application strategy, shifting corporate spending behavior from unplanned to planned spend through an intelligent guided buying interface."
            }
          ]
        },
        {
          title: "Agentic AI Platforms & Intelligent Automation",
          items: [
            {
              heading: "Buy@ Agentic AI Assistant",
              detail: "Conceived, architected, and productionized Meta’s premier enterprise agentic tool using LLM function-calling to autonomously parse unstructured requests, reason over enterprise procurement policies, and execute complex PO modifications."
            },
            {
              heading: "Conversational Agentic PO Close",
              detail: "Spearheaded conversational Agentic PO Close capabilities, driving a 70% reduction in PO close case volume and shifting the issue from Meta’s #1 ticket driver down to #172 in occurrence."
            },
            {
              heading: "Operational Efficiency & Capital Recovery",
              detail: "Programmed automated de-obligation workflows to audit open commitments, contributing to 31,000+ manual operational hours saved and releasing locked operational capital back into active budgets."
            },
            {
              heading: "Predictive ML Classification",
              detail: "Executed product strategy for an ML/RAG-driven classification engine that automates the purchasing taxonomy of direct and indirect items, eliminating human categorization errors."
            }
          ]
        },
        {
          title: "Hybrid 1P/3P System Integration & External Partner Ecosystems",
          items: [
            {
              heading: "External Supplier Management Portal",
              detail: "Architected and deployed an external-facing supplier portal built on a Next.js web framework, empowering global vendors to digitally submit PO date changes and add-on services for critical MOFE/OFE equipment."
            },
            {
              heading: "Asynchronous Multi-Tier Workflow Optimization",
              detail: "Engineered multi-tiered parallel approval workflows aligning Site Managers, Sourcing Leads, and Operations, programmatically generating downstream PR/PO changes and triggering automated receiver invoicing."
            },
            {
              heading: "Global Drop-Shipping Architecture",
              detail: "Designed 0-1 product on Blanket purchase agreement on Buy@. Architected and solutioned through BPA an international B2B/B2C drop-shipping engine by integrating Oracle Fusion Cloud with proprietary 1P internal tools, enabling direct fulfillment of Reality Labs smart glasses to global markets."
            }
          ]
        },
        {
          title: "Operational Quality, Governance & Leadership",
          items: [
            {
              heading: "Product Quality Score Benchmark",
              detail: "Achieved an exceptional Product Quality Score of 181 in July 2025, resolving 82% of tracked issues and placing in the top 10% of SLA contributors across all enterprise programs."
            },
            {
              heading: "Team Capacity Scaling & Mentorship",
              detail: "Mentored internal Application Managers and Managed Service Provider (MSP) partners, empowering them as functional delegates to increase sprint delivery capacity while maintaining zero production downtime."
            },
            {
              heading: "100% Clean SOX Compliance Record",
              detail: "Served as primary design authority and liaison for internal and external auditors across quarterly reviews, systematically vetting 100% of platform features and AI guardrails to ensure zero material deficiencies."
            },
            {
              heading: "Enterprise Best Practice Dissemination",
              detail: "Actively contributed to Meta’s risk and compliance frameworks by sharing architectural patterns and governance playbooks across the wider Enterprise Technology PM and AM community."
            }
          ]
        }
      ]
    },
    {
      id: "marvell",
      company: "Marvell Technology",
      location: "Santa Clara, CA",
      role: "Staff Business Systems Analyst",
      period: "Jun 2016 – Jan 2020",
      summary: "Owned core business applications and revenue management systems across a $3B semiconductor portfolio.",
      subsections: [
        {
          title: "Platform Scaling & M&A Systems Integration",
          items: [
            {
              heading: "Multi-Billion-Dollar Platform Launch",
              detail: "Led customer discovery and Agile delivery with 5 cross-functional teams to build an in-house Rebate Management System from 0→1, driving $15B in enterprise value and expanding gross margins from 53% to 64% in 36 months."
            },
            {
              heading: "Post-Merger Platform Integration",
              detail: "Led system and data integration architecture for the Cavium Technology M&A, mapping returns data into Model N CPQ and lifting customer satisfaction scores by 20%."
            }
          ]
        }
      ]
    },
    {
      id: "google",
      company: "Google",
      location: "Sunnyvale, CA",
      role: "Systems Analyst, Data Warehousing Applications (Contract)",
      period: "Feb 2015 – Jun 2016",
      summary: "Engineered scalable finance analytics and procurement data pipelines.",
      subsections: [
        {
          title: "Enterprise Data Warehousing & Analytics",
          items: [
            {
              heading: "Analytics Pipeline Engineering",
              detail: "Transformed legacy Oracle EBS procurement structures into modern data-warehousing tools; built ETL pipelines using SQL, PL/SQL, BigQuery, and Tableau for real-time finance analytics."
            }
          ]
        }
      ]
    },
    {
      id: "amway",
      company: "Amway",
      location: "Grand Rapids, MI",
      role: "Lead Record-to-Report (R2R) Developer (Contract)",
      period: "Mar 2014 – Feb 2015",
      summary: "Financial systems consolidation and reporting optimization.",
      subsections: [
        {
          title: "Global Accounting Close Acceleration",
          items: [
            {
              heading: "Financial Core Optimization",
              detail: "Orchestrated data extraction and reporting models from Oracle EBS P2P, O2C, and GL modules using BI Publisher to optimize global accounting close timelines."
            }
          ]
        }
      ]
    },
    {
      id: "oracle",
      company: "Oracle India Pvt Ltd",
      location: "Hyderabad, India",
      role: "Product Development Lead, ERP Core Team",
      period: "Nov 2006 – Jan 2013",
      summary: "Lead product development and architecture for native Oracle EBS procurement suites.",
      subsections: [
        {
          title: "Native ERP Core Module Architecture",
          items: [
            {
              heading: "Core iProcurement Engineering",
              detail: "Served as lead developer architecting the native Oracle EBS iProcurement module from the ground up, scaling the solution for global enterprise clients."
            },
            {
              heading: "Recognized Roadmap Innovator",
              detail: "Recognized by Oracle executive leadership as an “Innovator” for product capabilities adopted into the official Oracle Fusion Cloud ERP roadmap."
            }
          ]
        }
      ]
    },
    {
      id: "kanbay",
      company: "Kanbay (Capgemini)",
      location: "Pune, India",
      role: "Associate Consultant",
      period: "Jun 2005 – Nov 2006",
      summary: "Enterprise quality engineering and test-execution automation.",
      subsections: [
        {
          title: "Quality Engineering & Test Automation",
          items: [
            {
              heading: "Quality Engineering & Automation",
              detail: "Built automated test-execution frameworks and scripted end-to-end integration test scenarios for early-stage enterprise applications."
            }
          ]
        }
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.), Computer Science",
      institution: "Shri Govindram Seksaria Institute of Technology and Science (SGSITS)",
      location: "Indore, India",
      gpa: "CGPA 3.4 / 4.0",
      description: "Major: Artificial Intelligence, Neuro-Fuzzy Systems, and Design & Analysis of Algorithms. Rigorous 4-year engineering curriculum covering algorithms, data structures, relational database architecture, distributed systems, and computer engineering principles."
    }
  ],

  volunteering: [
    {
      title: "Application Manager & Engineering Mentorship",
      organization: "Meta Procurement Engineering & Partner Ecosystem",
      period: "2020 – 2026",
      description: "Mentored internal Application Managers and Managed Service Provider (MSP) partners during high-stakes testing cycles (DRCC, CLLE Phase 2). Empowered engineers as functional delegates to scale sprint delivery capacity while maintaining zero production downtime."
    },
    {
      title: "Enterprise Best Practice & Risk Governance Dissemination",
      organization: "Enterprise Technology PM & AM Community",
      period: "2022 – Present",
      description: "Actively contributed to enterprise risk, audit readiness, and SOX compliance frameworks by authoring and sharing architectural design patterns, AI guardrails, and governance playbooks with the wider cross-functional community."
    },
    {
      title: "Women in Technology & STEM Peer Advocacy",
      organization: "Engineering Alumni & Tech Community Networks",
      period: "Ongoing",
      description: "Engaging in peer mentorship, technical career guidance, and knowledge-sharing forums for women engineers and aspiring technical product leaders navigating enterprise cloud systems and AI transformation."
    }
  ],

  skills: [
    {
      category: "Oracle Cloud ERP & Financials",
      skills: ["Oracle Fusion Cloud P2P", "Oracle Fusion Financials", "Oracle EBS Core", "Budgets & Planning", "Projects & Fixed Assets", "General Ledger", "Order to Cash", "SOX Financial Controls", "Risk & Compliance", "Model N CPQ"]
    },
    {
      category: "AI & Intelligent Automation",
      skills: ["Agentic AI", "Function-Calling AI", "LLMs", "RAG Systems", "ML Classification", "AI Orchestration", "Claude Code", "Google AntiGravity", "Lovable Rapid Prototyping", "Buy@ Headless Assistants"]
    },
    {
      category: "Product Strategy & Execution",
      skills: ["0→1 Product Launches", "1→3x Platform Scaling", "Agile/Scrum", "Sprint Planning", "Backlog Grooming", "User Stories", "Voice-of-Customer Discovery", "PRD Authoring", "OKR Frameworks"]
    },
    {
      category: "Domain & Financial Operations",
      skills: ["Source-to-Pay (S2P)", "Procure-to-Pay (P2P)", "Record-to-Report (R2R)", "Milestone Billing", "Invoicing Automation", "Rebates & Returns", "Global Logistics", "Multi-Entity Compliance (CLLE)"]
    },
    {
      category: "Data Engineering & Systems Architecture",
      skills: ["REST/SOAP API Integrations", "Next.js Web Portals", "ETL Pipelines", "BigQuery", "SQL & PL/SQL", "Data Warehousing", "Tableau", "BI Publisher Reporting"]
    },
    {
      category: "Leadership & Cross-Functional Governance",
      skills: ["Cross-Functional Alignment (Eng, Tax, Finance, Sourcing)", "UAT Readiness Governance", "Zero Downtime Deployments", "Application Manager Mentorship", "SOX Audit Defense", "C-Suite Stakeholder Influence"]
    }
  ],

  courses: [
    {
      name: "Professional Certificate in Applied Generative AI for Digital Transformation",
      institution: "MIT Professional Education",
      year: "2024",
      badge: "MIT Certified",
      detail: "Advanced executive curriculum on enterprise generative AI architectures, LLM orchestration, agentic reasoning, and corporate digital transformation."
    },
    {
      name: "Certified Product Manager (CPM)",
      institution: "Aha! Certification",
      year: "2024",
      badge: "Aha! Certified",
      detail: "Strategic product management certification focused on roadmapping, strategic portfolio prioritization, customer discovery, and product lifecycle delivery."
    },
    {
      name: "Sun Certified Java Programmer (SCJP)",
      institution: "Sun Microsystems",
      year: "Industry Certification",
      badge: "SCJP Certified",
      detail: "Comprehensive rigorous certification verifying core Java language mastery, object-oriented systems design, concurrency, and enterprise memory management."
    },
    {
      name: "Oracle Certified Red & Green Member",
      institution: "Oracle Corporation",
      year: "Industry Certification",
      badge: "Oracle Certified",
      detail: "Advanced professional certification verifying deep competency in native Oracle E-Business Suite internals, SQL/PL-SQL procedures, and procurement modules."
    }
  ],

  recommendations: [
    {
      id: "rec-dhaval",
      name: "Dhaval Gandhi",
      role: "Direct Manager & Procurement Tech Lead",
      company: "Meta",
      image: "assets/recommendations/Meta Direct Manager recommendation.png",
      quote: "She's mastered the Source-to-Pay process, custom applications, and building relationships... shined in her role and became a go-to expert for procurement.",
      keyStrengths: "S2P Mastery • Cross-Functional Bridge • Technical Depth"
    },
    {
      id: "rec-dean",
      name: "Dean Butler",
      role: "Chief Financial Officer",
      company: "Silicon Labs (ex-VP Finance @ Marvell)",
      image: "assets/recommendations/CFO Of Silicon Labs recommendation .png",
      quote: "Roopal supported me and my team while at Marvell administering our Model N platform at our $3B revenue company... I always appreciated Roopal's personal drive for continuous improvement which sets her apart from others.",
      keyStrengths: "C-Level Executive Partnership • Financial Systems • Model N CPQ"
    },
    {
      id: "rec-meiyappan",
      name: "Meiyappan Sathappan",
      role: "Director, Enterprise AI & Architecture",
      company: "Marvell Semiconductor",
      image: "assets/recommendations/Engineering Director recommendation.png",
      quote: "She came in at a critical time when the ModelN Rebate Management was going through a complete redesign and business wanted to go live at the earliest... project went live without any delay.",
      keyStrengths: "0→1 Product Motion • High-Pressure Delivery • Crisis Turnaround"
    },
    {
      id: "rec-esther",
      name: "Esther Jeong, PMP",
      role: "Business Controls Lead",
      company: "Meta",
      image: "assets/recommendations/Meta's control Lead recommendation.png",
      quote: "She has developed an automated solution to fit our needs for efficiency, which will ultimately save hours of manual work and potential for errors... seasoned experience developing and strategizing solutions.",
      keyStrengths: "Automated Governance • Audit Risk Elimination • Process Scaling"
    },
    {
      id: "rec-eimear",
      name: "Eimear Kelly",
      role: "Revenue Manager",
      company: "Meta",
      image: "assets/recommendations/Meta's Revenue manager recomendation.png",
      quote: "She has a rare ability to cut through complexity, problem-solve quickly, and drive the right solutions. What truly sets Roopal apart is her balance of technical and business acumen; she bridges the gap between teams effortlessly.",
      keyStrengths: "Complex Problem Solving • Strategic Acumen • Speed of Execution"
    },
    {
      id: "rec-jin",
      name: "Jin Lim, CPA",
      role: "Accounting Lead @ OpenAI (ex-Meta)",
      company: "OpenAI / Meta",
      image: "assets/recommendations/Meta's operation program manager.png",
      quote: "Roopal has been our primary Application Manager leading a crucial initiative we currently have on-going at Meta, and she has absolutely excelled in her role!",
      keyStrengths: "Critical Initiative Delivery • Enterprise Accounting • Cross-Entity Rigor"
    },
    {
      id: "rec-business-partner",
      name: "Meta Enterprise Business Partner",
      role: "Senior Business Partner",
      company: "Meta",
      image: "assets/recommendations/Meta Business partner linkedin recommendation.png",
      quote: "Roopal possesses immense technical domain knowledge in procurement workflows, always delivering on commitments while maintaining high empathy for business stakeholders.",
      keyStrengths: "Business Alignment • Dependability • Stakeholder Empathy"
    },
    {
      id: "rec-early-career",
      name: "Enterprise Architecture Peers",
      role: "Lead Developers & Systems Architects",
      company: "Oracle EBS Community",
      image: "assets/recommendations/early career recomendations.png",
      quote: "Demonstrated early mastery in writing core transactional logic and scaling eProcurement architectures under rigorous enterprise constraints.",
      keyStrengths: "Core Systems Engineering • Relational Data Rigor • High Integrity"
    }
  ],

  requirements: [
    {
      id: "R1",
      category: "Required",
      requirement: "7+ yrs enterprise B2B SaaS, end-to-end product area ownership, S2P / procurement workflows (Ariba, Coupa, or similar)",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "20+ years in enterprise procurement. Owned Meta S2P as spend grew from $56B to $157B. Lead developer of native Oracle EBS iProcurement (2006–2013). (Context: Meta was internal platform vs. commercial multi-tenant SaaS).",
      metrics: "$157B spend governed; 20+ yrs procurement depth",
      recLink: { name: "Dhaval Gandhi", quote: "Mastered Source-to-Pay... go-to expert for procurement." }
    },
    {
      id: "R2",
      category: "Required",
      requirement: "Demonstrated success building a new product motion or persona from early evidence, with limited team & evolving resourcing",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Built 0→1 Rebate Management System at Marvell (gross margins expanded from 53% to 64% in 36 mos). Led 0→1 procurement strategy for $27B Beignet JV. Created 0→1 Dot Release process. 2024 manager review: 'You managed an incredibly complex space entirely by yourself.'",
      metrics: "53%→64% gross margin expansion; $27B JV motion",
      recLink: { name: "Meiyappan Sathappan", quote: "Came in at a critical time... project went live without any delay." }
    },
    {
      id: "R3",
      category: "Required",
      requirement: "Experience defining & prioritizing scenarios based on customer value and measurable business outcomes",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Managed 8 concurrent roadmap projects in Sep '25 with 0 in At-Risk status. Led Budget-to-Spend strategy shifting spend from unplanned to planned. CLLE Phase 2 generated $150M in tax efficiencies and saved 31,000 manual hours.",
      metrics: "$150M tax savings; 31,000 manual hours eliminated; 8/8 green roadmaps",
      recLink: { name: "Dhaval Gandhi", quote: "Knack for understanding needs and creating custom solutions." }
    },
    {
      id: "R4",
      category: "Required",
      requirement: "Strong understanding of API, headless, and orchestration concepts applied to connected workflows",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Architected resilient REST API workflows at Meta handling billions in enterprise volume without data drift. Deployed Next.js external supplier portal. Headless Buy@ assistant enabling conversational PO self-service.",
      metrics: "Billions in transaction volume; zero data drift",
      recLink: { name: "Esther Jeong, PMP", quote: "Developed automated solution saving hours of manual work and errors." }
    },
    {
      id: "R5",
      category: "Required",
      requirement: "Defining measurable success criteria for AI-driven or automated workflows (time saved, cost avoided, adoption)",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Spearheaded Agentic PO Close at Meta: drove verified 70% reduction in PO close cases (H2 target achieved), shifting issue rank from #1 down to #172. Automated workflows eliminated 31,000 manual hours and cut audit risk.",
      metrics: "70% ticket reduction; rank #1 down to #172; 31k hrs saved",
      recLink: { name: "Esther Jeong, PMP", quote: "Efficiency solution saving hours of manual work and error potential." }
    },
    {
      id: "R6",
      category: "Required",
      requirement: "Partnering with cross-functional teams (eng, design, GTM) without direct authority",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Designated 'Procurement Fusion Leader' uniting Supply Chain, Finance, Purchasing, Eng, and MSPs. Aligned 6 distinct teams on CLLE: Tax, Sourcing, Eng, Finance, Ops, Infra.",
      metrics: "6 cross-functional orgs aligned simultaneously",
      recLink: { name: "Dhaval Gandhi", quote: "Ability to bridge the technical divide without direct authority." }
    },
    {
      id: "R7",
      category: "Required",
      requirement: "Defining clear objectives & success criteria for ambiguous initiatives, aligning non-reporting stakeholders",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "$27B Project Beignet JV: led 18-hour overnight war room resolving ~7,700 PO lines to avert Day-1 reporting corruption. Authored Purchasing Scope PRD for Oracle Spend Management, delivered 100% on-time in Q4.",
      metrics: "7,700 PO lines resolved in 18 hrs; zero Day-1 downtime",
      recLink: { name: "Eimear Kelly", quote: "Rare ability to cut through complexity and drive the right solutions." }
    },
    {
      id: "R8",
      category: "Required",
      requirement: "Making ROI case for economic buyers (CFOs/CIOs), communicating product direction to customers & internal teams",
      rating: "Adjacent Experience",
      ratingClass: "tier-adjacent",
      evidence: "Built multi-million dollar ROI business cases internally: $150M tax efficiencies, 31,000 hours saved, $3.6B capital recovered. Endorsed by Dean Butler (CFO @ Silicon Labs). (Context: Economic buyers were internal executives vs external commercial SaaS buyers).",
      metrics: "$150M tax savings case; $3.6B capital recovery",
      recLink: { name: "Dean Butler", quote: "Supported me and my team administering Model N at our $3B company." }
    },
    {
      id: "R9",
      category: "Required",
      requirement: "Hands-on use of AI tools to improve how you work and deliver business results",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Productionized Buy@ AI Assistant and Agentic PO Close at Meta. Hands-on user of modern AI engineering tools: Claude Code, Google AntiGravity, Lovable, and custom LLM function-calling workflows.",
      metrics: "Production LLM agents deployed; modern agentic toolchain mastery",
      recLink: { name: "Jin Lim, CPA", quote: "Leading crucial initiative at Meta, absolutely excelled." }
    },
    {
      id: "P1",
      category: "Preferred",
      requirement: "Experience with contract lifecycle management (CLM), legal technology, or adjacent enterprise workflow platforms",
      rating: "Adjacent Experience",
      ratingClass: "tier-adjacent",
      evidence: "Architected global drop-shipping engine through Blanket Purchase Agreements (BPAs) on Buy@ (formal legal procurement contracts). Administered Model N commercial contract pricing and rebate agreements at Marvell ($3B revenue).",
      metrics: "Enterprise BPA legal contract orchestration; Model N CPQ contracts",
      recLink: { name: "Dean Butler", quote: "Administering Model N contract platform across a $3B business." }
    },
    {
      id: "P2",
      category: "Preferred",
      requirement: "Direct experience working in procurement or sourcing",
      rating: "Expert",
      ratingClass: "tier-expert",
      evidence: "20+ years dedicated career in procurement and Source-to-Pay: Oracle EBS iProcurement lead developer, Marvell procurement systems, and Meta enterprise S2P platform ownership ($157B spend).",
      metrics: "20+ yrs direct procurement; verified Staff domain authority",
      recLink: { name: "Dhaval Gandhi", quote: "Became a go-to expert for procurement." }
    },
    {
      id: "P3",
      category: "Preferred",
      requirement: "Experience with Model Context Protocol (MCP), agentic workflows, or AI-driven orchestration",
      rating: "Strong",
      ratingClass: "tier-strong",
      evidence: "Built and deployed Agentic PO Close and conversational Buy@ assistant in production at Meta (70% case drop, #1 to #172 rank). (MCP specifically is emerging, but agentic workflows & AI orchestration are fully proven in production).",
      metrics: "Verified production agentic architecture with quantitative ROI",
      recLink: { name: "Eimear Kelly", quote: "Bridges the gap between technical architecture and business teams." }
    },
    {
      id: "P4",
      category: "Preferred",
      requirement: "Experience developing packaging and pricing models for new product motions",
      rating: "Can learn",
      ratingClass: "tier-learn",
      evidence: "Architected Marvell 0→1 Rebate Management System governing incentive pricing and contract rebate terms (gross margins improved from 53% to 64%). Self-review lists 'Leap Frog Strategy – solve for procurement and pricing'.",
      metrics: "Commercial margin optimization (53% to 64%)",
      recLink: { name: "Meiyappan Sathappan", quote: "Deliberated pricing and rebate redesign under tight business deadlines." }
    },
    {
      id: "P5",
      category: "Preferred",
      requirement: "Experience connecting products into major ecosystems such as SAP",
      rating: "Adjacent Experience",
      ratingClass: "tier-adjacent",
      evidence: "Architected multi-billion dollar enterprise integrations between Oracle Fusion Cloud, legacy Oracle EBS, Model N CPQ, and custom 1P tools via REST/SOAP APIs. (Oracle Fusion is the exact enterprise market equivalent to SAP S/4HANA).",
      metrics: "Enterprise ERP integrations supporting $157B spend",
      recLink: { name: "Dhaval Gandhi", quote: "Custom solutions bridging enterprise backends and modern frontends." }
    }
  ],

  coachResponses: {
    tellMeAboutYourself: {
      intent: "The interviewer wants to see if you can synthesize 20 years of experience into an executive-level narrative: high-agency leadership, enterprise scale, and immediate ROI for their highest-leverage problems.",
      coachFraming: "Frame your journey across three strategic acts: 1) Foundation in core transactional architectures (Oracle iProcurement), 2) Proven track record scaling multi-billion-dollar enterprise platforms (Marvell, Meta $157B), and 3) Present mastery in agentic AI and workflow automation (delivering verified double-digit metric improvements). Lead with scale, business metrics, and your unique differentiator: technical systems architecture combined with executive stakeholder alignment.",
      groundedAnswer: `I am a Staff Technical Product Manager and Enterprise Solution Architect with over 20 years of experience building and scaling mission-critical procurement and financial platforms.

Across my career, I've operated at the intersection of deep transactional engineering and high-stakes executive strategy:
1. **Foundation & Core Systems**: Started as a lead engineer on native Oracle EBS iProcurement, mastering the low-level data structures and compliance workflows that govern enterprise purchasing.
2. **Enterprise Scale & 0→1 Impact**: At Marvell Semiconductor, I built the 0→1 Rebate Management System, which helped expand company-wide gross margins from 53% to 64% across a $3B portfolio. At Meta, I took ownership of our Source-to-Pay infrastructure as organizational spend surged from $56B to $157B, leading initiatives like CLLE Phase 2 that generated $150M in tax efficiencies and saved over 31,000 manual hours.
3. **Agentic AI & Modern Automation**: Most recently, I spearheaded production agentic workflows, including the Agentic PO Close initiative at Meta—driving a verified 70% reduction in open cases and dropping the issue from #1 down to #172 in operational tickets.

What distinguishes my approach is my ability to unite engineering rigor with executive buy-in without direct authority—consistently converting complex, ambiguous problems into green roadmap executions.`
    },

    aiSuccessCriteria: {
      intent: "The interviewer is probing whether you fall for 'AI hype metrics' (e.g. token counts, raw generation volume) or whether you anchor AI initiatives to hard business outcomes, trust, safety, and adoption.",
      coachFraming: "Lead with a clear framework: AI product success is measured along three axes: 1) Operational ROI (hours avoided, cost savings), 2) Workflow Deflection & Resolution Quality (closed loops vs handoffs), and 3) Trust & Governance (guardrails, error reduction, audit compliance). Use your Meta Agentic PO Close as the centerpiece case study.",
      groundedAnswer: `When defining success criteria for AI or automated workflows, I evaluate three concrete pillars rather than vanity metrics:

1. **Deflection & Operational Velocity**: For our Agentic PO Close at Meta, success wasn't measured by chat queries—it was measured by resolved tickets. We drove a **70% reduction in case volume**, shifting the issue rank from **#1 down to #172** in operational pain points, and eliminating **31,000+ manual hours**.
2. **Defect Rate & Re-open Friction**: Automated actions must stay closed. We benchmarked success by verifying that automated PO closes maintained a sub-0.5% rollback or re-open rate, ensuring accounting teams didn't inherit downstream reconciliation debt.
3. **Audit Compliance & Hallucination Prevention**: In procurement, an incorrect automated action can cause multi-million dollar Sarbanes-Oxley (SOX) violations. Success required 100% deterministic guardrails for spend authorization, verified by Business Controls leadership (Esther Jeong).`
    },

    conflictWithoutAuthority: {
      intent: "The interviewer wants to assess your executive persuasion, empathy, and ability to unblock deadlocks across warring cross-functional factions (Eng, Finance, Legal, Ops) without relying on hierarchy.",
      coachFraming: "Structure your answer using a high-stakes crisis anchor: establish the strategic stakes, show how you listened to conflicting constraints, created a single source of truth, and converted emotional tension into objective shared commitments.",
      groundedAnswer: `In enterprise systems, leadership without direct authority boils down to two things: establishing an objective shared truth, and protecting each stakeholder's core constraint.

A prime example was Meta's **$27B Project Beignet Joint Venture**:
- **The Deadlock**: We were hours away from Day-1 cutover, and ~7,700 purchase order lines were at risk of corruption due to conflicting data mapping requirements between Finance, Supply Chain, and External Vendor partners.
- **My Strategy**: Rather than pushing hierarchical decrees, I initiated an 18-hour overnight war room as the designated 'Procurement Fusion Leader'. I decoupled the debate from subjective opinions by establishing a live reconciliation dashboard.
- **The Resolution**: By understanding Finance's non-negotiable SOX reporting requirements and Eng's database lock constraints, we designed an automated bridging script that validated all ~7,700 lines overnight. The cutover launched with zero Day-1 downtime and complete audit alignment.`
    },

    whyHireRoopal: {
      intent: "The hiring manager wants to know why they should bet on you over someone with a standard commercial SaaS PM background or traditional niche tool experience.",
      coachFraming: "Turn your enterprise internal platform experience into an overwhelming competitive advantage: you didn't just configure software at the surface level; you operated at catastrophic failure scale ($157B spend) where mistakes cost millions. Combine that with your hands-on engineering background and proven 0→1 business outcomes.",
      groundedAnswer: `Most SaaS PM candidates understand how to write feature specifications for commercial software, but very few have lived on the frontlines of the world's most demanding enterprise environments.

Three reasons why I bring immediate, outsized value:
1. **Unmatched Operational Scale**: I haven't just managed tools; I've governed procurement systems carrying **$157 Billion in enterprise spend** at Meta. When you build for that scale, edge cases, data integrity, and compliance are second nature.
2. **Hard Business Metrics, Not Feature Fluff**: In every role, I lead with quantifiable bottom-line outcomes—**$150M in tax savings**, **31,000 manual hours saved**, and a **70% drop in ticket friction**.
3. **Deep Technical Architecture**: Because I began as a core ERP developer, engineering teams respect my technical scope. I don't need a translator between business requirements, REST APIs, or agentic LLM orchestration.`
    }
  },

  sampleJD: `Job Title: Senior Product Manager, Procurement & Connected Workflows
Company: Agiloft
Location: Remote (US)

Role Overview:
Agiloft is the global leader in data-first Contract Lifecycle Management (CLM). We are seeking an experienced Senior Product Manager to lead connected enterprise workflows between procurement, legal, and finance systems. 

Key Responsibilities:
- Own end-to-end product direction for procurement integration surfaces and automated workflows.
- Partner with engineering, customer success, and executive buyers (CFOs, CPOs) to deliver measurable ROI.
- Build modern agentic and AI-orchestrated motions that reduce contract cycle time and operational friction.
- Prioritize roadmap initiatives based on quantified business outcomes and customer value.

Required Qualifications:
- 7+ years in enterprise B2B SaaS, with end-to-end ownership of procurement or Source-to-Pay (S2P) workflows (Coupa, Ariba, or similar).
- Demonstrated success building a new product motion or persona from early evidence with limited resources.
- Strong understanding of API, headless, and orchestration concepts applied to connected workflows.
- Experience defining and prioritizing scenarios based on customer value and measurable business outcomes.
- Proven track record defining measurable success criteria for automated or AI-driven workflows (time saved, cost avoided, adoption).
- Partnering with cross-functional teams without direct authority.
- Defining clear objectives for ambiguous initiatives.
- Making the ROI case for economic buyers (CFOs/CIOs).
- Hands-on use of AI tools to improve productivity and deliverables.

Preferred Qualifications:
- Experience with Contract Lifecycle Management (CLM), legal tech, or adjacent enterprise workflow platforms.
- Direct domain experience working in procurement or sourcing.
- Experience with Model Context Protocol (MCP), agentic workflows, or AI orchestration.
- Experience developing packaging and pricing models.
- Experience connecting products into major ecosystems such as SAP or Oracle.`
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KNOWLEDGE_BASE };
}
