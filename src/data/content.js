// Real company data, drawn from the founders' Upwork and Fiverr profiles (Dec 2026).
// Edit here and every page updates.

export const company = {
  name: 'MelviTech',
  tagline: 'Engineering, intelligence & growth, under one roof.',
  taglineLead: 'Engineering, intelligence & growth,',
  taglineAccent: 'under one roof.',
  intro:
    'MelviTech is a founder-led studio of Top Rated engineers building AI agents, RAG knowledge systems, workflow automation, full-stack products and production-grade cloud infrastructure, with a 100% Job Success record and a 5.0★ rating across 25+ client engagements.',
  short:
    'AI agents, automation, full-stack products and cloud & DevOps, delivered by Top Rated engineers with a perfect client record.',
  booking: 'Top Rated on Upwork · Booking Q1 2027',
  email: 'hello@melvitech.com',
  description:
    'MelviTech: Top Rated AI & automation engineers. AI agents, RAG, n8n & Make automation, full-stack Python / Next.js products, AWS DevOps and CRM growth systems. 100% Job Success, 5.0★ client rating.',
}

export const nav = [
  { label: 'Home', to: '/', hint: 'Start here' },
  { label: 'Expertise', to: '/expertise', hint: 'Eight capabilities' },
  { label: 'Approach', to: '/approach', hint: 'Idea to scale' },
  { label: 'Selected Work', to: '/work', hint: 'Case studies' },
  { label: 'People', to: '/people', hint: 'Leadership' },
  { label: 'Contact', to: '/contact', hint: 'Start a project' },
]

export const heroChips = ['AI agents & RAG', 'n8n · Make · Zapier', 'AWS · DevOps · SRE', 'Full-stack Python & Next.js']

// Combined, verifiable figures from the founders' Upwork and Fiverr profiles (Dec 2026).
export const stats = [
  { value: 25, suffix: '+', label: 'Client engagements' },
  { value: 100, suffix: '%', label: 'Job Success Score' },
  { value: 5.0, suffix: '★', label: 'Average client rating', decimals: 1 },
  { value: 800, suffix: '+', label: 'Hours of delivery' },
]

export const sections = {
  services: {
    eyebrow: 'Services',
    title: 'Everything you need to',
    highlight: 'build, automate and grow',
    text: 'Eight connected capabilities, from AI agents and automation to cloud infrastructure. Use one, combine several, or let us run the whole stack alongside your team.',
  },
  work: {
    eyebrow: 'Featured Work',
    title: 'Real client work,',
    highlight: 'five-star outcomes',
    text: 'A selection of shipped engagements across AI products, automation, DevOps and growth systems, every one closed with a 5.0★ review. Open any card for the full story.',
  },
  process: {
    eyebrow: 'How We Work',
    title: 'A clear path from',
    highlight: 'idea to scale',
    text: "Four phases, 0–4 hour response times and regular demos. You always know what's shipping and why.",
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'What clients say',
    highlight: 'about us',
    text: 'Verified reviews from clients on Upwork and Fiverr.',
  },
  leadership: {
    eyebrow: 'Leadership',
    title: 'Led by founders who',
    highlight: 'still build',
    text: 'MelviTech is founder-led. Both founders are Top Rated engineers with 100% Job Success, and the people you meet on the first call are the ones writing the code.',
  },
  contact: {
    eyebrow: 'Book a Consultation',
    title: 'Tell us about your',
    highlight: 'next project',
    text: "Share a few details and we'll reply within a few hours with a clear plan, pricing and a free discovery call.",
  },
}

export const serviceCategories = ['All', 'Build', 'Intelligence', 'Infrastructure', 'Growth', 'Advisory']

