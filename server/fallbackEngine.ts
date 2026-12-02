/**
 * Transparent Offline Preview Engine.
 * Used ONLY when GEMINI_API_KEY is not configured on the server.
 * Every response carries `sourceMode: 'offline_preview'` so the UI clearly
 * informs the user that this is an offline preview, NOT live Gemini AI.
 */

interface ProfileInput {
  displayName?: string;
  stream?: string;
  educationLevel?: string;
  degreeOrQualification?: string;
  interests?: string[];
  currentSkills?: string[];
  strengths?: string[];
  ambitions?: string;
  hoursPerWeek?: number;
  preferredRegion?: string;
}

const STREAM_CAREERS: Record<string, Array<{
  id: string;
  title: string;
  tagline: string;
  skillsToDevelop: string[];
  responsibilities: string[];
  learningRequirements: string;
  progressionPath: string[];
  projectIdeas: string[];
  opportunities: string[];
}>> = {
  engineering_tech: [
    {
      id: 'ai-product-engineer',
      title: 'AI Product Engineer',
      tagline: 'Build user-facing software products powered by modern AI models and APIs.',
      skillsToDevelop: ['TypeScript & React', 'API Architecture', 'Prompt & Eval Design', 'Cloud Deployment'],
      responsibilities: ['Design end-to-end web features', 'Integrate LLM APIs safely with validation', 'Iterate on UX from user feedback'],
      learningRequirements: 'Strong foundation in full-stack web fundamentals plus practical experience integrating structured AI workflows.',
      progressionPath: ['Junior Full-Stack Developer', 'AI Product Engineer', 'Senior Product Architect', 'Staff Engineer / Tech Lead'],
      projectIdeas: ['Domain-Specific Study Copilot', 'Automated Accessibility Auditor'],
      opportunities: ['Software Engineering Internships', 'AI Hackathons', 'Open-Source Dev Tools'],
    },
    {
      id: 'data-analytics-engineer',
      title: 'Data & Analytics Engineer',
      tagline: 'Turn raw operational data into trustworthy metrics, pipelines, and decisions.',
      skillsToDevelop: ['SQL & Data Modeling', 'Python (Pandas)', 'BI Dashboards', 'Data Quality Testing'],
      responsibilities: ['Build clean transformation pipelines', 'Partner with product teams on metrics', 'Ensure reliable reporting'],
      learningRequirements: 'Fluency in SQL, relational modeling, and one scripting language such as Python.',
      progressionPath: ['Data Analyst', 'Analytics Engineer', 'Senior Data Engineer', 'Head of Data'],
      projectIdeas: ['Public Transit Delay Analyzer', 'E-commerce Cohort Retention Pipeline'],
      opportunities: ['Data Analyst Internships', 'Kaggle & Civic Data Challenges'],
    },
    {
      id: 'cloud-devops-engineer',
      title: 'Cloud & Platform Engineer',
      tagline: 'Automate infrastructure, CI/CD, and reliable cloud deployments.',
      skillsToDevelop: ['Linux & Networking', 'Docker & Containers', 'CI/CD Pipelines', 'Cloud IAM & Security'],
      responsibilities: ['Automate build and release pipelines', 'Monitor uptime and latency', 'Harden cloud permissions'],
      learningRequirements: 'Hands-on labs with Linux, containers, and one major cloud provider such as Google Cloud.',
      progressionPath: ['Junior Cloud Associate', 'DevOps / Platform Engineer', 'Site Reliability Engineer', 'Principal Infrastructure Architect'],
      projectIdeas: ['Zero-Downtime Container Deployer', 'Automated Cloud Cost Alert Bot'],
      opportunities: ['Cloud Skills Boost Labs', 'SRE Internships'],
    },
    {
      id: 'ux-engineer',
      title: 'Design Technologist / UX Engineer',
      tagline: 'Bridge visual design systems and interactive frontend engineering.',
      skillsToDevelop: ['Accessible HTML/CSS', 'Design Systems', 'React State Architecture', 'Usability Testing'],
      responsibilities: ['Build reusable accessible UI component libraries', 'Prototype micro-interactions', 'Run user tests'],
      learningRequirements: 'Combined portfolio of interface design rationale and clean frontend code.',
      progressionPath: ['Frontend / UI Developer', 'UX Engineer', 'Design Systems Lead', 'Product Design Director'],
      projectIdeas: ['WCAG-Compliant Component Kit', 'Interactive Data Storytelling Microsite'],
      opportunities: ['Design-Engineering Internships', 'Product Designathons'],
    },
    {
      id: 'cybersecurity-analyst',
      title: 'Application Security Analyst',
      tagline: 'Protect software systems, user data, and cloud environments from threats.',
      skillsToDevelop: ['OWASP Top 10', 'Auth & Access Control', 'Network Fundamentals', 'Threat Modeling'],
      responsibilities: ['Review code and APIs for vulnerabilities', 'Triage security alerts', 'Guide teams on secure defaults'],
      learningRequirements: 'Networking basics, web security labs, and methodical incident analysis.',
      progressionPath: ['Security Operations Intern', 'Application Security Analyst', 'Security Engineer', 'CISO / Security Architect'],
      projectIdeas: ['Static Secret Scanner CLI', 'OAuth2 Threat Model Case Study'],
      opportunities: ['CTF Competitions', 'Cybersecurity Fellowships'],
    },
  ],
  medical_healthcare: [
    {
      id: 'health-informatics-specialist',
      title: 'Clinical & Health Informatics Specialist',
      tagline: 'Improve patient care workflows using electronic health data and clinical systems.',
      skillsToDevelop: ['Healthcare Data Standards (HL7/FHIR)', 'Clinical Workflow Mapping', 'SQL / Analytics', 'Patient Privacy Compliance'],
      responsibilities: ['Optimize EHR usability for clinicians', 'Analyze care quality metrics', 'Bridge clinical teams and IT'],
      learningRequirements: 'Healthcare domain knowledge paired with data literacy and health IT standards.',
      progressionPath: ['Clinical Data Coordinator', 'Health Informatics Analyst', 'Clinical Systems Lead', 'Chief Health Informatics Officer'],
      projectIdeas: ['Outpatient Triage Wait-Time Dashboard', 'Medication Adherence Reminder Prototype'],
      opportunities: ['Hospital Informatics Internships', 'Digital Health Hackathons'],
    },
    {
      id: 'public-health-epidemiology',
      title: 'Public Health & Epidemiology Analyst',
      tagline: 'Design community health programs and analyze population health trends.',
      skillsToDevelop: ['Biostatistics', 'Study Design', 'Health Communication', 'Policy Evaluation'],
      responsibilities: ['Track community health indicators', 'Evaluate preventive interventions', 'Draft evidence briefs'],
      learningRequirements: 'Foundations in public health methods, statistics, and clear scientific writing.',
      progressionPath: ['Research Assistant', 'Epidemiology Analyst', 'Public Health Program Manager', 'Director of Population Health'],
      projectIdeas: ['Regional Vaccination Coverage Brief', 'Community Nutrition Outreach Plan'],
      opportunities: ['Public Health Fellowships', 'WHO / NGO Youth Workshops'],
    },
    {
      id: 'clinical-research-coordinator',
      title: 'Clinical Research Coordinator',
      tagline: 'Manage ethical, accurate clinical studies from protocol setup to data review.',
      skillsToDevelop: ['Good Clinical Practice (GCP)', 'Protocol Documentation', 'Patient Communication', 'Regulatory Ethics'],
      responsibilities: ['Coordinate participant screening and consent', 'Maintain audit-ready trial logs', 'Collaborate with investigators'],
      learningRequirements: 'Life sciences or medical background plus GCP training and meticulous documentation.',
      progressionPath: ['Clinical Trial Assistant', 'Clinical Research Coordinator', 'Clinical Research Associate', 'Clinical Operations Lead'],
      projectIdeas: ['Trial Protocol Checklist Template', 'Participant Consent Plain-Language Guide'],
      opportunities: ['Academic Medical Center Internships', 'Clinical Research Workshops'],
    },
    {
      id: 'biomedical-product-specialist',
      title: 'Medical Device & Biotech Product Specialist',
      tagline: 'Support development, safety validation, and adoption of healthcare technologies.',
      skillsToDevelop: ['Regulatory Pathways', 'Clinical Needs Discovery', 'Quality Systems', 'Technical Training'],
      responsibilities: ['Gather clinician feedback on devices', 'Support safety documentation', 'Train care teams'],
      learningRequirements: 'Understanding of anatomy/physiology, quality standards, and clear stakeholder communication.',
      progressionPath: ['Associate Product Specialist', 'Clinical Product Manager', 'Regulatory & Product Lead'],
      projectIdeas: ['Assistive Device Usability Audit', 'Diagnostic Workflow Case Study'],
      opportunities: ['MedTech Innovation Challenges', 'Biotech Incubator Internships'],
    },
    {
      id: 'healthcare-operations-manager',
      title: 'Healthcare Operations & Patient Experience Lead',
      tagline: 'Design smoother hospital, clinic, and telehealth operations for patients and staff.',
      skillsToDevelop: ['Service Design', 'Operations Metrics', 'Cross-Team Coordination', 'Quality Improvement'],
      responsibilities: ['Reduce appointment bottlenecks', 'Track patient satisfaction', 'Coordinate care teams'],
      learningRequirements: 'Healthcare exposure combined with process improvement and empathetic communication.',
      progressionPath: ['Operations Coordinator', 'Clinic Operations Manager', 'Director of Patient Experience'],
      projectIdeas: ['Clinic Scheduling Bottleneck Simulation', 'Patient Discharge Guide Redesign'],
      opportunities: ['Hospital Administration Fellowships', 'Healthcare Case Competitions'],
    },
  ],
  commerce_finance: [
    {
      id: 'financial-analyst',
      title: 'Corporate Financial Planning & Analysis (FP&A) Analyst',
      tagline: 'Guide business decisions with forecasting, budgeting, and unit economics.',
      skillsToDevelop: ['Financial Modeling', 'Excel / Spreadsheets', 'Variance Analysis', 'Executive Storytelling'],
      responsibilities: ['Build monthly budget forecasts', 'Analyze revenue and cost drivers', 'Present insights to leadership'],
      learningRequirements: 'Accounting fundamentals, valuation concepts, and structured spreadsheet modeling.',
      progressionPath: ['Finance Intern', 'FP&A Analyst', 'Senior Finance Manager', 'VP of Finance / CFO'],
      projectIdeas: ['SaaS Unit Economics Model', 'Retail Working Capital Case Study'],
      opportunities: ['Corporate Finance Internships', 'CFA Research Challenge'],
    },
    {
      id: 'product-strategy-analyst',
      title: 'Business & Product Strategy Analyst',
      tagline: 'Connect market research, pricing, and customer behavior to company growth.',
      skillsToDevelop: ['Market Sizing', 'SQL / Cohort Analysis', 'Competitive Research', 'Structured Problem Solving'],
      responsibilities: ['Evaluate new market opportunities', 'Analyze pricing experiments', 'Build strategic memos'],
      learningRequirements: 'Analytical framing, commercial awareness, and persuasive written memos.',
      progressionPath: ['Business Analyst', 'Strategy Associate', 'Product Manager / Strategy Lead'],
      projectIdeas: ['Fintech Pricing Teardown', 'Local Market Entry Strategy Deck'],
      opportunities: ['Management Case Competitions', 'Growth & Strategy Internships'],
    },
    {
      id: 'risk-compliance-analyst',
      title: 'Risk, Audit & ESG Analyst',
      tagline: 'Help organizations manage financial, operational, and sustainability risks.',
      skillsToDevelop: ['Risk Frameworks', 'Regulatory Reporting', 'ESG Metrics', 'Internal Controls'],
      responsibilities: ['Assess operational and credit risks', 'Verify compliance controls', 'Prepare audit summaries'],
      learningRequirements: 'Commerce/accounting principles paired with attention to governance standards.',
      progressionPath: ['Audit Associate', 'Risk & ESG Analyst', 'Risk Manager', 'Chief Risk Officer'],
      projectIdeas: ['SME Supply Chain Risk Matrix', 'Corporate ESG Scorecard Comparison'],
      opportunities: ['Big-4 & Banking Internships', 'Sustainability Case Challenges'],
    },
    {
      id: 'fintech-product-operations',
      title: 'Fintech Operations & Payments Specialist',
      tagline: 'Scale digital payment flows, fraud prevention, and customer onboarding.',
      skillsToDevelop: ['Payment Rails Basics', 'KYC/AML Workflows', 'Root-Cause Analytics', 'Process Automation'],
      responsibilities: ['Monitor settlement exceptions', 'Improve KYC approval speed', 'Collaborate with engineering'],
      learningRequirements: 'Understanding of banking/payments ecosystems and structured operations.',
      progressionPath: ['Operations Analyst', 'Payments Operations Lead', 'Fintech Product Manager'],
      projectIdeas: ['UPI / Card Checkout Drop-off Analysis', 'Merchant Onboarding Playbook'],
      opportunities: ['Fintech Fellowships', 'Startup Operations Internships'],
    },
    {
      id: 'wealth-advisory-associate',
      title: 'Personal Finance & Wealth Advisory Associate',
      tagline: 'Help individuals and families plan savings, taxes, and long-term goals responsibly.',
      skillsToDevelop: ['Asset Allocation Basics', 'Tax & Retirement Planning', 'Client Empathy', 'Ethical Advisory'],
      responsibilities: ['Prepare client financial plans', 'Explain risk and diversification clearly', 'Review goal progress'],
      learningRequirements: 'Strong ethics, regulatory licensing preparation, and clear client communication.',
      progressionPath: ['Client Service Associate', 'Associate Financial Planner', 'Certified Financial Advisor'],
      projectIdeas: ['Early-Career Budgeting & Emergency Fund Guide', 'Goal-Based Portfolio Simulator'],
      opportunities: ['Wealth Management Internships', 'Financial Literacy Workshops'],
    },
  ],
  arts_design_humanities: [
    {
      id: 'product-ux-designer',
      title: 'Product & UX Designer',
      tagline: 'Research human needs and craft intuitive digital and service experiences.',
      skillsToDevelop: ['User Research', 'Wireframing & Prototyping', 'Interaction Design', 'Design Critique'],
      responsibilities: ['Conduct user interviews', 'Design user flows and prototypes', 'Collaborate with developers'],
      learningRequirements: 'Case-study portfolio demonstrating problem framing, iteration, and accessibility.',
      progressionPath: ['UX Design Intern', 'Product Designer', 'Senior Product Designer', 'Head of Design'],
      projectIdeas: ['Accessible Public Transit App Redesign', 'First-Gen Student Scholarship Finder UX'],
      opportunities: ['Designathons', 'Product Design Internships'],
    },
    {
      id: 'content-strategy-brand',
      title: 'Content Strategist & Brand Storyteller',
      tagline: 'Shape clear, resonant narratives across digital products, campaigns, and communities.',
      skillsToDevelop: ['Editorial Strategy', 'UX Writing', 'Audience Research', 'Campaign Analytics'],
      responsibilities: ['Craft brand voice guidelines', 'Write clear product copy and articles', 'Measure reader engagement'],
      learningRequirements: 'Writing portfolio showing versatility across long-form, product microcopy, and campaigns.',
      progressionPath: ['Content Associate', 'Content Strategist', 'Brand & Editorial Lead'],
      projectIdeas: ['Nonprofit Annual Impact Story', 'Mobile App Onboarding Copy Overhaul'],
      opportunities: ['Editorial Fellowships', 'Creative Communications Internships'],
    },
    {
      id: 'ux-researcher',
      title: 'Human-Centered Design Researcher',
      tagline: 'Use qualitative and mixed-method research to guide what teams build next.',
      skillsToDevelop: ['Interview Moderation', 'Survey Design', 'Thematic Synthesis', 'Insight Storytelling'],
      responsibilities: ['Plan research studies', 'Synthesize patterns from user sessions', 'Present actionable findings'],
      learningRequirements: 'Humanities/social science inquiry skills applied to product and policy questions.',
      progressionPath: ['Research Intern', 'UX / Design Researcher', 'Staff Researcher', 'Research Director'],
      projectIdeas: ['Accessibility Study of Campus Portals', 'Remote Learning Friction Diary Study'],
      opportunities: ['UX Research Internships', 'Civic Innovation Labs'],
    },
    {
      id: 'learning-experience-designer',
      title: 'Learning Experience & Curriculum Designer',
      tagline: 'Design engaging educational programs, workshops, and interactive courses.',
      skillsToDevelop: ['Instructional Design', 'Assessment Design', 'Visual Storyboarding', 'Learner Feedback'],
      responsibilities: ['Structure learning objectives', 'Create interactive activities', 'Measure learner outcomes'],
      learningRequirements: 'Empathy for learners, clear writing, and structured pedagogy.',
      progressionPath: ['Curriculum Assistant', 'Learning Experience Designer', 'Director of Learning'],
      projectIdeas: ['4-Week Career Literacy Workshop Kit', 'Interactive Visual History Module'],
      opportunities: ['EdTech Internships', 'University Teaching Fellowships'],
    },
    {
      id: 'policy-communications-analyst',
      title: 'Policy, Media & Public Affairs Associate',
      tagline: 'Translate complex social, cultural, and policy issues for public decision-makers.',
      skillsToDevelop: ['Policy Brief Writing', 'Stakeholder Mapping', 'Media Literacy', 'Public Speaking'],
      responsibilities: ['Research policy developments', 'Draft clear briefings', 'Coordinate community outreach'],
      learningRequirements: 'Strong writing, critical synthesis, and civic awareness.',
      progressionPath: ['Policy Fellow', 'Public Affairs Associate', 'Policy Communications Manager'],
      projectIdeas: ['Youth Digital Literacy Policy Brief', 'Local Civic Budget Explainer'],
      opportunities: ['Think Tank Fellowships', 'Public Policy Case Competitions'],
    },
  ],
  science_research: [
    {
      id: 'applied-research-scientist',
      title: 'Applied Research & Lab Analyst',
      tagline: 'Design rigorous experiments and translate scientific findings into real-world solutions.',
      skillsToDevelop: ['Experimental Design', 'Statistical Analysis (R/Python)', 'Scientific Writing', 'Reproducible Notebooks'],
      responsibilities: ['Run controlled experiments', 'Analyze empirical data', 'Document and publish findings'],
      learningRequirements: 'Core scientific method mastery, lab/computational rigor, and data analysis.',
      progressionPath: ['Undergraduate Researcher', 'Research Associate', 'Applied Scientist', 'Principal Investigator'],
      projectIdeas: ['Open Environmental Sensor Dataset Analysis', 'Reproducibility Audit of a Published Study'],
      opportunities: ['Summer Research Fellowships', 'National Science Symposia'],
    },
    {
      id: 'bioinformatics-computational',
      title: 'Computational Science & Bioinformatics Analyst',
      tagline: 'Combine scientific domain depth with computational modeling and data pipelines.',
      skillsToDevelop: ['Python / R Scripting', 'Scientific Data Visualization', 'Simulation Basics', 'Version Control'],
      responsibilities: ['Process high-dimensional scientific datasets', 'Validate models', 'Collaborate with wet-lab or field teams'],
      learningRequirements: 'Natural science foundation paired with reproducible coding.',
      progressionPath: ['Computational Intern', 'Bioinformatics / Scientific Analyst', 'Computational Scientist'],
      projectIdeas: ['Genomic Sequence QC Pipeline', 'Climate Anomaly Visualizer'],
      opportunities: ['Bioinformatics Workshops', 'Research Lab Internships'],
    },
    {
      id: 'sustainability-climate-analyst',
      title: 'Sustainability & Environmental Data Analyst',
      tagline: 'Measure environmental impact and guide clean energy or conservation initiatives.',
      skillsToDevelop: ['Life-Cycle Assessment', 'GIS / Spatial Basics', 'Carbon Accounting', 'Policy Reporting'],
      responsibilities: ['Quantify emissions and resource use', 'Evaluate sustainability programs', 'Prepare clear impact reports'],
      learningRequirements: 'Science fundamentals plus quantitative environmental assessment tools.',
      progressionPath: ['Sustainability Intern', 'Environmental Analyst', 'Sustainability Strategy Lead'],
      projectIdeas: ['Campus Energy & Waste Audit', 'Local Urban Heat Island Map'],
      opportunities: ['Climate Fellowships', 'CleanTech Case Competitions'],
    },
    {
      id: 'science-communication-specialist',
      title: 'Science Communicator & Technical Writer',
      tagline: 'Make complex research accessible to students, policymakers, and industry.',
      skillsToDevelop: ['Plain-Language Synthesis', 'Data Journalism', 'Literature Review', 'Visual Explainers'],
      responsibilities: ['Translate peer-reviewed research', 'Produce educational explainers', 'Fact-check technical claims'],
      learningRequirements: 'Deep scientific literacy and clear, accurate storytelling.',
      progressionPath: ['Science Writing Fellow', 'Technical Content Specialist', 'Editorial Director'],
      projectIdeas: ['Illustrated Explainer of CRISPR or Battery Tech', 'Monthly Research Digest'],
      opportunities: ['AAAS / Science Media Internships', 'Science Writing Contests'],
    },
    {
      id: 'quality-rd-technologist',
      title: 'R&D Quality & Formulation Specialist',
      tagline: 'Ensure scientific products, materials, or diagnostics meet strict safety and performance standards.',
      skillsToDevelop: ['Quality Control Testing', 'Standard Operating Procedures', 'Root-Cause Analysis', 'Documentation'],
      responsibilities: ['Validate lab test methods', 'Investigate variance', 'Maintain compliance records'],
      learningRequirements: 'Laboratory discipline and statistical quality control.',
      progressionPath: ['QA Lab Analyst', 'R&D Specialist', 'Quality & R&D Manager'],
      projectIdeas: ['Lab Calibration Tracking Workbook', 'Material Testing Comparison Report'],
      opportunities: ['Pharma/Materials Internships', 'Analytical Chemistry Workshops'],
    },
  ],
};

