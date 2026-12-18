import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Laptop,
  Code2,
  Palette,
  Bot,
  CheckCircle2,
  Zap,
  ExternalLink,
  Layers,
  ShieldCheck,
  Cpu,
  BarChart3,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ======================================================
// TYPES & DATA DEFINITIONS
// ======================================================

type CategoryType =
  | "All"
  | "Websites"
  | "Mobile App"
  | "Web App"
  | "Software Development"
  | "Design"
  | "AI";

interface ProjectItem {
  id: string;
  title: string;
  category: "Websites" | "Mobile App" | "Web App" | "Software Development" | "Design" | "AI";
  subtitle: string;
  desc: string;
  image: string;
  tags: string[];
  metrics: string;
  impactLabel: string;
  featured?: boolean;
}

const categories: { label: CategoryType; icon: React.ElementType }[] = [
  { label: "All", icon: Layers },
  { label: "Websites", icon: Globe },
  { label: "Mobile App", icon: Smartphone },
  { label: "Web App", icon: Laptop },
  { label: "Software Development", icon: Code2 },
  { label: "Design", icon: Palette },
  { label: "AI", icon: Bot },
];

const projectsData: ProjectItem[] = [
  // AI
  {
    id: "ai-1",
    title: "OmniCognition AI Agent Platform",
    category: "AI",
    subtitle: "Enterprise Autonomous Agent & RAG Pipeline",
    desc: "Autonomous LLM agents trained on proprietary enterprise knowledge bases to automatically process unstructured documents and execute API workflows.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    tags: ["Python", "LangChain", "OpenAI", "Pinecone", "FastAPI"],
    metrics: "78% Faster",
    impactLabel: "Doc Processing Time",
    featured: true,
  },
  {
    id: "ai-2",
    title: "MediAssist Diagnostic Copilot",
    category: "AI",
    subtitle: "Clinical Decision Support System",
    desc: "HIPAA-compliant conversational AI copilot that synthesizes patient EHR records and suggests differential diagnostic checklists to physicians in real time.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
    tags: ["PyTorch", "RAG Pipeline", "FastAPI", "React", "Vector DB"],
    metrics: "99.4%",
    impactLabel: "Entity Extraction Accuracy",
  },

  // MOBILE APP
  {
    id: "mobile-1",
    title: "PayPulse Neo-Banking App",
    category: "Mobile App",
    subtitle: "Cross-Platform Digital Banking & UPI Gateway",
    desc: "A fintech mobile app featuring biometric login, instant peer-to-peer transfers, physical/virtual debit card controls, and automated savings jars.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
    tags: ["Flutter", "Node.js", "Redis", "PCI-DSS", "Biometrics"],
    metrics: "500K+",
    impactLabel: "Monthly Active Users",
    featured: true,
  },
  {
    id: "mobile-2",
    title: "FleetX Driver & Delivery App",
    category: "Mobile App",
    subtitle: "Real-Time Courier & Last-Mile Logistics",
    desc: "High-accuracy turn-by-turn routing, live proof-of-delivery signature captures, customer chat, and offline order synchronization for logistics fleets.",
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=1000",
    tags: ["React Native", "Mapbox SDK", "WebSockets", "Golang"],
    metrics: "4.8 ★",
    impactLabel: "App Store Rating",
  },

  // WEBSITES
  {
    id: "web-1",
    title: "Nexus Global Capital Portal",
    category: "Websites",
    subtitle: "High-Performance Financial Corporate Web",
    desc: "Next-generation corporate website built with headless architecture, delivering ultra-fast 99+ Google Lighthouse scores, investor dashboards, and dynamic CMS.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    tags: ["Next.js", "Tailwind CSS", "Storyblok", "TypeScript", "Vercel"],
    metrics: "0.6s",
    impactLabel: "Avg Page Load Time",
  },
  {
    id: "web-2",
    title: "VogueAura Luxury E-Commerce",
    category: "Websites",
    subtitle: "Headless High-Converting Storefront",
    desc: "Modern headless Shopify storefront with smooth micro-interactions, algorithmic product recommendations, and custom one-click checkout flows.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000",
    tags: ["React", "Shopify Plus", "GraphQL", "Tailwind CSS", "Stripe"],
    metrics: "+42%",
    impactLabel: "Checkout Conversion",
  },

  // WEB APP
  {
    id: "webapp-1",
    title: "CloudTelemetry SaaS Analytics",
    category: "Web App",
    subtitle: "Real-Time Distributed Telemetry Dashboard",
    desc: "A high-concurrency cloud monitoring SaaS web application visualizing millions of server events per second with customizable anomaly detection charts.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    tags: ["React", "TypeScript", "D3.js", "NestJS", "ClickHouse"],
    metrics: "10M+",
    impactLabel: "Events Handled / Min",
    featured: true,
  },
  {
    id: "webapp-2",
    title: "EduCore Cohort LMS Platform",
    category: "Web App",
    subtitle: "Live Interactive Learning & Video Streaming",
    desc: "Interactive education web app featuring sub-second live video classes, collaborative code sandbox, automated quiz evaluation, and student certificates.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000",
    tags: ["Next.js", "WebRTC", "Node.js", "PostgreSQL", "Tailwind"],
    metrics: "120K+",
    impactLabel: "Active Learners",
  },

  // SOFTWARE DEVELOPMENT
  {
    id: "soft-1",
    title: "ApexSupply Enterprise ERP",
    category: "Software Development",
    subtitle: "Multi-Warehouse Inventory & Supply Chain",
    desc: "Comprehensive custom software integrating procurement, supply chain tracking, automated barcode parsing, supplier invoicing, and ledger reconciliation.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000",
    tags: ["Microservices", "Docker", "PostgreSQL", "Go", "React"],
    metrics: "100%",
    impactLabel: "Inventory Accuracy",
  },
  {
    id: "soft-2",
    title: "PaySwitch Financial Ledger Switch",
    category: "Software Development",
    subtitle: "B2B AEPS, BBPS & Instant Payout Engine",
    desc: "High-throughput transaction routing switch with automated failover, real-time settlement reporting, and banking grade encryption.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1000",
    tags: ["Golang", "gRPC", "Kafka", "Redis Cluster", "AWS"],
    metrics: "4,500+",
    impactLabel: "TPS Peak Throughput",
  },

  // DESIGN
  {
    id: "des-1",
    title: "Quantum Enterprise Design System",
    category: "Design",
    subtitle: "Tokenized UI/UX Library & Component System",
    desc: "End-to-end atomic design system created in Figma with 300+ accessible components, automated dark/light mode tokens, and synchronized React code stubs.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000",
    tags: ["Figma", "Design Tokens", "Accessibility (WCAG)", "UI/UX"],
    metrics: "3x Faster",
    impactLabel: "Sprint UI Delivery",
  },
  {
    id: "des-2",
    title: "Veloce Automotive UX/UI Redesign",
    category: "Design",
    subtitle: "Next-Gen Connected Vehicle Dashboard UX",
    desc: "Futuristic digital cluster, infotainment center console, and companion mobile application designed for electric vehicles with haptic feedback heuristics.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000",
    tags: ["Prototyping", "Motion Design", "Human Interface Guidelines"],
    metrics: "Red Dot",
    impactLabel: "Concept Winner Nominee",
  },
];