export const services = [
  { id: 'fullstack', icon: 'code', category: 'Build', title: 'Full-Stack Development', text: 'Production-ready SaaS platforms, MVPs, e-commerce storefronts and APIs in Python, Node.js, React and Next.js, built to scale from day one.', points: ['SaaS platforms & MVPs', 'React / Next.js front ends', 'Python & Node.js APIs'] },
  { id: 'ai', icon: 'brain', category: 'Intelligence', title: 'AI Agents & RAG', text: 'Custom AI agents, copilots, voice receptionists and RAG / GraphRAG knowledge systems on GPT-4o, Claude and DeepSeek that actually know your business data.', points: ['AI agents & copilots', 'RAG & GraphRAG systems', 'OCR + NLP document AI'] },
  { id: 'automation', icon: 'bolt', category: 'Intelligence', title: 'Workflow Automation', text: 'Error-proofed automations in n8n, Make and Zapier connecting CRMs, email, databases and internal tools, with custom code wherever no-code falls short.', points: ['n8n · Make · Zapier', 'Webhooks & REST APIs', 'Custom Python / Node scripts'] },
  { id: 'cloud', icon: 'cloud', category: 'Infrastructure', title: 'Cloud, DevOps & SRE', text: 'AWS and Azure architecture, Kubernetes (EKS), Terraform, CI/CD and observability, run by engineers who do DevOps for production systems every day.', points: ['AWS · Azure · EKS', 'Terraform & CI/CD', 'Splunk & site reliability'] },
  { id: 'design', icon: 'pen', category: 'Build', title: 'UI/UX & Front-End', text: 'Responsive, conversion-focused interfaces and landing pages with careful attention to detail and quick turnaround on revisions.', points: ['Responsive web UI', 'Landing pages', 'Design-to-code delivery'] },
  { id: 'pm', icon: 'kanban', category: 'Advisory', title: 'Project & Product Management', text: 'Milestone-based delivery, clear scoping and proactive communication that keeps launches on time, and often ahead of schedule.', points: ['Scoping & milestones', 'Fixed-price delivery', 'Weekly progress demos'] },
  { id: 'sales', icon: 'target', category: 'Growth', title: 'CRM & Lead Automation', text: 'GoHighLevel, HubSpot, Apollo and LinkedIn Sales Navigator pipelines with clean data sync, automated follow-up and real-time reporting dashboards.', points: ['GoHighLevel & HubSpot', 'Apollo & Sales Navigator', 'Pipeline dashboards'] },
  { id: 'consulting', icon: 'compass', category: 'Advisory', title: 'Consulting & Training', text: 'Architecture reviews, AWS and DevOps training, and DevOps/SRE career coaching, so your team owns what we build.', points: ['Architecture reviews', 'AWS & DevOps training', 'SRE career coaching'] },
]

export const projectCategories = ['All', 'Full-Stack SaaS', 'AI Automation', 'Cloud & DevOps', 'B2B Growth']