function getStreamTracks(stream?: string) {
  if (stream && STREAM_CAREERS[stream]) return STREAM_CAREERS[stream];
  return [
    STREAM_CAREERS.engineering_tech[0],
    STREAM_CAREERS.commerce_finance[1],
    STREAM_CAREERS.arts_design_humanities[0],
    STREAM_CAREERS.science_research[2],
    STREAM_CAREERS.medical_healthcare[0],
  ];
}

export function buildFallbackCareerDiscovery(profile: ProfileInput) {
  const tracks = getStreamTracks(profile.stream);
  const userSkills = profile.currentSkills?.length ? profile.currentSkills : ['Communication', 'Problem Solving'];
  const interests = profile.interests?.length ? profile.interests : ['Continuous Learning'];
  const name = profile.displayName || 'Explorer';

  const recommendations = tracks.map((t, index) => {
    const matched = userSkills.slice(0, 2);
    return {
      id: t.id,
      title: t.title,
      matchScore: Math.max(74, 93 - index * 4),
      tagline: t.tagline,
      whyItMatches: `Offline preview match for ${name}: aligns with your ${profile.stream?.replace(/_/g, ' ') || 'interdisciplinary'} background, interests in ${interests.slice(0, 2).join(', ')}, and stated goals (${profile.ambitions || 'building practical skills'}).`,
      dayInLife: `A typical week blends focused deep work (${t.responsibilities[0]}), collaboration with peers, and iterative learning.`,
      relevantSkillsUserHas: matched,
      skillsToDevelop: t.skillsToDevelop,
      typicalResponsibilities: t.responsibilities,
      learningRequirements: t.learningRequirements,
      progressionPath: t.progressionPath,
      projectIdeas: t.projectIdeas,
      relatedOpportunities: t.opportunities,
      compensationNote: 'Compensation varies significantly by country, employer size, and experience. Configure live Gemini AI or check local verified job boards for regional ranges.',
    };
  });

  return {
    analysisSummary: `Offline preview profile summary for ${name}: based on your ${profile.educationLevel?.replace(/_/g, ' ') || 'current'} stage, strengths (${(profile.strengths || ['Curiosity']).join(', ')}), and ${profile.hoursPerWeek || 8} hrs/week availability, here are five structured paths to compare.`,
    strengthsObserved: profile.strengths?.length ? profile.strengths : ['Self-directed curiosity', 'Willingness to learn'],
    growthOpportunities: [
      'Translate interests into 1–2 tangible portfolio artifacts',
      'Build consistent weekly deliberate practice habits',
    ],
    recommendations,
    generatedAt: new Date().toISOString(),
    sourceMode: 'offline_preview' as const,
    disclaimer:
      'Offline Preview Mode: Server GEMINI_API_KEY is not configured. These structured recommendations are deterministic previews, not live Gemini AI analysis or diagnostic predictions.',
  };
}

