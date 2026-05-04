export const portfolioContent = {
  hero: {
    badge: "Available for consulting engagements",
    titlePrimary: "AI-Powered",
    titleSecondary: "CX Strategist",
    description: "I build high-performance customer experiences powered by AI, analytics, and deep telecom strategy. Turning complex data into measurable business impact.",
    metrics: [
      { value: 40, suffix: "%", label: "CX Improvement" },
      { value: 2, suffix: "M+", label: "Revenue Saved" },
      { value: 15, suffix: "+", label: "AI Models Deployed" },
      { value: 10, suffix: "M+", label: "Users Reached" }
    ]
  },
  caseStudies: [
    {
      id: "telecom-churn-ai",
      title: "Predictive Churn Mitigation for Tier-1 Telco",
      problem: "A major telecom provider was experiencing a 15% annual churn rate, losing millions in recurring revenue due to reactive retention strategies. Existing systems were siloed, making it impossible to gain a unified view of the customer journey.",
      approach: "Designed an ML pipeline analyzing 50M+ customer data points (billing, support tickets, usage) to predict churn with 89% accuracy 30 days in advance. We designed a unified data architecture on Snowflake, ingesting real-time event data via Kafka.",
      impact: "$12M ARR saved in year one. Reduced churn by 4.2%.",
      tags: ["Machine Learning", "CX Strategy", "Data Engineering"],
      metrics: { stat: "-4.2%", label: "Churn Rate" },
      dataUsed: ["50M+ Customer Billing Records", "2 Years of Zendesk Support Tickets", "App Usage Telemetry", "NPS Survey Results"],
      results: [
        { label: "ARR Saved", value: "$12M+" },
        { label: "Churn Reduction", value: "4.2%" },
        { label: "Model Accuracy", value: "89%" }
      ],
      learnings: "Data silos are the biggest hurdle to effective AI. Unifying the data layer took 60% of the project time, but was crucial for the model's high accuracy. Additionally, giving frontline agents interpretability (why the model flagged a user) was key to adoption."
    },
    {
      id: "omnichannel-cx-optimization",
      title: "AI-Driven Omnichannel Support Routing",
      problem: "Customer support tickets were misrouted 30% of the time, leading to high handling times and low CSAT scores. Agents were overwhelmed with repetitive categorization tasks.",
      approach: "Implemented an NLP-based classification system integrating with Zendesk and Salesforce to automatically tag, prioritize, and route tickets to the right specialized agents.",
      impact: "35% reduction in AHT (Average Handling Time) and 20 point increase in NPS.",
      tags: ["NLP", "Zendesk API", "Operations"],
      metrics: { stat: "-35%", label: "Handling Time" },
      dataUsed: ["100K+ Historical Support Tickets", "Agent Handling Time Logs", "Zendesk API Telemetry"],
      results: [
        { label: "AHT Reduction", value: "35%" },
        { label: "NPS Increase", value: "+20" },
        { label: "Routing Accuracy", value: "94%" }
      ],
      learnings: "Automation should assist, not replace. By routing the easy tickets automatically, agents had more time to focus on complex, high-value customer interactions."
    },
    {
      id: "journey-analytics-dashboard",
      title: "Real-time Customer Journey Analytics",
      problem: "Execs lacked visibility into the end-to-end customer journey across web, app, and retail touchpoints. Marketing efforts were largely unmeasured.",
      approach: "Architected a real-time streaming data dashboard using Kafka and Snowflake, unifying siloed data into a single source of truth.",
      impact: "Enabled marketing to increase conversion by 18% through personalized interventions.",
      tags: ["Data Architecture", "Analytics", "Executive Dashboard"],
      metrics: { stat: "+18%", label: "Conversion Rate" },
      dataUsed: ["Web Analytics (Adobe)", "App Event Streams", "Point of Sale (POS) Data"],
      results: [
        { label: "Conversion Lift", value: "18%" },
        { label: "Data Latency", value: "< 2s" },
        { label: "ROI", value: "300%" }
      ],
      learnings: "Visualizing data in real-time completely changes executive decision-making. We had to invest heavily in data quality monitoring because the speed of data meant bad data was acted upon immediately."
    }
  ],
  experiences: [
    {
      role: "Senior CX Strategist",
      company: "Global Telecom Inc.",
      period: "2021 - Present",
      description: "Leading the AI-driven transformation of customer experience touchpoints. Deployed predictive churn models saving $12M ARR.",
    },
    {
      role: "Lead Analytics Engineer",
      company: "DataWorks Consulting",
      period: "2018 - 2021",
      description: "Architected enterprise data pipelines and built executive dashboards for Fortune 500 clients, increasing data-driven decision making by 40%.",
    },
    {
      role: "Product Engineer",
      company: "TechStart SaaS",
      period: "2015 - 2018",
      description: "Full-stack development for an AI-powered CRM. Scaled the platform to handle 1M+ MAU.",
    }
  ],
  skillCategories: [
    {
      title: "AI & Machine Learning",
      skills: ["Predictive Analytics", "NLP", "LLM Integration", "Scikit-Learn", "TensorFlow", "Prompt Engineering"],
    },
    {
      title: "CX Strategy",
      skills: ["Journey Mapping", "Omnichannel Routing", "Churn Mitigation", "NPS Optimization", "Voice of Customer (VoC)"],
    },
    {
      title: "Data & Analytics",
      skills: ["SQL", "Python", "Snowflake", "Kafka", "Tableau", "A/B Testing"],
    },
    {
      title: "Product & Engineering",
      skills: ["Next.js", "React", "TypeScript", "System Architecture", "API Design", "Agile Leadership"],
    }
  ],
  testimonials: [
    {
      quote: "Transformed our reactive retention strategy into a proactive, AI-driven machine. We saved millions in the first year alone.",
      author: "Sarah J.",
      role: "VP of Customer Success, Telecom Global",
      initials: "SJ"
    },
    {
      quote: "The rare ability to translate complex machine learning models into tangible business value and intuitive customer experiences.",
      author: "David M.",
      role: "Chief Operating Officer, DataWorks",
      initials: "DM"
    }
  ]
};
