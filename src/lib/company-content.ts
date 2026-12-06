export const company = {
  shortName: "DRS",
  name: "Diverse Resilience Systems Limited",
  tagline: "Resilience in Our Toil.",
  region: "East Africa",
  address: "P.O BOX 11203 - 00100, Nairobi. Mirage Plaza, Off Mombasa Road.",
  telephone: "+254 748 721 560",
  displayTelephone: "0748 721 560",
  email: "info@diverseresiliencesystems.co.ke",
} as const;

const emailSubject = encodeURIComponent("Enquiry about your services");
const emailBody = encodeURIComponent(
  `Hello ${company.name},\n\nI would like to learn more about your services.\n\nName:\nOrganization:\n`,
);

export const companyEmailHref = `mailto:${company.email}?subject=${emailSubject}&body=${emailBody}`;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Insights", to: "/blog" },
] as const;

export const aboutPages = [
  { label: "Who We Are", to: "/about" },
  { label: "Our Team", to: "/about/team" },
  { label: "Our Values", to: "/about/values" },
  { label: "How We Work", to: "/about/approach" },
] as const;

export const services = [
  {
    number: "01",
    slug: "climate-change-resilience",
    name: "Climate change & resilience",
    description:
      "Climate adaptation, risk assessment, community-led resilience, and climate finance support.",
    detail:
      "We help communities and institutions understand how climate pressures affect livelihoods, infrastructure, and local systems. The work connects local knowledge with risk evidence so adaptation priorities can be planned, delivered, and reviewed.",
    capabilities: [
      "Climate-risk, vulnerability, and resilience assessments",
      "Community-led adaptation plans and locally prioritised actions",
      "Climate-smart programme design and implementation support",
      "Climate-finance readiness and project concept development",
    ],
    icon: "sun",
  },
  {
    number: "02",
    slug: "environmental-sustainability",
    name: "Environmental sustainability",
    description:
      "Natural resource stewardship, sustainable land and water management, and green enterprise.",
    detail:
      "We support responsible management of natural resources and practical approaches to environmental sustainability. Assessments and planning can help organisations identify risks, improve land and water stewardship, and connect conservation priorities with viable local livelihoods.",
    capabilities: [
      "Environmental and natural-resource assessments",
      "Sustainable land, rangeland, and water-management planning",
      "Community engagement on conservation priorities",
      "Green-enterprise and nature-positive livelihood opportunities",
    ],
    icon: "leaf",
  },
  {
    number: "03",
    slug: "trade-facilitation-logistics",
    name: "Trade facilitation & logistics",
    description:
      "Process improvement, digital trade systems, supply-chain analysis, and market access.",
    detail:
      "We work with businesses and institutions to identify friction in trade processes and supply chains. Our advisory combines process analysis, stakeholder engagement, and digital trade experience to inform practical improvements and stronger market connections.",
    capabilities: [
      "Trade-process mapping and bottleneck analysis",
      "Supply-chain, logistics, and market-access assessments",
      "Digital trade systems and business-analysis support",
      "Stakeholder coordination across trade processes",
    ],
    icon: "network",
  },
  {
    number: "04",
    slug: "business-strategic-advisory",
    name: "Business & strategic advisory",
    description:
      "Feasibility studies, business planning, organisational development, and SME advisory.",
    detail:
      "We help enterprises and institutions assess opportunities, make informed strategic choices, and strengthen the systems needed to act on them. Advice is grounded in research and tailored to the organisation’s operating context, capacity, and objectives.",
    capabilities: [
      "Market, operational, and financial feasibility studies",
      "Business plans and organisational strategies",
      "SME and enterprise-development advisory",
      "Governance, operating-model, and capacity reviews",
    ],
    icon: "briefcase",
  },
  {
    number: "05",
    slug: "project-management-implementation",
    name: "Project management",
    description:
      "Programme design, delivery support, monitoring, evaluation, learning, and reporting.",
    detail:
      "From early design through implementation and close-out, we help teams organise work around clear objectives, responsibilities, and evidence of progress. Monitoring and learning are used to support accountability and inform adjustments during delivery.",
    capabilities: [
      "Project and programme design, work planning, and coordination",
      "Implementation support and delivery tracking",
      "Monitoring, evaluation, and learning frameworks",
      "Progress reporting, review, and adaptive management",
    ],
    icon: "route",
  },
  {
    number: "06",
    slug: "agribusiness-value-chain-development",
    name: "Agribusiness & value chains",
    description:
      "Climate-smart agriculture, farmer organisations, pastoral economies, and market linkages.",
    detail:
      "We examine how producers, service providers, aggregators, and markets connect, with attention to the realities of dryland and climate-affected livelihoods. The aim is to identify feasible improvements in productivity, resilience, coordination, and access to markets.",
    capabilities: [
      "Agricultural, livestock, and pastoral value-chain analysis",
      "Climate-smart production and livelihood assessments",
      "Farmer-group and producer-organisation strengthening",
      "Market-linkage, service-access, and feasibility studies",
    ],
    icon: "sprout",
  },
  {
    number: "07",
    slug: "research-policy-institutional-development",
    name: "Research, policy & institutions",
    description:
      "Evidence, policy analysis, institutional strengthening, and socioeconomic assessments.",
    detail:
      "We design research and assessments that bring together stakeholder perspectives, field evidence, and sound analysis. Findings are translated into useful recommendations for programme decisions, policy development, and stronger institutional practice.",
    capabilities: [
      "Qualitative, quantitative, and mixed-methods research",
      "Baseline, endline, needs, and socioeconomic assessments",
      "Policy analysis and evidence-based recommendations",
      "Institutional reviews and capacity-strengthening support",
    ],
    icon: "chart",
  },
  {
    number: "08",
    slug: "digital-transformation-ict-solutions",
    name: "Digital transformation & ICT solutions",
    description:
      "Digital strategy, ICT advisory, and practical technology solutions that strengthen services and organisations.",
    detail:
      "We help organisations understand where digital tools and improved information systems can support their work. Support can span business analysis, requirements, process improvement, and implementation planning, with attention to user needs and operational realities.",
    capabilities: [
      "Digital-readiness reviews and transformation planning",
      "Business analysis, requirements, and process mapping",
      "ICT systems and digital-service advisory",
      "Data use and technology options for service delivery",
    ],
    icon: "laptop",
  },
  {
    number: "09",
    slug: "siyb-training-business-development",
    name: "SIYB training & business development services",
    description:
      "Entrepreneurship training and business development support that help enterprises strengthen their foundations and grow.",
    detail:
      "We support entrepreneurs and small businesses to build practical skills for starting, managing, and developing an enterprise. Training and follow-on business-development support can be adapted to participant needs, business maturity, and local market conditions.",
    capabilities: [
      "Start and Improve Your Business (SIYB) training",
      "Business planning, record-keeping, and management skills",
      "Enterprise needs assessment and business coaching",
      "Business-development services and market-readiness support",
    ],
    icon: "graduation",
  },
  {
    number: "10",
    slug: "procurement-tendering-contract-support",
    name: "Procurement, tendering & contract support",
    description:
      "Practical guidance across procurement processes, tender preparation, and contract administration.",
    detail:
      "We help organisations prepare for procurement opportunities and manage tender and contract processes in a clear, organised way. Support is tailored to the assignment and focuses on documentation, coordination, and understanding applicable requirements.",
    capabilities: [
      "Procurement planning and process documentation",
      "Tender-readiness reviews and submission coordination",
      "Bid and proposal preparation support",
      "Contract tracking, administration, and compliance checks",
    ],
    icon: "clipboard",
  },
  {
    number: "11",
    slug: "trade-facilitation-customs-advisory",
    name: "Trade facilitation & customs advisory",
    description:
      "Trade and customs guidance to help organisations navigate requirements, procedures, and cross-border movement of goods.",
    detail:
      "We help businesses and institutions navigate trade procedures and customs-related requirements that affect cross-border transactions. Advisory can clarify process steps, documentation needs, and coordination points, helping teams identify practical ways to improve readiness and reduce avoidable delays.",
    capabilities: [
      "Customs-process and trade-requirement guidance",
      "Trade documentation and transaction-readiness support",
      "Cross-border process and stakeholder coordination",
      "Trade-facilitation reviews and practical improvement options",
    ],
    icon: "ship",
  },
] as const;

