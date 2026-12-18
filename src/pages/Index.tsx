import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Code2,
  Smartphone,
  Globe2,
  ShoppingBag,
  Layers3,
  Cloud,
  ShieldCheck,
  Database,
  Workflow,
  Building2,
  GraduationCap,
  HeartPulse,
  Truck,
  Landmark,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Headphones,
  WalletCards,
  Network,
  Cpu,
  MessageSquareText,
  Search,
  Zap,
  MonitorSmartphone,
  BriefcaseBusiness,
  Coins,
  AppWindow,
  Flame,
  ArrowUpRight,
  Users
} from "lucide-react";

// ======================================================
// DATA DEFINITIONS (Aligned with Navbar Categories)
// ======================================================

const aiSolutions = [
  {
    icon: Bot,
    title: "AI Agent Development",
    desc: "Autonomous, task-executing agents that connect with databases, APIs, and business systems to perform operations.",
    href: "/ai/ai-agent-development",
    tag: "Autonomous AI"
  },
  {
    icon: BrainCircuit,
    title: "RAG & Copilot Solutions",
    desc: "Custom enterprise retrieval-augmented generation and copilot interfaces trained on your private organizational data.",
    href: "/ai/rag-solutions",
    tag: "Enterprise LLMs"
  },
  {
    icon: MessageSquareText,
    title: "AI Chatbots & Support",
    desc: "Multilingual conversational bots with context retention for 24/7 client support and automatic ticket resolution.",
    href: "/ai/ai-chatbot-development",
    tag: "NLP / Support"
  },
  {
    icon: Workflow,
    title: "Intelligent Automation",
    desc: "End-to-end OCR document parsing, automatic reconciliation, and scheduled multi-step robotic workflows.",
    href: "/ai/ai-automation",
    tag: "Smart Pipelines"
  },
];

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "High-performance iOS, Android, Flutter, and React Native apps optimized for seamless UX and offline reliability.",
    tags: ["iOS & Android", "Flutter", "React Native", "Wearable"],
    href: "/services/mobile-app-development",
  },
  {
    icon: Globe2,
    title: "Web & SaaS Development",
    desc: "Scalable Progressive Web Apps, multi-tenant SaaS architectures, and cloud-native portals built with modern frameworks.",
    tags: ["React / Next.js", "Node.js", "Laravel", "PWA"],
    href: "/services/web-development",
  },
  {
    icon: WalletCards,
    title: "Fintech & Banking Systems",
    desc: "Secure micro-service architectures for AEPS, BBPS, transaction ledgers, digital wallets, and payout gateways.",
    tags: ["Digital Banking", "Payment Gateways", "AEPS / BBPS", "PCI-DSS"],
    href: "/services/software-development",
  },
  {
    icon: Coins,
    title: "Blockchain & Web3",
    desc: "Smart contract development, decentralized apps (dApps), crypto wallets, and tokenized platform ecosystems.",
    tags: ["Smart Contracts", "DeFi", "Wallets", "Web3 APIs"],
    href: "/services/blockchain",
  },
  {
    icon: ShoppingBag,
    title: "Modern E-Commerce",
    desc: "Multi-vendor marketplaces, headless commerce engines, inventory hubs, and omni-channel purchase workflows.",
    tags: ["Headless Commerce", "Shopify", "Magento", "Custom Cart"],
    href: "/services/ecommerce",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps Systems",
    desc: "AWS/GCP architectures, Kubernetes orchestration, CI/CD automated deployment pipelines, and 24/7 server monitoring.",
    tags: ["AWS / Azure", "Docker / K8s", "VPS & Servers", "Cybersecurity"],
    href: "/services/software-development",
  },
];

const onDemandSolutions = [
  {
    title: "Fintech & Digital Banking",
    desc: "Ready-to-deploy platforms for transaction reporting, retailer networks, and payout integrations.",
    category: "Fintech",
    icon: WalletCards,
    href: "/on-demand/fintech",
  },
  {
    title: "Grocery & Multi-Delivery Apps",
    desc: "Live rider tracking, automated dispatch, slot booking, and multi-vendor catalogue management.",
    category: "Logistics",
    icon: ShoppingBag,
    href: "/on-demand/grocery-app-development",
  },
  {
    title: "E-Learning & Video LMS",
    desc: "Live interactive classrooms, student progress analytics, course DRM security, and assessment portals.",
    category: "EdTech",
    icon: GraduationCap,
    href: "/on-demand/e-learning-app-development",
  },
  {
    title: "Telehealth & Clinic Management",
    desc: "HIPAA-compliant video consults, digital prescription generation, and appointment calendars.",
    category: "Healthcare",
    icon: HeartPulse,
    href: "/on-demand",
  },
];