// Real engagements from Upwork and Fiverr. Client names are withheld; "art" picks the illustration.
export const projects = [
  { id: 'ai-task-management', art: 'ledgerflow', tag: 'Full-Stack SaaS', title: 'AI-Powered Task Management Platform', client: 'Upwork client · Productivity SaaS', summary: 'A complex AI productivity concept turned into a high-performing production app.', problem: 'The client had an ambitious "AI-powered task management" idea with smart prioritization and assistance, but no technical team to turn the concept into a dependable product.', solution: 'A full-stack application with AI-assisted task creation, prioritization and summaries, built on a modern Python / Next.js stack with LLM integrations and a clean, fast interface.', stack: ['Next.js', 'Python', 'OpenAI API', 'Stack AI', 'PostgreSQL', 'AWS'], strategy: 'Delivered in fixed-price milestones over six months, shipping usable increments early and refining the AI features with the client at every stage.', impact: [{ value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 6, suffix: ' mo', label: 'Concept to production' }, { value: 100, suffix: '%', label: 'Milestones delivered' }] },
  { id: 'rag-knowledge-base', art: 'supportpilot', tag: 'AI Automation', title: 'RAG Knowledge Base & Support Automation', client: 'MelviTech product · B2B SaaS', summary: 'An AI knowledge assistant that answers support questions straight from your own docs.', problem: 'B2B SaaS support teams answer the same questions every day, while the answers already sit in docs, wikis and past tickets that nobody can search quickly.', solution: 'A retrieval-augmented pipeline on GPT-4 and ChromaDB that ingests company knowledge, answers with source-grounded responses and hands off to a human when unsure.', stack: ['Python', 'GPT-4', 'LangChain', 'ChromaDB', 'FastAPI', 'Next.js'], strategy: 'Built as a reusable product so new clients go live on their own content in days, not months.', impact: [{ value: 24, suffix: '/7', label: 'Always-on answers' }, { value: 100, suffix: '%', label: 'Grounded in your docs' }, { value: 1, suffix: ' wk', label: 'Typical go-live' }] },
  { id: 'devops-sre', art: 'atlas', tag: 'Cloud & DevOps', title: 'Senior DevOps & Site Reliability Engagement', client: 'Upwork client · Production platform', summary: 'Embedded senior DevOps and SRE support for a live production platform.', problem: 'A growing platform needed reliable CI/CD, better observability and senior hands to keep production stable while the product team shipped.', solution: 'Hardened CI/CD pipelines, Splunk-based logging and alerting, and day-to-day reliability engineering delivered as part of the client team.', stack: ['CI/CD', 'Splunk', 'Docker', 'Kubernetes', 'Terraform', 'AWS'], strategy: 'Worked hourly alongside the in-house team, documenting every change so the team could own it after hand-off.', impact: [{ value: 97, suffix: 'h', label: 'Hands-on SRE delivery' }, { value: 3.5, suffix: ' mo', label: 'Embedded with the team', decimals: 1 }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }] },
  { id: 'invoice-ocr-nlp', art: 'opsbrain', tag: 'AI Automation', title: 'Invoice & Receipt Intelligence (OCR + NLP)', client: 'Upwork client · Finance operations', summary: 'Automatic extraction and classification of text from invoices and receipts.', problem: 'Invoices and receipts arrived in every format imaginable, and staff were keying data in by hand. The original brief was difficult and loosely defined.', solution: 'An OCR pipeline on Tesseract with NLP classification that pulls out vendors, totals, dates and line items and sorts each document automatically.', stack: ['Python', 'Tesseract OCR', 'NLP', 'OpenCV', 'FastAPI'], strategy: 'Turned a vague brief into a clear scope up front, then delivered a fixed-price solution that, in the client\'s words, "works perfectly".', impact: [{ value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 100, suffix: '%', label: 'Fixed-price scope delivered' }, { value: 7, suffix: ' mo', label: 'Ongoing partnership' }] },
  { id: 'crm-lead-automation', art: 'pipeline-engine', tag: 'B2B Growth', title: 'CRM & Lead Management Automation', client: 'Upwork clients · B2B services', summary: 'Apollo, HighLevel and LinkedIn wired into one automated lead pipeline.', problem: 'Leads were scattered across Apollo exports, LinkedIn and spreadsheets, with follow-ups depending on someone remembering to send them.', solution: 'Automated lead capture and enrichment into GoHighLevel, sequenced follow-ups, LinkedIn Sales Navigator workflows and an automated LinkedIn job-search engine, plus coaching so the team could run it.', stack: ['GoHighLevel', 'Apollo.io', 'LinkedIn Sales Navigator', 'n8n', 'Make', 'Python'], strategy: 'Mapped the funnel end to end, automated the highest-volume steps first and trained the team to own the system.', impact: [{ value: 4, suffix: ' tools', label: 'Unified into one pipeline' }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 100, suffix: '%', label: 'Follow-ups automated' }] },
  { id: 'ai-education-platform', art: 'orbit', tag: 'Full-Stack SaaS', title: 'AI-Powered Education Platform', client: 'Upwork client · EdTech', summary: 'An AI learning platform built on Cloudflare\'s edge for speed worldwide.', problem: 'An education startup needed its AI learning platform built fast, globally performant and on a lean infrastructure budget.', solution: 'A platform foundation on Cloudflare Workers and edge storage with AI-driven learning features and a collaborative build process.', stack: ['Cloudflare Workers', 'React', 'TypeScript', 'OpenAI API', 'D1 / R2'], strategy: 'A tight build window with frequent check-ins; the client described the team as "very forthcoming and hardworking".', impact: [{ value: 3.5, suffix: ' wks', label: 'Build window', decimals: 1 }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 100, suffix: '%', label: 'Edge-deployed' }] },
  { id: 'mvp-in-24-hours', art: 'ledgerflow', tag: 'Full-Stack SaaS', title: 'Build & Ship an MVP in 24 Hours', client: 'Upwork client · Early-stage startup', summary: 'From idea to a live, clickable product in a single day.', problem: 'A founder needed a working MVP in front of users and investors immediately, not in three months.', solution: 'A rapid build combining Bubble.io for speed with React components where custom behavior mattered, plus a no-code landing page to start collecting sign-ups.', stack: ['Bubble.io', 'React', 'No-code', 'Landing page'], strategy: 'Ruthless scoping to the one core flow, then a 24-hour sprint and fast follow-up iterations.', impact: [{ value: 24, suffix: 'h', label: 'Idea to live MVP' }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 1, suffix: '', label: 'Core flow, done right' }] },
  { id: 'python-automation', art: 'opsbrain', tag: 'AI Automation', title: 'Python & Workflow Automation Program', client: 'Upwork client · Operations', summary: 'A months-long programme of Python scripts and n8n workflows removing manual work.', problem: 'Repetitive operations tasks were eating the team\'s week, spread across tools that didn\'t talk to each other.', solution: 'A library of Python automations and n8n workflows with webhooks, API integrations and error handling designed to scale with the business.', stack: ['Python', 'n8n', 'REST APIs', 'Webhooks', 'PostgreSQL', 'AWS Lambda'], strategy: 'Shipped automations continuously over four months, prioritized by hours saved.', impact: [{ value: 4, suffix: ' mo', label: 'Continuous delivery' }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 100, suffix: '%', label: 'Client endorsed' }] },
  { id: 'aws-enablement', art: 'atlas', tag: 'Cloud & DevOps', title: 'AWS Cloud Enablement & Training', client: 'Upwork & Fiverr clients · Cloud teams', summary: 'Hands-on AWS training, Lambda and database setup, and DevOps consulting.', problem: 'Teams moving to AWS and Azure needed both working infrastructure and the know-how to run it themselves.', solution: 'Hands-on AWS training across CodePipeline, CloudFormation, OpsWorks and Cloud9, AWS Lambda and database setup, and DevOps containerization and consulting.', stack: ['AWS Lambda', 'CloudFormation', 'CodePipeline', 'Azure DevOps', 'Docker'], strategy: 'Learn-by-building: every session ends with something running in the client\'s own account.', impact: [{ value: 3, suffix: ' mo', label: 'Training programme' }, { value: 5.0, suffix: '★', label: 'Average rating', decimals: 1 }, { value: 9, suffix: '', label: 'Five-star Fiverr reviews' }] },
  { id: 'react-ecommerce', art: 'orbit', tag: 'Full-Stack SaaS', title: 'React E-Commerce Storefront', client: 'Upwork client · Retail', summary: 'A stunning, responsive storefront delivered in about a week.', problem: 'A retailer needed a modern, mobile-friendly storefront quickly, without sacrificing polish.', solution: 'A responsive React and Bootstrap front end with a clean product catalog, fast pages and quick revision cycles.', stack: ['React', 'React Bootstrap', 'JavaScript', 'REST APIs'], strategy: 'Short feedback loops and proactive communication; the client said it "exceeded all expectations".', impact: [{ value: 8, suffix: ' days', label: 'Brief to launch' }, { value: 5.0, suffix: '★', label: 'Client rating', decimals: 1 }, { value: 100, suffix: '%', label: 'Responsive' }] },
]