export function buildFallbackRoadmap(careerTitle: string, hoursPerWeek: number) {
  const safeHours = Math.max(2, Math.min(45, hoursPerWeek || 8));
  const dailyMinutes = Math.max(20, Math.round((safeHours * 60) / 7));

  return {
    id: `roadmap-${Date.now()}`,
    careerTitle,
    hoursPerWeek: safeHours,
    overview: `Offline preview ${safeHours} hr/week roadmap for ${careerTitle}. Paced realistically around ~${dailyMinutes} mins/day so you build foundational literacy, a practical artifact, and career readiness without burnout.`,
    estimatedDuration: safeHours >= 15 ? '8–10 weeks' : '12–16 weeks',
    milestones: [
      {
        id: 'ms-1',
        title: 'Foundations & Mental Models',
        timeframe: 'Weeks 1–2',
        objectives: [
          `Map the core workflows and vocabulary of ${careerTitle}`,
          'Set up your learning workspace and curated external study list',
        ],
        assessment: 'Explain 3 core concepts in your own words inside a study note.',
        suggestedProject: `Mini Case Study: Deconstruct one real-world ${careerTitle} example`,
        requiredSkills: ['Domain Literacy', 'Structured Note-Taking'],
      },
      {
        id: 'ms-2',
        title: 'Applied Practice & Mini-Project',
        timeframe: 'Weeks 3–6',
        objectives: [
          'Practice core technical or domain methods through small exercises',
          'Build and document a portfolio-worthy project in Project Studio',
        ],
        assessment: 'Complete your first end-to-end project checklist and peer/self review.',
        suggestedProject: `Hands-on Portfolio Build for ${careerTitle}`,
        requiredSkills: ['Applied Execution', 'Problem Decomposition'],
      },
      {
        id: 'ms-3',
        title: 'Professional Identity & Opportunity Readiness',
        timeframe: 'Weeks 7–8',
        objectives: [
          'Translate project outcomes into concise resume & LinkedIn bullet points',
          'Practice role-specific interview questions and track 3 target opportunities',
        ],
        assessment: 'Complete 1 mock interview reflection and export an updated resume.',
        suggestedProject: 'Portfolio Showcase Summary & Mock Interview Prep',
        requiredSkills: ['Storytelling', 'Interview Readiness'],
      },
    ],
    tasks: [
      {
        id: 'task-1',
        title: `Study core foundations of ${careerTitle}`,
        description: `Spend ${dailyMinutes} minutes reviewing core concepts and summarizing key takeaways.`,
        frequency: 'daily' as const,
        phase: 'Weeks 1–2: Foundations',
        estimatedMinutes: dailyMinutes,
        skillTag: 'Core Literacy',
        completed: false,
        xpReward: 25,
      },
      {
        id: 'task-2',
        title: 'Complete one Skill Development quiz',
        description: 'Test your understanding with a short practice exercise and check explanations.',
        frequency: 'weekly' as const,
        phase: 'Weeks 1–2: Foundations',
        estimatedMinutes: 45,
        skillTag: 'Self-Assessment',
        completed: false,
        xpReward: 40,
      },
      {
        id: 'task-3',
        title: 'Scope your first hands-on project in Project Studio',
        description: 'Define problem statement, tools, and 4 concrete build steps.',
        frequency: 'weekly' as const,
        phase: 'Weeks 3–6: Applied Practice',
        estimatedMinutes: 60,
        skillTag: 'Applied Building',
        completed: false,
        xpReward: 50,
      },
      {
        id: 'task-4',
        title: 'Publish monthly progress reflection & update resume',
        description: 'Add completed project learnings to your Resume Builder without exaggerating scope.',
        frequency: 'monthly' as const,
        phase: 'Weeks 7–8: Career Readiness',
        estimatedMinutes: 60,
        skillTag: 'Professional Identity',
        completed: false,
        xpReward: 75,
      },
    ],
    generatedAt: new Date().toISOString(),
    sourceMode: 'offline_preview' as const,
  };
}