// ======================================================
// COMPONENT
// ======================================================

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      <Navbar />

      <main>
        {/* ======================================================
            HERO SECTION
        ====================================================== */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
          {/* Ambient Lighting */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

          {/* Grid lines */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Decorative Rings */}
          <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />

          <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative">
            <div className="max-w-4xl mx-auto text-center">

              {/* Pill Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md">
                <Sparkles size={13} className="text-cyan-400" />
                Case Studies & Proven Impact
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                Our Work That{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                  Defines Excellence.
                </span>
              </h1>

              {/* Description */}
              <p className="max-w-3xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                Explore how Alprocoin engineers bespoke web platforms, AI models,
                mobile apps, and scalable software architectures that solve complex business challenges.
              </p>

              {/* Quick Numbers Bar */}
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl border border-[#1E2E48] bg-[#060D1A]/80 backdrop-blur-xl max-w-3xl mx-auto shadow-2xl">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">250+</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">Shipped Projects</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">99.9%</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">SLA Reliability</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">15+</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">Countries Served</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">100%</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-1">Client IP Ownership</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ======================================================
            INTERACTIVE CATEGORY FILTER BAR
        ====================================================== */}
        <section className="sticky top-[86px] z-30 bg-[#060D1A]/95 backdrop-blur-xl border-y border-[#1E2E48]/80 py-4">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    onClick={() => setSelectedCategory(cat.label)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 ${isSelected
                      ? "bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-105"
                      : "border border-[#1E2E48] bg-[#0A1628] text-slate-300 hover:border-cyan-400/40 hover:text-white hover:bg-[#0E1F36]"
                      }`}
                  >
                    <Icon size={16} className={isSelected ? "text-slate-950" : "text-cyan-400"} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            PROJECTS GRID
        ====================================================== */}
        <section className="py-20 lg:py-28 bg-[#040814] relative">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">

            {/* Grid Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  Showing: <span className="text-cyan-300">{selectedCategory} Projects</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Discover recent client architectures, deployed apps, and UI transformations.
                </p>
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 border border-[#1E2E48] bg-[#060D1A] px-3.5 py-2 rounded-xl">
                Total: <span className="text-cyan-300 font-bold">{filteredProjects.length} Solutions</span>
              </div>
            </div>

            {/* Grid of Cards */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#1E2E48] bg-[#060D1A]/90 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.8)]"
                >
                  {/* Top Image & Badge */}
                  <div>
                    <div className="relative h-56 w-full overflow-hidden bg-[#0A1628]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-[#060D1A]/30 to-transparent" />

                      {/* Category Pill */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#060D1A]/90 backdrop-blur-md border border-cyan-400/30 text-cyan-300 shadow-lg">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          {project.category}
                        </span>
                      </div>

                      {/* Impact Pill Top Right */}
                      <div className="absolute top-4 right-4 bg-[#0A1628]/95 backdrop-blur-md border border-[#1E2E48] px-3 py-1 rounded-xl text-right">
                        <div className="text-xs font-black text-cyan-300">{project.metrics}</div>
                        <div className="text-[9px] font-semibold text-slate-400 uppercase tracking-tighter">
                          {project.impactLabel}
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      <div className="text-xs font-semibold text-cyan-400/90 mb-1">
                        {project.subtitle}
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-3">
                        {project.desc}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-semibold text-slate-300 bg-[#0A1628] border border-[#1E2E48] px-2.5 py-1 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="p-6 pt-0 mt-4 border-t border-[#1E2E48]/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">
                      Enterprise Grade
                    </span>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-cyan-300 group-hover:text-white transition-colors"
                    >
                      Request Architecture
                      <ArrowUpRight size={14} className="text-cyan-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Empty State Fallback */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-20 border border-dashed border-[#1E2E48] rounded-2xl bg-[#060D1A]/50">
                <p className="text-slate-400 text-base">No projects found in this category.</p>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-sm"
                >
                  View All Projects
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ======================================================
            FEATURED CASE STUDY SPOTLIGHT
        ====================================================== */}
        <section className="py-20 lg:py-28 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">

            <div className="relative rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-br from-[#060D1A] via-[#0A1628] to-[#060D1A] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

              <div className="grid lg:grid-cols-2 gap-12 items-center relative">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-6">
                    <Sparkles size={13} />
                    Featured Transformation
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                    Architecting a Zero-Downtime Microservices Switch for 10M+ Users
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    Alprocoin redesigned a high-scale transactional platform for a leading
                    digital services provider, moving from monolithic architecture to a low-latency gRPC
                    distributed network with automated load balancing.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                    <div className="p-4 rounded-xl border border-[#1E2E48] bg-[#060D1A]/80">
                      <div className="text-2xl font-black text-cyan-400">99.999%</div>
                      <div className="text-[11px] font-semibold text-slate-400 uppercase mt-0.5">Uptime Maintained</div>
                    </div>
                    <div className="p-4 rounded-xl border border-[#1E2E48] bg-[#060D1A]/80">
                      <div className="text-2xl font-black text-cyan-400">&lt; 45ms</div>
                      <div className="text-[11px] font-semibold text-slate-400 uppercase mt-0.5">API Latency</div>
                    </div>
                    <div className="p-4 rounded-xl border border-[#1E2E48] bg-[#060D1A]/80 col-span-2 sm:col-span-1">
                      <div className="text-2xl font-black text-cyan-400">Zero</div>
                      <div className="text-[11px] font-semibold text-slate-400 uppercase mt-0.5">Data Inconsistencies</div>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-7 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                  >
                    Discuss Your Architecture <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Dashboard graphic preview */}
                <div className="relative rounded-2xl border border-[#1E2E48] bg-[#040814]/90 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-[#1E2E48] pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      SYS_TELEMETRY // LIVE
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-[#060D1A] border border-[#1E2E48] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-300">
                          <Cpu size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">Cluster Load Balancer</div>
                          <div className="text-[10px] text-slate-400">Healthy (48 Nodes Active)</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-400">99.9% Optimal</span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#060D1A] border border-[#1E2E48] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-300">
                          <ShieldCheck size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">End-to-End Encryption</div>
                          <div className="text-[10px] text-slate-400">AES-256 TLS 1.3 Strict</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-300">Enforced</span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#060D1A] border border-[#1E2E48] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-300">
                          <BarChart3 size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">Transaction Pipeline</div>
                          <div className="text-[10px] text-slate-400">Real-Time Kafka Consumer</div>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-white">4.8k msg/sec</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ======================================================
            BOTTOM CTA
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 bg-[#040814]">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-r from-[#060D1A] via-[#0A1D36] to-[#08182E] px-8 py-14 sm:px-14 lg:px-16 shadow-[0_0_60px_rgba(56,189,248,0.15)] text-center">

            <div className="absolute top-0 left-0 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-3xl mx-auto">
              <div className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
                Let's Build Together
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                Have a Product Idea in Mind?
              </h2>

              <p className="max-w-2xl mx-auto text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                Whether you need an AI agent, high-performance web platform, mobile app, or
                custom software solution, our team is ready to turn your vision into code.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105"
                >
                  Start Your Project
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/hire-resources"
                  className="inline-flex items-center gap-2.5 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white px-8 py-4 rounded-xl font-semibold transition-all hover:border-cyan-400/40"
                >
                  Hire Dedicated Engineers
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;