export const process = [
  { n: '01', title: 'Discovery & Consulting', text: 'We map goals, constraints and opportunities, then reply with a clear plan, fixed scope and pricing.', items: ['Free discovery call', 'Technical audit', 'Scope & roadmap'] },
  { n: '02', title: 'Architecture & Design', text: 'We architect the right solution from the start, to avoid expensive technical debt and maximize ROI.', items: ['System design', 'UI/UX prototypes', 'Risk & cost plan'] },
  { n: '03', title: 'Build & Automate', text: 'Milestone-based delivery with CI/CD, automated testing and regular demos so you always see real progress.', items: ['Milestone delivery', 'QA & automation', 'Regular demos'] },
  { n: '04', title: 'Launch, Scale & Support', text: 'We launch with monitoring and documentation, then stay on to optimize, support and train your team.', items: ['Zero-downtime launch', 'Observability', 'Training & hand-off'] },
]

// Verified client reviews from Upwork and Fiverr (trimmed with … where shortened).
export const testimonials = [
  { quote: 'Exceptional experience from start to finish. Sheraz is a true expert in AI and application development.', name: 'Upwork Client', role: 'AI-Powered Task Management App', outcome: '5.0★ · Verified review' },
  { quote: 'Sheryar is one of the best professionals I’ve worked with. He consistently goes above and beyond to make sure his clients are taken care of.', name: 'Upwork Client', role: 'AWS Training engagement', outcome: '5.0★ · Verified review' },
  { quote: 'I have worked with many developers, but Sheraz stands out for his consistency and skill. He handled multiple AI work streams for me, always delivering ahead of schedule…', name: 'Upwork Client', role: 'Generative AI work streams', outcome: '5.0★ · Verified review' },
  { quote: 'Sheryar delivered a stunning, responsive eCommerce website that exceeded all expectations.', name: 'Upwork Client', role: 'React E-Commerce Platform', outcome: '5.0★ · Verified review' },
  { quote: 'Highly impressed with the quality and delivery of this project. He took a difficult job description and delivered a professional … solution that works perfectly.', name: 'Upwork Client', role: 'OCR + NLP document intelligence', outcome: '5.0★ · Verified review' },
  { quote: '…His exceptional skills and dedication enabled him to deliver the project two days ahead of schedule.', name: 'Fiverr Client', role: 'DevOps project', outcome: '5.0★ · Verified review' },
  { quote: 'He completely understood the issue at hand and utilized his resource to ensure we could make my project work.', name: 'Fiverr Client', role: 'DevOps Consulting · United States', outcome: 'Ongoing collaboration' },
]