const industries = [
  { icon: Landmark, name: "Banking & Fintech", desc: "Secure transaction processing, micro-finance & compliance." },
  { icon: ShoppingBag, name: "Retail & E-Commerce", desc: "Omnichannel inventory, automated checkouts & customer portals." },
  { icon: Truck, name: "Logistics & Supply", desc: "Real-time dispatch, fleet tracking & warehouse management." },
  { icon: GraduationCap, name: "Education & LMS", desc: "Virtual classrooms, examination portals & student dashboards." },
  { icon: HeartPulse, name: "Healthcare & MedTech", desc: "Telemedicine, EHR integrations & clinical scheduling." },
  { icon: Building2, name: "Enterprise & Real Estate", desc: "ERP modules, lead pipelines & internal workflow engines." },
  { icon: Network, name: "Startups & Scaleups", desc: "Rapid prototype MVPs, scalable architectures & product launch." },
  { icon: Coins, name: "Web3 & Decentralized", desc: "Digital assets, tokenized contracts & DeFi mechanisms." },
];

const techCategories = [
  { name: "Frontend", items: ["React.js", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Angular"] },
  { name: "Backend", items: ["Node.js", "Python", "NestJS", "Laravel", "Go", "Express.js"] },
  { name: "Mobile", items: ["Flutter", "React Native", "Kotlin", "Swift / iOS", "Android Native"] },
  { name: "AI & Data", items: ["OpenAI", "LangChain", "PyTorch", "Pinecone (RAG)", "PostgreSQL", "MongoDB"] },
  { name: "Cloud & Infra", items: ["AWS", "Docker", "Kubernetes", "Redis", "Cloudflare", "Linux / VPS"] },
];

const stats = [
  { value: "250+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime & SLA" },
  { value: "50+", label: "Global Clients" },
  { value: "15+", label: "Countries Served" },
];

const faqs = [
  {
    q: "What services does Alprocoin provide?",
    a: "We engineer full-cycle digital solutions including Custom Software, AI & Autonomous Agents, Fintech & Payment Systems, Mobile Apps (iOS/Android), High-performance Web Platforms, Blockchain, and DevOps Infrastructure.",
  },
  {
    q: "Can you build software around our existing business workflows?",
    a: "Absolutely. We conduct an architectural review of your existing processes, legacy databases, and operational requirements to design custom microservices that integrate smoothly without downtime.",
  },
  {
    q: "How do you guarantee security for Fintech and AI systems?",
    a: "We implement industry-standard encryption (AES-256, TLS 1.3), role-based access control (RBAC), strict sanitization pipelines, and adhere to compliance standards such as PCI-DSS and GDPR.",
  },
  {
    q: "Can we hire dedicated developers for our team?",
    a: "Yes! Through our 'Hire Resources' model, you can onboard vetted full-time or part-time AI engineers, React/Node developers, Flutter specialists, and UI/UX designers dedicated to your sprint cycles.",
  },
  {
    q: "How do we get started with an initial quote or MVP?",
    a: "Simply share your project scope or idea via our contact form. Our technical architects will schedule a discovery call within 24 hours and deliver an actionable execution roadmap with estimations.",
  },
];

// ======================================================
// REUSABLE SECTION HEADING
// ======================================================

const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  text,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
}) => (
  <div className="mx-auto mb-16 max-w-3xl text-center">
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md">
      <Sparkles size={13} className="text-cyan-400" />
      {eyebrow}
    </div>
    <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
      {title}{" "}
      {highlight && (
        <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
          {highlight}
        </span>
      )}
    </h2>
    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
      {text}
    </p>
  </div>
);

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function Index() {
  const [activeTechTab, setActiveTechTab] = useState(0);

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      <Navbar />

      <main>
        {/* ======================================================
            HERO SECTION
        ====================================================== */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          {/* Futuristic ambient radial glow */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

          {/* Subtle tech background grid */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Decorative rings */}
          <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />
          <div className="absolute right-[-4rem] top-44 -z-10 h-[20rem] w-[20rem] rounded-full border border-blue-400/10 pointer-events-none" />

          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
            {/* Left Content */}
            <div>
              {/* Badge */}
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_8px_#FE7E02]" />
                Technology that moves business forward
              </div>

              {/* Main Heading */}
              <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.2rem] text-white">
                We Build Digital Solutions That{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                  Move You Forward.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300 font-normal">
                From custom software and fintech platforms to AI-powered workflows,
                mobile apps and cloud infrastructure — Alprocoin helps turn
                business ideas into reliable, future-ready digital products.
              </p>

              {/* CTA Buttons */}
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-7 py-4 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] hover:-translate-y-0.5"
                >
                  Discuss Your Project
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#1E2E48] bg-[#0A1628]/80 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-[#0E1F36] hover:text-cyan-300"
                >
                  Explore Our Work
                  <ArrowUpRight size={17} className="text-slate-400" />
                </Link>
              </div>

              {/* Trust Checkmarks */}
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-cyan-400" size={17} /> Business-focused delivery
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-cyan-400" size={17} /> Scalable architecture
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-cyan-400" size={17} /> 24/7 Dedicated Support
                </span>
              </div>
            </div>

            {/* Right Card (Interactive Glass Dashboard - Exact match to Screenshot) */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-indigo-500/20 blur-2xl pointer-events-none" />

              <div className="relative rounded-[2rem] border border-[#1E2E48] bg-[#060D1A]/90 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                {/* Header Window Bar */}
                <div className="flex items-center justify-between border-b border-[#1E2E48]/80 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-bold tracking-[.25em] text-slate-400 uppercase">
                    HARYVION / DIGITAL ECOSYSTEM
                  </span>
                </div>

                {/* 4 Feature Cards */}
                <div className="grid grid-cols-2 gap-3.5 py-6">
                  {[
                    {
                      icon: BrainCircuit,
                      title: "AI & Automation",
                      sub: "Intelligent workflows",
                      color: "text-cyan-400",
                      glow: "hover:border-cyan-400/40",
                    },
                    {
                      icon: WalletCards,
                      title: "Fintech",
                      sub: "Connected transactions",
                      color: "text-violet-400",
                      glow: "hover:border-violet-400/40",
                    },
                    {
                      icon: MonitorSmartphone,
                      title: "Web & Mobile",
                      sub: "Digital experiences",
                      color: "text-sky-400",
                      glow: "hover:border-sky-400/40",
                    },
                    {
                      icon: Cloud,
                      title: "Cloud Systems",
                      sub: "Scalable infrastructure",
                      color: "text-emerald-400",
                      glow: "hover:border-emerald-400/40",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className={`group rounded-2xl border border-[#1E2E48] bg-[#0A1628]/90 p-5 transition-all duration-300 hover:-translate-y-1 ${item.glow}`}
                      >
                        <Icon className={`${item.color} mb-6 transition-transform group-hover:scale-110`} size={28} />
                        <div className="font-bold text-white text-sm sm:text-base">{item.title}</div>
                        <div className="mt-1 text-xs text-slate-400">{item.sub}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Progress Strip */}
                <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-sky-500/10 to-blue-500/10 p-4.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        One Technology Partner
                      </div>
                      <div className="mt-1 text-sm sm:text-base font-bold text-white">
                        Idea → Design → Code → Scale
                      </div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-400/30">
                      <Zap size={20} />
                    </div>
                  </div>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#0E1D33]">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_10px_#FE7E02]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            STATS & CAPABILITY BAR
        ====================================================== */}
        <section className="border-y border-[#1E2E48]/80 bg-[#060D1A]/90 py-8 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:divide-x lg:divide-[#1E2E48]/80">
              {stats.map((s, idx) => (
                <div key={s.label} className={`text-center ${idx !== 0 ? "lg:pl-6" : ""}`}>
                  <div className="text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            AI SPOTLIGHT SECTION (Matches Navbar AI Tab)
        ====================================================== */}
        <section className="relative py-24 sm:py-32 overflow-hidden bg-[#040814]">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              eyebrow="Haryvion AI Innovations"
              title="Next-Generation"
              highlight="AI & Automation"
              text="From custom generative AI copilots to autonomous multi-agent pipelines, build intelligence directly into your products."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {aiSolutions.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#1E2E48] bg-[#060D1A]/80 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:bg-[#0A1628] hover:shadow-[0_15px_35px_rgba(56,189,248,0.15)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                          <Icon size={24} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 rounded-full">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.desc}
                      </p>
                    </div>

                    <Link
                      to={item.href}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300 hover:text-white transition-colors"
                    >
                      Explore Capability <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            FULL-SCALE SERVICES (Matches Navbar Services Mega Menu)
        ====================================================== */}
        <section className="relative py-24 sm:py-32 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              eyebrow="Engineered for Scalability"
              title="Full-Cycle"
              highlight="Engineering Services"
              text="Comprehensive technology capabilities under one roof to architect, design, build, and support mission-critical products."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <article
                    key={s.title}
                    className="group flex flex-col justify-between rounded-2xl border border-[#1E2E48] bg-[#0A1628]/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                  >
                    <div>
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-cyan-300 border border-cyan-400/30 group-hover:scale-105 transition-transform">
                        <Icon size={26} />
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {s.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {s.desc}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-[#060D1A] border border-[#1E2E48] px-2.5 py-1 text-[11px] font-semibold text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={s.href}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-white transition-colors"
                    >
                      Learn More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#1E2E48] bg-[#0A1628] px-8 py-3.5 text-sm font-bold text-white transition-all hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
              >
                Browse All Services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ======================================================
            ON-DEMAND & READY PLATFORMS (Matches Navbar On-Demand Tab)
        ====================================================== */}
        <section className="relative py-24 sm:py-32 bg-[#040814] overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              eyebrow="Speed to Market"
              title="Ready-to-Deploy"
              highlight="On-Demand Solutions"
              text="Tested, secure application frameworks tailored for rapid rollout across high-growth industry verticals."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {onDemandSolutions.map((sol) => {
                const Icon = sol.icon;
                return (
                  <article
                    key={sol.title}
                    className="group relative overflow-hidden rounded-2xl border border-[#1E2E48] bg-[#060D1A]/90 p-8 sm:p-9 transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#0A1628]"
                  >
                    <div className="absolute top-0 right-0 h-40 w-40 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 border border-cyan-400/25 p-3">
                        <Icon size={26} />
                      </div>
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                        {sol.category}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {sol.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {sol.desc}
                    </p>

                    <Link
                      to={sol.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-white transition-colors"
                    >
                      Request Architecture Demo <ArrowRight size={15} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            TECHNOLOGY STACK TABS (Matches Navbar Technologies)
        ====================================================== */}
        <section className="py-24 sm:py-32 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              eyebrow="Modern Stack"
              title="Built With Proven"
              highlight="Technologies"
              text="We select high-performance, battle-tested frameworks to ensure long-term stability and effortless scaling."
            />

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2.5 mb-10">
              {techCategories.map((cat, idx) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveTechTab(idx)}
                  className={`rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 ${activeTechTab === idx
                    ? "bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                    : "border border-[#1E2E48] bg-[#0A1628] text-slate-300 hover:border-cyan-400/40 hover:text-white"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Tech Badges Grid */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
              {techCategories[activeTechTab].items.map((tech) => (
                <div
                  key={tech}
                  className="rounded-xl border border-[#1E2E48] bg-[#060D1A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            WHY HARYVION (Security & Standards)
        ====================================================== */}
        <section className="py-24 sm:py-32 bg-[#040814]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10 items-center">
            <div>
              <div className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-cyan-400">
                Why Work With Us
              </div>
              <h2 className="text-3xl font-black leading-tight sm:text-4xl text-white">
                Engineering Integrity, Transparent Milestones.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                We believe in clean code, robust software architectures, and rigorous testing.
                No black-box development — our partners get complete repository access,
                bi-weekly sprints, and ongoing DevOps monitoring.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                >
                  About Our Team <ArrowRight size={16} />
                </Link>
                <Link
                  to="/hire-resources"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1E2E48] bg-[#0A1628] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  Hire Dedicated Developers
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Security-Minded Delivery",
                  desc: "Built with OWASP top-10 defenses, encrypted payloads, and strict rate limits.",
                },
                {
                  icon: Workflow,
                  title: "Agile Sprint Cycles",
                  desc: "Bi-weekly sprint demos and CI/CD automated deployment to staging environments.",
                },
                {
                  icon: Headphones,
                  title: "Post-Launch SLA",
                  desc: "Guaranteed SLA uptime, server monitoring, security patching, and bug fixes.",
                },
                {
                  icon: Database,
                  title: "Scalable Data Design",
                  desc: "Clean relational and NoSQL indexing designed for high concurrencies and analytics.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#1E2E48] bg-[#060D1A]/80 p-6 transition hover:border-cyan-400/40"
                  >
                    <Icon className="mb-4 text-cyan-400" size={26} />
                    <h3 className="font-bold text-white text-base">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            FAQ ACCORDION
        ====================================================== */}
        <section className="py-24 sm:py-32 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Got Questions?"
              title="Frequently Asked"
              highlight="Questions"
              text="Everything you need to know about starting your project with Alprocoin."
            />

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-[#1E2E48] bg-[#0A1628]/90 p-5 open:border-cyan-400/50 open:bg-[#060D1A] transition-all"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white text-sm sm:text-base">
                    {faq.q}
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-cyan-400 transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            HIGH-CONVERTING BOTTOM CTA
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 bg-[#040814]">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-r from-[#060D1A] via-[#0A1D36] to-[#08182E] px-8 py-14 sm:px-14 lg:px-16 shadow-[0_0_60px_rgba(56,189,248,0.15)]">
            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-cyan-400/10 pointer-events-none" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
                  Let's Build Something Impactful
                </div>
                <h2 className="max-w-2xl text-3xl font-black text-white sm:text-4xl lg:text-5xl">
                  Ready to transform your ideas into scalable software?
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                  Speak directly with our senior engineers and architects. Get a complimentary project estimation and architecture overview.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-8 py-4 font-bold text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all hover:bg-cyan-300 hover:scale-105"
                >
                  Get in Touch <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}