export function buildFallbackSkillLesson(skillName: string, level: 'beginner' | 'intermediate' | 'advanced') {
  return {
    skillName,
    level,
    summary: `Offline preview lesson for ${skillName} (${level} level). Add GEMINI_API_KEY on the server for tailored live Gemini explanations.`,
    keyConcepts: [
      {
        title: `Core Principle of ${skillName}`,
        explanation: `At the ${level} stage, focus on understanding why ${skillName} is used in real workflows before memorizing details.`,
        example: `Write down one real problem in your field where ${skillName} directly improves speed, clarity, or accuracy.`,
      },
      {
        title: 'Common Pitfall to Avoid',
        explanation: 'Passive reading without building or testing leads to false confidence.',
        example: 'After 20 minutes of study, immediately create a small 10-minute artifact or mini-analysis.',
      },
    ],
    practiceExercise: `Set a 25-minute timer and create a concise one-page summary or small working sample demonstrating ${skillName} at a ${level} level.`,
    quiz: [
      {
        question: `What is the most effective way to solidify ${skillName} at the ${level} stage?`,
        options: [
          'Only watch lectures without taking notes',
          'Pair concept study with small, verifiable practice exercises',
          'Skip foundational concepts and memorize jargon',
        ],
        correctIndex: 1,
        explanation: 'Active recall and hands-on application reinforce durable skill mastery.',
      },
    ],
    verifiedResources: [
      {
        title: 'Khan Academy — Free Foundational Courses',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org/',
        note: 'Verified third-party educational platform',
      },
      {
        title: 'MIT OpenCourseWare',
        provider: 'MIT OCW',
        url: 'https://ocw.mit.edu/',
        note: 'Verified third-party university materials',
      },
    ],
    sourceMode: 'offline_preview' as const,
  };
}

export function buildFallbackOrbitReply(
  userMessage: string,
  context: { displayName?: string; careerGoal?: string; pendingTasksCount?: number }
) {
  const name = context.displayName || 'there';
  const goal = context.careerGoal || 'exploring your career options';
  const tasksNote =
    typeof context.pendingTasksCount === 'number'
      ? ` You currently have ${context.pendingTasksCount} pending roadmap task(s).`
      : '';

  return {
    reply: `[Offline Preview — Gemini API key not configured on server]\n\nHi ${name}! You're currently focused on **${goal}**.${tasksNote}\n\nRegarding "${userMessage.slice(0, 120)}": break your next move into one 25-minute action today, log your progress in your Roadmap or Project Studio, and review your Readiness breakdown. Once you configure \`GEMINI_API_KEY\` in your server \`.env\`, I will respond with live, deeply personalized Gemini mentorship.`,
    sourceMode: 'offline_preview' as const,
  };
}