export const leaders = [
  { role: 'CEO', name: 'Sheryar Karim', initials: 'SK', photo: '/images/sheryar-karim.jpg', blurb: 'Full-stack and automation engineer who bridges complex software engineering and hyper-efficient automation. Sheryar architects production-ready AI workflows, agentic systems and robust API integrations in n8n, Make, Python and Node.js, and owns every client relationship from first call to launch.', creds: ['Top Rated on Upwork', '100% Job Success', '670+ hours delivered', 'English · German · Spanish'] },
  { role: 'Co-Founder', name: 'Sheraz Karim', initials: 'SZ', photo: '/images/sheraz-karim.png', blurb: 'Full-stack AI engineer with 7+ years across GenAI, AI agents, RAG / GraphRAG, MLOps and DevOps. A working DevOps engineer on production systems, Sheraz leads MelviTech\'s AI and cloud practice across AWS, Kubernetes, Terraform, Databricks and Snowflake.', creds: ['Top Rated on Upwork', '100% Job Success', '5.0★ on Fiverr', '7+ years experience'] },
]

export const budgets = ['Under $10k', '$10k – $25k', '$25k – $75k', '$75k – $150k', '$150k+', 'Not sure yet']
export const timelines = ['ASAP (< 1 month)', '1 – 3 months', '3 – 6 months', '6+ months', 'Flexible']

export const socials = [
  { label: 'Upwork · Sheryar', href: 'https://www.upwork.com/freelancers/~01a8dc6133096a2b4c' },
  { label: 'Upwork · Sheraz', href: 'https://www.upwork.com/freelancers/~0120e5107410edbd72' },
  { label: 'Fiverr', href: 'https://www.fiverr.com/sherazkarim308' },
  { label: 'LinkedIn', href: '#' },
]

export const icons = {
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  brain: 'M12 3a4 4 0 00-4 4v1a3 3 0 00-2 5 3 3 0 002 5 4 4 0 008 0 3 3 0 002-5 3 3 0 00-2-5V7a4 4 0 00-4-4zM12 3v18',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  cloud: 'M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18H7z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z',
  kanban: 'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v6h-4z',
  target: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 18a6 6 0 100-12 6 6 0 000 12zM12 14a2 2 0 100-4 2 2 0 000 4z',
  compass: 'M12 22a10 10 0 100-20 10 10 0 000 20zM16 8l-2 6-6 2 2-6 6-2z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}
