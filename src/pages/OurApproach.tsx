import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Sparkles,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Zap,
    ShieldCheck,
    Workflow,
    Cpu,
    Database,
    Terminal,
    GitBranch,
    Activity,
    Layers,
    Server,
    Code2,
    Lock,
    Search,
    Eye,
    MessageSquare,
    FileCode2,
    Gauge,
    Bot,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ======================================================
// APPROACH PHASES DATA
// ======================================================

const phases = [
    {
        step: "01",
        name: "Discovery & Architecture",
        tagline: "Laying the Technical Blueprint",
        desc: "Before writing a single line of code, we dissect your operational workflows, user journeys, data requirements, and security compliance constraints to craft a rock-solid system architecture.",
        deliverables: [
            "Technical Specification Document (SRS)",
            "Database Schema & Entity Models",
            "API Contract & Endpoint Matrix",
            "Cloud Infrastructure Sizing Plan",
        ],
        icon: Search,
    },
    {
        step: "02",
        name: "Design & UX Prototyping",
        tagline: "Designing Intuitive Experiences",
        desc: "We build component-driven design systems in Figma, translating complex functionality into fluid, frictionless UI interfaces validated through interactive prototypes.",
        deliverables: [
            "Atomic UI Component Library",
            "Interactive Figma Prototypes",
            "WCAG 2.1 Accessibility Audit",
            "Light / Dark Responsive Viewports",
        ],
        icon: Layers,
    },
    {
        step: "03",
        name: "Agile Sprints & AI Acceleration",
        tagline: "Rapid, Modular Development",
        desc: "Development is organized into bi-weekly sprints with automated CI/CD staging deployments. We leverage modern frameworks and AI tools to accelerate development speed without compromising code quality.",
        deliverables: [
            "Bi-Weekly Staging Environment Demos",
            "Clean, Modular & Documented Codebase",
            "Full Git Repository Access",
            "Automated CI/CD Build Pipelines",
        ],
        icon: Code2,
    },
    {
        step: "04",
        name: "Rigorous QA & Security Audits",
        tagline: "Zero Compromise on Reliability",
        desc: "We perform automated unit testing, end-to-end integration tests, load/stress simulations, and OWASP top-10 vulnerability assessments before every production release.",
        deliverables: [
            "Automated Unit & Integration Test Suite",
            "OWASP Security Vulnerability Report",
            "Load & Concurrency Stress Analysis",
            "Cross-Browser & Device Matrix Checks",
        ],
        icon: ShieldCheck,
    },
    {
        step: "05",
        name: "Zero-Downtime Deployment",
        tagline: "Seamless Production Rollout",
        desc: "We deploy using containerized Docker & Kubernetes architectures with blue-green or rolling deployment strategies, ensuring your users never face service interruptions.",
        deliverables: [
            "Containerized Cloud Orchestration",
            "SSL, Firewall & DDoS Protection",
            "Automated Database Backup Policies",
            "Production Handover & Runbooks",
        ],
        icon: Server,
    },
    {
        step: "06",
        name: "24/7 SLA & Evolution",
        tagline: "Continuous Growth & Monitoring",
        desc: "Our partnership continues post-launch with proactive server telemetry, security patches, performance tuning, and iterative feature scaling based on live user data.",
        deliverables: [
            "24/7 System Health & Telemetry Logs",
            "Dedicated Technical Account Lead",
            "Guaranteed Incident Response SLAs",
            "Continuous Optimization Sprints",
        ],
        icon: Activity,
    },
];

// ======================================================
// PILLARS DATA
// ======================================================

const engineeringPillars = [
    {
        icon: ShieldCheck,
        title: "Security by Default",
        desc: "AES-256 encryption at rest, TLS 1.3 in transit, strict RBAC permissions, and automated sanitization pipelines are built into the foundation of every product.",
    },
    {
        icon: Zap,
        title: "Performance & Low Latency",
        desc: "Sub-second API response times through intelligent Redis caching layers, optimized SQL indexing, CDN edge caching, and lightweight bundle footprints.",
    },
    {
        icon: GitBranch,
        title: "Absolute Transparency",
        desc: "Direct access to our GitHub repositories, Jira sprint boards, and staging environments. No black-box development or hidden roadblocks.",
    },
    {
        icon: Bot,
        title: "AI-Augmented Velocity",
        desc: "We integrate enterprise AI copilots and automated scaffolding tools into our development pipelines to ship high-grade code up to 2.5x faster.",
    },
];

// ======================================================
// COMPONENT
// ======================================================