export const team = [
  {
    name: "Lpaletu Lesingiran",
    initials: "LL",
    role: "Chief Executive Officer",
    focus: "Project delivery · Climate resilience · Trade facilitation",
    summary:
      "A project management and development professional with more than seven years of experience in trade facilitation, enterprise development, project coordination, business analysis, monitoring, and evaluation.",
    experience:
      "Lpaletu holds a BSc in Actuarial Science, is pursuing an MSc in Climate Change and Sustainability, and earned the Project Management Professional (PMP®) certification in 2026. At KenTrade, he contributed to business analysis, stakeholder engagement, project delivery, and digital trade initiatives, including services for NEMA, NACADA, and KEPHIS on the Kenya TradeNet system.",
  },
  {
    name: "Tyson Yassin Lenolkujuka",
    initials: "TY",
    role: "Director, Programs & Administration",
    focus: "Programme coordination · Climate action · Community research",
    summary:
      "A programmes and operations leader with first-hand experience working with communities in Samburu County.",
    experience:
      "His field work spans gender and affirmative action, climate change mitigation, drought early warning, and community mobilisation. At PlantVillage, he monitored climate projects and drought early warning, led a team of 20 scouts, and prepared donor budgets and progress reports.",
  },
  {
    name: "Chakava Olympia Mmasi",
    initials: "CM",
    role: "Director, Investments & Partnerships",
    focus: "Investment · Partnerships · Strategy & transformation",
    summary:
      "A strategy and business-transformation executive with more than a decade in finance, consulting, programme leadership, and risk management.",
    experience:
      "Chakava builds the relationships, alliances, and investment pathways that support DRS’s reach. His selected experience includes multi-country programme leadership, donor engagement, financial management, SME advisory, and strengthening organisational governance and risk frameworks.",
  },
  {
    name: "David Nkisalash Lesamana",
    initials: "DL",
    role: "Consultant · Policy, ICT & Projects",
    focus: "Public policy · Climate governance · Digital systems",
    summary:
      "Brings more than 16 years of public-sector leadership and delivery experience to policy, ICT, and project work.",
    experience:
      "His work spans climate governance, ASAL systems, pastoralist livelihoods, and community-led development. Highlights include leading the KenTrade National Single Window impact assessment, managing NYOTA youth skills and KYEOP tracer-study projects, and strengthening economic planning, monitoring, and digital governance in Samburu County.",
  },
  {
    name: "Noah Loitemu Lengoiboni",
    initials: "NL",
    role: "Consultant · Financial Modelling, Risk & Compliance",
    focus: "Actuarial modelling · Financial risk · IFRS compliance",
    summary:
      "A finance and actuarial specialist who brings analytical rigour to models, risk assessments, and compliance reviews.",
    experience:
      "Trained in Kenya and Italy, Noah has worked on insurance audit reviews, reserving, IFRS 17 implementation, and reinsurance analysis. His work includes building a dynamic IBNR estimation tool and developing a Value-at-Risk framework for IFRS 17 risk adjustment.",
  },
  {
    name: "Dr. Milcah Njoki Nyaga",
    initials: "MN",
    role: "Consultant · Gender & Social Development",
    focus: "Gender equality · Social inclusion · Psychosocial support",
    summary:
      "An educational psychologist with more than two decades of practice supporting gender equality and social inclusion.",
    experience:
      "Dr. Milcah designs gender analyses, mainstreaming training, and psychosocial programmes that empower women, youth, and marginalised communities. Her background includes trauma-informed support, counselling psychology, mediation, and educational psychology.",
  },
  {
    name: "Philida Amondi",
    initials: "PA",
    role: "Consultant · Quantitative Research & Data Analysis",
    focus: "Research design · Mixed methods · Data analysis",
    summary:
      "An experienced researcher who turns field evidence and data into decision-ready analysis.",
    experience:
      "Her profile highlights survey design, mixed-methods research, quantitative analysis, gender analysis, financial modelling, dashboards, and strategic intelligence. Selected research engagements include work on sustainable health financing and climate resilience and livelihood diversification around Lake Victoria.",
  },
  {
    name: "Benjamin Ltesekwa Lekupe",
    initials: "BL",
    role: "Consultant · Data Modelling & Quantitative Analysis",
    focus: "Economics · Econometrics · Livelihoods",
    summary:
      "An economist with experience in economic studies, quantitative analysis, and livelihoods research.",
    experience:
      "Benjamin’s work includes economic studies and policy briefs, household-level analysis on livelihoods programmes, monitoring surveys, and livestock value-chain research. His areas of focus include econometrics, forecasting, microeconomic analysis, and policy evaluation.",
  },
  {
    name: "Lemarimpe N. Parsumptat",
    initials: "LP",
    role: "Consultant · Audit & Taxation",
    focus: "Public finance · Audit · Financial management",
    summary:
      "A finance professional with experience in public development funds, project accounting, budgeting, and financial oversight.",
    experience:
      "As a Fund Account Manager, Lemarimpe oversees constituency development funds, advises project management committees, and supervises project execution. His expertise includes audit, taxation, public finance management, cost control, and monitoring and evaluation.",
  },
  {
    name: "Patrick Lpimari Lesharana",
    initials: "PL",
    role: "Consultant · Agribusiness & Climate-Smart Agriculture",
    focus: "Dryland farming · Agricultural value chains · Project delivery",
    summary:
      "An agricultural development specialist with more than 10 years of experience in Kenya’s arid and semi-arid lands.",
    experience:
      "Patrick’s work spans soil fertility, seed systems, conservation agriculture, irrigation, and integrated pest management. He has led World Bank-funded food-system resilience and emergency locust-response work in Samburu, including county monitoring, impact surveys, and farmer-group project appraisal.",
  },
  {
    name: "Ianbob Okoth Juma",
    initials: "IJ",
    role: "Consultant · Digital Solutions, ICT & E-Mobility",
    focus: "Digital transformation · Data analytics · E-mobility",
    summary:
      "A digital solutions professional with experience across web development, software quality assurance, data analytics and network operations.",
    experience:
      "At Spiro Kenya – Africa Smart Mobility Solutions Ltd, Ian supports asset assurance for energy operations, helping strengthen the systems behind Kenya's smart-mobility services (2025–present). At Peak and Dale Limited, he contributed web-development work (2025). At the Kenya Trade Network Agency (KENTRADE), he supported IT operations for Kenya's national trade network (2024). Earlier, at QED Solutions Limited, he gained hands-on experience in software quality assurance (2023).",
  },
] as const;

