import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Target,
    Eye,
    HeartHandshake,
    Rocket,
    Gem,
    CheckCircle2,
    Users,
    Lightbulb,
    ShieldCheck,
    TrendingUp,
    Clock,
    Infinity as InfinityIcon,
    Award,
    Handshake,
    Building2,
    Cpu,
    Code,
    Cloud,
    Lock,
    BarChart,
    Compass,
    Map,
    BadgeCheck,
    ArrowRight,
    Globe,
    Terminal,
    Activity,
    Layers,
    Check,
    Scale,
    MessageCircle,
    LayoutGrid,
} from "lucide-react";

const Mission = () => {
    const partners = [
        { icon: Building2, label: "Banking Gateways" },
        { icon: Scale, label: "NPCI / BBPS Switches" },
        { icon: Cpu, label: "Hardware & Hypervisors" },
        { icon: Code, label: "API & SDK Providers" },
        { icon: Cloud, label: "Tier-4 Datacenters" },
        { icon: Lock, label: "HSM Security Nodes" },
        { icon: BarChart, label: "Data Telemetry" },
    ];

    const approachCards = [
        {
            icon: Users,
            title: "Client-Centric Engineering",
            desc: "We embed our senior architects into your product lifecycle, dissecting complex enterprise bottlenecks to build bespoke, scalable systems.",
            points: ["Direct Architect Collaboration", "Tailored Domain Architecture", "SLA-Backed 24/7 Operations"],
        },
        {
            icon: Lightbulb,
            title: "First-Principles Innovation",
            desc: "We leverage modern cloud-native stacks, AI agents, and high-concurrency database clusters to build future-proof digital assets.",
            points: ["Microservices & Event Streams", "Zero-Trust Security Models", "Automated CI/CD Pipelines"],
        },
        {
            icon: ShieldCheck,
            title: "Institutional Reliability",
            desc: "Our rigorous test suites and ISO 27001-aligned controls guarantee banking-grade data isolation, tamper resistance, and zero data loss.",
            points: ["End-to-End TLS 1.3 Payloads", "Automated Chaos Testing", "PCI-DSS Level 1 Compliance"],
        },
        {
            icon: HeartHandshake,
            title: "High-Caliber Engineering Pods",
            desc: "Our multidisciplinary engineering pods bring elite full-stack, cloud, and security expertise to drive rapid, deterministic execution.",
            points: ["Senior Tech Leads", "Asynchronous Autonomy", "Continuous Tech Upskilling"],
        },
        {
            icon: TrendingUp,
            title: "Elastic Cloud Scalability",
            desc: "We architect systems that effortlessly absorb viral traffic surges without downtime, degraded latency, or dropped transaction packets.",
            points: ["Horizontal Pod Autoscaling", "Multi-AZ Replication", "Sub-Millisecond Read Latency"],
        },
        {
            icon: Clock,
            title: "Deterministic Milestones",
            desc: "We provide transparent Gantt timelines, granular sprint reporting, and guaranteed launch milestones without scope creep.",
            points: ["Bi-Weekly Sprint Demos", "Transparent Issue Tracking", "Deterministic Go-Live SLAs"],
        },
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-[#1E2E48] selection:bg-[#FE7E02] selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1E2E48]">
                {/* Ambient Glows */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#0284C7]/20 to-[#FE7E02]/15 blur-[120px] pointer-events-none rounded-full" />
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#FE7E02]/10 blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-inner shadow-cyan-500/10">
                        <span className="w-2 h-2 rounded-full bg-[#FE7E02] animate-pulse" />
                        STRATEGIC CHARTER • ARCHITECTING SOVEREIGN DIGITAL INFRASTRUCTURE
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                        Driving Digital Transformation <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FE7E02]">
                            Through Mission-Critical Technology
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
                        The mission of <strong className="text-white">Alprocoin India Pvt Ltd</strong> is to simplify financial transactions, accelerate cloud engineering, and deliver tamper-proof digital infrastructure across banking, fintech, enterprise commerce, and public institutions.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <a
                            href="#pillars"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
                        >
                            Explore Mission & Vision Pillars
                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <Link
                            to="/our-approach"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
                        >
                            Our Engineering Approach
                        </Link>
                    </div>

                    {/* Strategic Mission Telemetry HUD */}
                    <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                                    MISSION CHARTER TELEMETRY • HARYVION TECH INDIA
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                                <span>GOVERNANCE: <strong className="text-white">ISO 9001 / ISO 27001</strong></span>
                                <span>SOVEREIGNTY: <strong className="text-[#FE7E02]">100% Indian Hosted</strong></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">AVAILABILITY COMMITMENT</div>
                                <div className="text-lg font-bold text-white mt-1">99.99%</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">SLA-Backed Contract</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">FINTECH INTERCONNECT</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">AEPS / BBPS / UPI</div>
                                <div className="text-xs text-[#94A3B8] mt-0.5">NPCI Switch Integration</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">DATA SOVEREIGNTY</div>
                                <div className="text-lg font-bold text-white mt-1">Domestic Tier-4</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">RBI Compliant Localization</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">ACTIVE INTEGRATIONS</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">200+ Nodes</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">Banking & Tech Partners</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Triad Pillars: Mission, Vision, Values */}
            <section id="pillars" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            OUR GUIDING TRIAD
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Mission, Vision & Core Values
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Every system we engineer, protocol we deploy, and partnership we cultivate is aligned with our foundational pillars.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1: Mission */}
                        <div className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0284C7] to-[#FE7E02]" />
                            <div>
                                <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                    <Target size={28} />
                                </div>
                                <div className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold mb-2">
                                    EXECUTION MANDATE
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                                    To eliminate friction in digital and financial transactions by engineering secure, high-throughput software and cloud infrastructure. We partner with banks, fintech operators, and enterprises to deliver integrated platforms that power sustainable economic growth.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-[#1E2E48] space-y-2 text-xs font-mono text-[#1E2E48]">
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>Frictionless Transaction Switching</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>Sovereign Cloud Reliability</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Vision */}
                        <div className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FE7E02] to-[#FE7E02]" />
                            <div>
                                <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                    <Eye size={28} />
                                </div>
                                <div className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold mb-2">
                                    LONG-TERM HORIZON
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                                    To be India's benchmark fintech and digital engineering enterprise — setting global standards in zero-latency payments, AI-driven automation, and sovereign cloud infrastructure that empowers millions of commercial interactions daily.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-[#1E2E48] space-y-2 text-xs font-mono text-[#1E2E48]">
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>National Fintech Leadership</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>AI & Distributed Ledger Readiness</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Values */}
                        <div className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FE7E02] to-[#FE7E02]" />
                            <div>
                                <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                    <Gem size={28} />
                                </div>
                                <div className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold mb-2">
                                    CULTURAL FOUNDATION
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Our Core Values</h3>
                                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                                    <strong className="text-white">Uncompromising Integrity:</strong> Transparent governance in all contracts. <br />
                                    <strong className="text-white">Technical Excellence:</strong> Clean, auditable, performant code. <br />
                                    <strong className="text-white">Radical Autonomy:</strong> High-trust engineering ownership.
                                </p>
                            </div>

                            <div className="pt-4 border-t border-[#1E2E48] space-y-2 text-xs font-mono text-[#1E2E48]">
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>Zero Vendor Lock-In Mindset</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                    <span>Long-Term Client Partnership</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trusted Ecosystem Strip */}
                    <div className="mt-16 p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center">
                        <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#FE7E02] mb-6">
                            INTEGRATED ACROSS THE ENTIRE DIGITAL & FINTECH ECOSYSTEM
                        </div>
                        <div className="flex flex-wrap justify-center gap-3">
                            {partners.map((p, idx) => {
                                const Icon = p.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-2 bg-[#0A1628] border border-[#1E2E48] text-[#1E2E48] text-xs font-mono px-4 py-2 rounded-xl"
                                    >
                                        <Icon size={14} className="text-[#FE7E02]" />
                                        <span>{p.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Strategic Execution Pillars (6 Grid) */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            EXECUTION BLUEPRINT
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            How We Turn Vision Into Measurable Value
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Our mission is operationalized through structured engineering disciplines, proactive security protocols, and predictable launch delivery.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {approachCards.map((card, idx) => {
                            const Icon = card.icon;
                            return (
                                <div
                                    key={idx}
                                    className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                            <Icon size={26} />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                                        <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{card.desc}</p>
                                    </div>

                                    <div className="space-y-2 pt-4 border-t border-[#1E2E48]/80">
                                        {card.points.map((point, pIndex) => (
                                            <div key={pIndex} className="flex items-center gap-2 text-xs font-mono text-[#1E2E48]">
                                                <CheckCircle2 size={14} className="text-[#FE7E02] flex-shrink-0" />
                                                <span>{point}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Dual Deep Dive: Mission & Vision Architecture */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto space-y-24">
                    {/* Mission Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono uppercase font-semibold mb-4">
                                <Target size={14} /> TACTICAL MISSION DEPLOYMENT
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mb-6">
                                Engineering Financial Accessibility & Operational Clarity
                            </h2>
                            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
                                At Alprocoin India Pvt Ltd, our mission is realized by building unified digital platforms: enterprise ERP/CRM engines, secure fintech payout APIs, custom high-throughput web applications, and resilient VPS cloud hosting nodes.
                            </p>
                            <div className="space-y-4">
                                <div className="p-4 rounded-xl bg-[#060D1A] border border-[#1E2E48]">
                                    <h4 className="text-base font-bold text-white mb-1">Delivering Engineered Excellence</h4>
                                    <p className="text-xs text-[#94A3B8]">
                                        Every system release is subjected to automated static code analysis, zero-trust penetration tests, and strict performance latency benchmarks.
                                    </p>
                                </div>
                                <div className="p-4 rounded-xl bg-[#060D1A] border border-[#1E2E48]">
                                    <h4 className="text-base font-bold text-white mb-1">Fostering Enduring Enterprise Partnerships</h4>
                                    <p className="text-xs text-[#94A3B8]">
                                        We act as long-term technology stewards for our clients, providing continuous maintenance, infrastructure scaling, and proactive telemetry monitoring.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center">
                            <div className="p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center max-w-[380px] w-full shadow-2xl relative">
                                <div className="w-20 h-20 rounded-2xl bg-[#0A1628] border border-[#1E2E48] mx-auto flex items-center justify-center text-[#FE7E02] mb-6">
                                    <Rocket size={40} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Autonomous Execution</h3>
                                <p className="text-xs text-[#94A3B8] leading-relaxed">
                                    100% in-house engineering squads delivering zero-compromise digital assets across all industry verticals.
                                </p>
                                <div className="mt-6 pt-4 border-t border-[#1E2E48] text-[11px] font-mono text-[#FE7E02]">
                                    ISO 9001:2015 QUALITY MANAGEMENT ASSURED
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vision Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
                            <div className="p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center max-w-[380px] w-full shadow-2xl relative">
                                <div className="w-20 h-20 rounded-2xl bg-[#0A1628] border border-[#1E2E48] mx-auto flex items-center justify-center text-[#FE7E02] mb-6">
                                    <Globe size={40} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Global Vision Scope</h3>
                                <p className="text-xs text-[#94A3B8] leading-relaxed">
                                    Pioneering secure cloud, fintech, and distributed computing standards for India's digital economy.
                                </p>
                                <div className="mt-6 pt-4 border-t border-[#1E2E48] text-[11px] font-mono text-[#FE7E02]">
                                    DPIIT STARTUP INDIA RECOGNIZED ENTERPRISE
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 order-1 lg:order-2">
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono uppercase font-semibold mb-4">
                                <Eye size={14} /> HORIZON TRANSFORMATION
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mb-6">
                                Leading India's Next Era of Digital Infrastructure
                            </h2>
                            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
                                Our vision centers on empowering Indian and global enterprises with next-generation cloud architectures, AI automation pipelines, and high-security payment switches. We believe technology should be an accelerator, not an impediment.
                            </p>
                            <div className="space-y-4">
                                <div className="p-4 rounded-xl bg-[#060D1A] border border-[#1E2E48]">
                                    <h4 className="text-base font-bold text-white mb-1">Global Standards, Sovereign Roots</h4>
                                    <p className="text-xs text-[#94A3B8]">
                                        100% domestic data hosting compliance paired with global Tier-1 architecture and multi-region redundancy.
                                    </p>
                                </div>
                                <div className="p-4 rounded-xl bg-[#060D1A] border border-[#1E2E48]">
                                    <h4 className="text-base font-bold text-white mb-1">Sustainable Technology Longevity</h4>
                                    <p className="text-xs text-[#94A3B8]">
                                        We engineer modular platforms designed for smooth 5-to-10 year operational lifespans without costly rewrites.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statutory & Call to Action Banner */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48] relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
                        <Lock className="w-3.5 h-3.5" /> STATUTORY ACCOUNTABILITY & ENTERPRISE TRUST
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Ready To Align With A Mission-Driven Partner?
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Let's collaborate to engineer reliable software, fintech, and cloud solutions tailored to your long-term business roadmap.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Initiate Project Discussion
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <Link
                            to="/services"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
                        >
                            Explore Our Services Matrix
                        </Link>
                    </div>

                    {/* Statutory Credential Subtext */}
                    <div className="mt-12 pt-8 border-t border-[#1E2E48]/60 text-xs text-[#64748B] font-mono flex flex-wrap justify-center gap-x-6 gap-y-2">
                        <span>LEGAL ENTITY: Alprocoin India Pvt Ltd</span>
                        <span>CIN: U62020DC2026PTC474177</span>
                        <span>GSTIN: 07AAICH8911J1ZA</span>
                        <span>HQ: Sadar Bazar, New Delhi - 110006</span>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Mission;