const OurApproach = () => {
    const [activePhase, setActivePhase] = useState(0);

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
            <Navbar />

            <main>
                {/* ======================================================
            HERO SECTION
        ====================================================== */}
                <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
                    {/* Ambient Lighting & Glows */}
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

                    {/* Grid lines */}
                    <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                    {/* Decorative Rings */}
                    <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />

                    <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative">
                        <div className="max-w-4xl mx-auto text-center">
                            {/* Badge */}
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md">
                                <Sparkles size={13} className="text-cyan-400" />
                                The Haryvion Engineering Standard
                            </div>

                            {/* Title */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                                How We Turn Complex Ideas Into{" "}
                                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                                    Scalable Reality.
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="max-w-3xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                                No guesswork, no bloated timelines. Our delivery model unites rigorous architectural planning,
                                agile bi-weekly sprints, AI-augmented velocity, and strict security compliance to build software that scales effortlessly.
                            </p>

                            {/* Pipeline Pill Visual */}
                            <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-bold uppercase tracking-wider text-slate-400 max-w-4xl mx-auto p-3 rounded-2xl border border-[#1E2E48] bg-[#060D1A]/80 backdrop-blur-md">
                                {["Discover", "Architect", "Sprint", "Verify", "Deploy", "Scale"].map((step, idx) => (
                                    <React.Fragment key={step}>
                                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0A1628] border border-[#1E2E48] text-cyan-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                            {step}
                                        </span>
                                        {idx < 5 && <span className="text-[#1E2E48] font-bold">→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ======================================================
            INTERACTIVE 6-STAGE LIFECYCLE (THE CORE METHODOLOGY)
        ====================================================== */}
                <section className="py-20 lg:py-28 bg-[#060D1A] border-y border-[#1E2E48]/80">
                    <div className="container mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Workflow size={13} />
                                End-To-End Methodology
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white">
                                A Transparent 6-Phase Engineering Pipeline
                            </h2>
                            <p className="text-slate-300 mt-3 text-base leading-relaxed">
                                Click on each stage below to explore our exact workflow, testing parameters, and concrete deliverables.
                            </p>
                        </div>

                        {/* Stage Selector Tabs */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
                            {phases.map((phase, idx) => {
                                const Icon = phase.icon;
                                const isActive = activePhase === idx;
                                return (
                                    <button
                                        key={phase.step}
                                        onClick={() => setActivePhase(idx)}
                                        className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${isActive
                                                ? "border-cyan-400/60 bg-[#0A1D36] shadow-[0_0_25px_rgba(56,189,248,0.25)] scale-[1.02]"
                                                : "border-[#1E2E48] bg-[#060D1A] hover:border-cyan-400/30 hover:bg-[#0A1628]"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`text-xs font-mono font-bold ${isActive ? "text-cyan-300" : "text-slate-400"}`}>
                                                PHASE {phase.step}
                                            </span>
                                            <Icon size={18} className={isActive ? "text-cyan-400" : "text-slate-400"} />
                                        </div>
                                        <div className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                                            {phase.name.split(" ")[0]} {phase.name.split(" ")[1]}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Active Stage Detail Card */}
                        <div className="relative rounded-[2rem] border border-cyan-400/30 bg-[#060D1A] p-8 sm:p-12 overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

                            <div className="grid lg:grid-cols-12 gap-8 items-center relative">
                                {/* Left Overview */}
                                <div className="lg:col-span-7">
                                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 rounded-full mb-4">
                                        STAGE {phases[activePhase].step} // {phases[activePhase].name.toUpperCase()}
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                                        {phases[activePhase].tagline}
                                    </h3>

                                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                                        {phases[activePhase].desc}
                                    </p>

                                    <div className="pt-4 border-t border-[#1E2E48]/80 flex flex-wrap gap-4">
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                                        >
                                            Plan Your Project Scope <ArrowRight size={15} />
                                        </Link>
                                        <Link
                                            to="/portfolio"
                                            className="inline-flex items-center gap-2 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:border-cyan-400/40"
                                        >
                                            See Project Outcomes <ArrowUpRight size={15} className="text-slate-400" />
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Deliverables Ledger */}
                                <div className="lg:col-span-5 bg-[#0A1628] border border-[#1E2E48] rounded-2xl p-6 shadow-xl">
                                    <div className="flex items-center justify-between border-b border-[#1E2E48] pb-3 mb-4">
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                                            <FileCode2 size={15} className="text-cyan-400" />
                                            Key Phase Artifacts & Deliverables
                                        </span>
                                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded">
                                            VERIFIED
                                        </span>
                                    </div>

                                    <ul className="space-y-3">
                                        {phases[activePhase].deliverables.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 bg-[#060D1A]/80 p-3 rounded-xl border border-[#1E2E48]/70">
                                                <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* ======================================================
            ENGINEERING PILLARS & STANDARDS
        ====================================================== */}
                <section className="py-20 lg:py-28 bg-[#040814]">
                    <div className="container mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Cpu size={13} />
                                Engineering Pillars
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white">
                                Principles That Drive Every Line of Code
                            </h2>
                            <p className="text-slate-300 mt-3 text-base leading-relaxed">
                                We believe that great software is measured by its maintainability, speed, and resilience under peak loads.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {engineeringPillars.map((pillar) => {
                                const Icon = pillar.icon;
                                return (
                                    <div
                                        key={pillar.title}
                                        className="group rounded-2xl border border-[#1E2E48] bg-[#060D1A]/90 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:bg-[#0A1628] hover:shadow-[0_15px_35px_rgba(0,0,0,0.7)] flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 flex items-center justify-center mb-6 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                                                <Icon size={24} />
                                            </div>
                                            <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                                {pillar.title}
                                            </h3>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {pillar.desc}
                                            </p>
                                        </div>

                                        <div className="mt-6 pt-4 border-t border-[#1E2E48]/60 flex items-center gap-2 text-xs font-semibold text-slate-400">
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                            Enforced Across All Sprints
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </section>

                {/* ======================================================
            COMPARISON: TRADITIONAL VS. HARYVION
        ====================================================== */}
                <section className="py-20 lg:py-28 bg-[#060D1A] border-t border-[#1E2E48]/80">
                    <div className="container mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Gauge size={13} />
                                Why We Are Different
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white">
                                Traditional Outsourcing vs. The Haryvion Model
                            </h2>
                            <p className="text-slate-300 mt-3 text-base leading-relaxed">
                                See why businesses choose Alprocoin as their long-term technical product partner.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

                            {/* Traditional Dev Model */}
                            <div className="rounded-2xl border border-rose-500/20 bg-[#060D1A]/60 p-8">
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-6">
                                    <h3 className="text-lg font-bold text-rose-300">
                                        Traditional Agency Model
                                    </h3>
                                    <span className="text-xs font-mono uppercase bg-rose-500/10 text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-full">
                                        Legacy Approach
                                    </span>
                                </div>

                                <ul className="space-y-4 text-sm text-slate-400">
                                    <li className="flex items-start gap-3">
                                        <span className="text-rose-400 font-bold shrink-0">✕</span>
                                        <span>Black-box development with no direct code access until final handover.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-rose-400 font-bold shrink-0">✕</span>
                                        <span>Rigid scope change penalties and unexpected infrastructure invoice surges.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-rose-400 font-bold shrink-0">✕</span>
                                        <span>Monolithic single-server architectures that struggle to scale past 10,000 users.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-rose-400 font-bold shrink-0">✕</span>
                                        <span>Minimal automated testing; bugs discovered by live customers post-launch.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Haryvion Approach */}
                            <div className="rounded-2xl border border-cyan-400/50 bg-[#0A1D36]/80 p-8 shadow-[0_0_30px_rgba(56,189,248,0.15)] relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

                                <div className="flex items-center justify-between pb-4 border-b border-cyan-400/30 mb-6">
                                    <h3 className="text-lg font-bold text-cyan-300">
                                        The Haryvion Approach
                                    </h3>
                                    <span className="text-xs font-mono uppercase bg-cyan-400 text-slate-950 font-bold px-2.5 py-1 rounded-full shadow-[0_0_10px_#FE7E02]">
                                        Modern Engineering
                                    </span>
                                </div>

                                <ul className="space-y-4 text-sm text-slate-100">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                        <span>Real-time GitHub repository access, daily commits, and bi-weekly staging reviews.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                        <span>Flexible agile sprint iterations with clear milestones and fixed transparent pricing.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                        <span>Cloud-native Docker & microservices setup designed for millions of concurrent requests.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                                        <span>Automated CI/CD test pipelines and OWASP top-10 security verification before every push.</span>
                                    </li>
                                </ul>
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
                                Let's Execute Your Vision
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                                Ready for a Partner Who Takes Engineering Seriously?
                            </h2>

                            <p className="max-w-2xl mx-auto text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                                Schedule a technical discovery session with our senior architects to get a complete breakdown of project scoping, timeline, and architectural recommendations.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105"
                                >
                                    Book Discovery Call
                                    <ArrowRight size={17} />
                                </Link>

                                <Link
                                    to="/portfolio"
                                    className="inline-flex items-center gap-2.5 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white px-8 py-4 rounded-xl font-semibold transition-all hover:border-cyan-400/40"
                                >
                                    Explore Case Studies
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

export default OurApproach;