export const projects = [
  {
    client: "Samburu Women Trust",
    short: "SWT",
    category: "Research · Gender & environment",
    title: "Indigenous women, land & environmental risk",
    description:
      "Gender-sensitive participatory research mapping land tenure, environmental degradation, and human-rights risks affecting Indigenous women across Northern Kenya.",
    result: "Participatory field research and risk mapping",
  },
  {
    client: "SAFE Kenya",
    short: "SAFE",
    category: "Monitoring · Community resilience",
    title: "Monitoring, evaluation & vulnerability assessments",
    description:
      "M&E frameworks, baseline and endline evaluations, and community-health and environmental vulnerability assessments within rangeland conservancies.",
    result: "Evaluation frameworks and community assessments",
  },
  {
    client: "IMPACT Kenya",
    short: "IMPACT",
    category: "Agribusiness · Market systems",
    title: "Pastoralist & livestock value-chain feasibility",
    description:
      "Economic feasibility studies and market-systems analysis for sustainable pastoralist livestock and dairy value chains across Samburu County.",
    result: "Feasibility studies and market-system analysis",
  },
  {
    client: "International Rescue Committee",
    short: "IRC",
    category: "Safety · Resilience",
    title: "Community safety audits & resilience evaluations",
    description:
      "Conflict-sensitive safety audits, protection assessments, and household resilience evaluations across hard-to-reach ASAL wards.",
    result: "Community audits and household evaluations",
  },
  {
    client: "Food for the Hungry (FH Kenya)",
    short: "FH",
    category: "Research · Community development",
    title: "Community needs & vulnerability assessments",
    description:
      "Integrated assessments of social, health, environmental, governance, and economic vulnerabilities to inform community programming.",
    result: "Integrated assessments for programme planning",
  },
  {
    client: "County Government of Samburu",
    short: "SAMBURU",
    category: "County advisory · Land planning",
    title: "Land adjudication, planning & technical advisory",
    description:
      "Technical advisory, socioeconomic assessments, and stakeholder engagement supporting county land planning and development initiatives.",
    result: "Technical advice and stakeholder engagement",
  },
] as const;

export const insights = [
  {
    slug: "community-led-climate-resilience",
    category: "Climate resilience",
    number: "01",
    title: "Resilience starts with the systems communities already rely on",
    excerpt:
      "Useful adaptation begins by understanding local livelihoods, the pressures they face, and the strengths communities bring to change.",
    readTime: "5 min read",
    paragraphs: [
      "Resilience is not simply a return to the way things were. For communities navigating climate variability, it is the capacity to adjust livelihoods, services, and institutions before shocks become lasting setbacks.",
      "That starts with listening. Understanding local knowledge, natural-resource pressures, and how households earn and share income helps ensure that adaptation plans reflect the conditions people actually face.",
      "DRS’s climate-resilience practice brings those considerations together through vulnerability assessment, community engagement, climate-smart development planning, and practical support for delivery and learning.",
    ],
  },
  {
    slug: "evidence-built-with-people",
    category: "Research & policy",
    number: "02",
    title: "Good evidence is built with people, not just collected from them",
    excerpt:
      "Thoughtful surveys, stakeholder conversations, and community-led enquiry help turn research into decisions that hold up in practice.",
    readTime: "4 min read",
    paragraphs: [
      "A credible assessment needs more than a well-written questionnaire. It needs to capture different perspectives, understand context, and give stakeholders a meaningful role in interpreting what the findings mean.",
      "Combining surveys with interviews, focus-group conversations, and sound analysis gives institutions a clearer view of both the scale of a challenge and the reasons behind it.",
      "Used carefully, evidence can improve programme design, strengthen policy, and make it possible to learn from implementation rather than treating a report as the finish line.",
    ],
  },
  {
    slug: "stronger-value-chains",
    category: "Agribusiness",
    number: "03",
    title: "Stronger value chains connect livelihoods with lasting opportunity",
    excerpt:
      "For farmers and pastoralists, access to information, services, finance, and markets shapes whether an enterprise can grow.",
    readTime: "6 min read",
    paragraphs: [
      "A value chain is a set of connected relationships. Producers need more than a buyer: practical links to information, appropriate inputs, financial services, transport, and reliable markets can determine whether an enterprise is viable.",
      "In dryland areas, building those connections calls for a grounded understanding of climate risk, local production systems, and the needs of different groups, including women and young people.",
      "Assessments that listen across the chain can reveal where collaboration, service improvements, or climate-smart practices may open up more durable livelihood opportunities.",
    ],
  },
] as const;

export const values = [
  { name: "Integrity", description: "Transparency, accountability, and ethical conduct." },
  { name: "Innovation", description: "Creative, evidence-based, practical solutions." },
  {
    name: "Sustainability",
    description: "Responsible economic, environmental, and social development.",
  },
  { name: "Resilience", description: "Helping systems adapt and respond to change." },
  { name: "Partnership", description: "Meaningful collaboration with stakeholders." },
  { name: "Excellence", description: "Quality services and measurable results." },
] as const;

export const deliveryStages = [
  { name: "Understand", description: "Client needs, context, and development challenges." },
  { name: "Analyse", description: "Research, consultation, and evidence." },
  { name: "Design", description: "Practical plans shaped for the people and systems involved." },
  { name: "Implement", description: "Coordinated support through delivery." },
  { name: "Measure", description: "Results, learning, accountability, and sustainability." },
] as const;
