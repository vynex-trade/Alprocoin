import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Code2,
    Brain,
    Palette,
    Rocket,
    Smartphone,
    Cloud,
    Shield,
    Zap,
    Lock,
    Headphones,
    CheckCircle2,
    Users,
    FolderKanban,
    Globe,
    Trophy,
    ChevronDown,
    Phone,
    Calendar,
    Star,
    Activity,
    Terminal,
    Cpu,
    Layers,
    Sparkles,
    Server,
    MessageCircle,
} from "lucide-react";

const SoftwareDevelopment = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll(".fade-in-element");
        elements.forEach((el, index) => {
            setTimeout(() => observer.observe(el), index * 40);
        });

        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    const heroStats = [
        { value: "150+", label: "Enterprise Projects", accent: "text-cyan-400" },
        { value: "99.98%", label: "Deployment SLA", accent: "text-emerald-400" },
        { value: "24/7/365", label: "DevOps Telemetry", accent: "text-sky-400" },
    ];

    const services = [
        {
            icon: Brain,
            title: "AI-Powered Analytics & LLMs",
            description:
                "Leverage custom LLM agents, predictive machine learning models, and automated BI data pipelines to transform unstructured data into competitive advantages.",
            metric: "99.2% Accuracy Rate",
            progress: 99,
            iconColor: "text-cyan-400",
            iconBg: "bg-cyan-500/10 border-cyan-500/30",
        },
        {
            icon: Palette,
            title: "Enterprise UI/UX Design Systems",
            description:
                "Design WCAG 2.1-compliant, high-fidelity interfaces and interactive Figma prototypes that elevate brand prestige and accelerate user onboarding.",
            metric: "98% User Approval",
            progress: 98,
            iconColor: "text-sky-400",
            iconBg: "bg-sky-500/10 border-sky-500/30",
        },
        {
            icon: Rocket,
            title: "Full-Stack Custom Platforms",
            description:
                "Bespoke SaaS architectures, ERP/CRM backends, and multi-tenant portals engineered in modern TypeScript, Node.js, Go, and PostgreSQL.",
            metric: "99.9% Uptime Guarantee",
            progress: 100,
            iconColor: "text-indigo-400",
            iconBg: "bg-indigo-500/10 border-indigo-500/30",
        },
        {
            icon: Smartphone,
            title: "Native & Cross-Platform Mobile",
            description:
                "Mission-critical mobile applications engineered with Swift, Kotlin, React Native, and Flutter for fluid 60–120 FPS performance across iOS & Android.",
            metric: "4.9/5 Store Rating",
            progress: 96,
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-500/10 border-emerald-500/30",
        },
        {
            icon: Cloud,
            title: "Cloud Infrastructure & DevOps",
            description:
                "Scale fearlessly with automated Kubernetes clusters, Docker containerization, AWS/GCP orchestration, and continuous zero-downtime CI/CD pipelines.",
            metric: "< 30ms Cloud Latency",
            progress: 97,
            iconColor: "text-amber-400",
            iconBg: "bg-amber-500/10 border-amber-500/30",
        },
        {
            icon: Shield,
            title: "Cybersecurity & Zero-Trust Defense",
            description:
                "Harden your digital ecosystem with AES-256 encryption, OWASP MASVS audits, automated penetration testing, and ISO 27001-aligned controls.",
            metric: "Zero Breach Track Record",
            progress: 100,
            iconColor: "text-purple-400",
            iconBg: "bg-purple-500/10 border-purple-500/30",
        },
    ];

    const performanceCards = [
        {
            icon: Zap,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10 border-cyan-500/30",
            title: "Sub-Second Execution",
            sub: "< 100ms API Latency",
        },
        {
            icon: Lock,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10 border-emerald-500/30",
            title: "Military-Grade Cryptography",
            sub: "AES-256 / TLS 1.3",
        },
        {
            icon: Activity,
            color: "text-sky-400",
            bg: "bg-sky-500/10 border-sky-500/30",
            title: "Elastic Auto-Scaling",
            sub: "Kubernetes Compute Pods",
        },
        {
            icon: Headphones,
            color: "text-indigo-400",
            bg: "bg-indigo-500/10 border-indigo-500/30",
            title: "24/7/365 L3 Engineering",
            sub: "Real-Time Incident Triage",
        },
    ];

    const performancePoints = [
        {
            title: "Distributed Edge & Redis Caching",
            desc: "Cloudflare Workers & multi-region Redis clusters guarantee blazing-fast content delivery worldwide.",
        },
        {
            title: "Real-Time OpenTelemetry & Tracing",
            desc: "Comprehensive Prometheus, Grafana, and Datadog dashboards monitoring server health 24/7.",
        },
        {
            title: "Automated Continuous Delivery (CI/CD)",
            desc: "GitOps pipelines with zero-downtime rolling updates, automated regression checks, and instant rollback.",
        },
    ];

    const bigStats = [
        { icon: Users, color: "text-cyan-400", value: "200+", label: "Enterprise Deployments" },
        { icon: FolderKanban, color: "text-emerald-400", value: "350+", label: "Software Modules Built" },
        { icon: Globe, color: "text-sky-400", value: "18+", label: "Global Verticals" },
        { icon: Trophy, color: "text-amber-400", value: "15+", label: "Industry Recognitions" },
    ];

    const faqs = [
        {
            q: "How does Alprocoin structure custom software development pricing?",
            a: (
                <div className="space-y-3">
                    <p>
                        Our software engineering pricing is 100% transparent and tied directly to project scope, architectural
                        concurrency, technology stack selection, and third-party integrations. We provide structured Milestone
                        Statements of Work (SOW) with fixed deliverables.
                    </p>
                    <p className="font-semibold text-cyan-300">Key architectural factors influencing project scope include:</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-300 font-mono text-xs">
                        <li>Microservices vs. Modular Monolith system architecture</li>
                        <li>Database design (Relational vs. Time-Series vs. Vector Embeddings)</li>
                        <li>High-throughput concurrent API pipelines & WebSockets</li>
                        <li>Role-Based Access Control (RBAC), SSO & Biometric Auth</li>
                        <li>Automated CI/CD deployment & multi-region cloud staging</li>
                        <li>Statutory compliance standards (DPDP Act 2023, GDPR, ISO 27001)</li>
                    </ul>
                </div>
            ),
        },
        {
            q: "What is the typical timeframe from architectural discovery to production launch?",
            a: "A dedicated MVP or modular feature build typically takes 3–6 weeks. Complex enterprise platforms (ERP/CRM suites, SaaS dashboards, or AI engines) take 8–16 weeks. We work in 2-week agile sprints with bi-weekly demo staging deployments.",
        },
        {
            q: "Do you build custom software or rely on pre-built templates?",
            a: "We engineer 100% bespoke software from clean-slate architectural blueprints. Every database schema, API route, and frontend component is designed specifically for your organization's exact business logic and long-term scalability.",
        },
        {
            q: "Who owns the intellectual property and source code upon completion?",
            a: "You retain 100% ownership of all source code, Git repositories, architecture diagrams, Figma design tokens, and deployment scripts upon milestone completion. Full IP assignment is legally executed.",
        },
        {
            q: "Do you offer post-launch SLA maintenance and DevOps support?",
            a: "Yes. We offer Tier-3 SLA contracts providing continuous cloud monitoring, security patch management, database optimization, OS compatibility updates, and 15-minute emergency response windows.",
        },
    ];

    return (
        <div
            className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200"
            ref={sectionRef}
        >
            <Navbar />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#040814] via-[#060D1A] to-[#040814]">
                {/* Cyber Background Glow & Grid */}
                <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 50% 50%, #FE7E02 1px, transparent 1px), linear-gradient(to right, #1E2E48 1px, transparent 1px), linear-gradient(to bottom, #1E2E48 1px, transparent 1px)",
                        backgroundSize: "40px 40px, 80px 80px, 80px 80px",
                    }}
                />
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column (7 cols) */}
                        <div className="lg:col-span-7">
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-inner opacity-0 fade-in-element">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                                <Code2 size={14} className="text-cyan-400" />
                                Enterprise Software Engineering
                            </div>

                            {/* Headings */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 opacity-0 fade-in-element">
                                Software That <br className="hidden sm:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                                    Drives Enterprise
                                </span>{" "}
                                Growth
                            </h1>

                            <div className="flex items-center gap-2 mb-6 opacity-0 fade-in-element">
                                <Terminal className="text-cyan-400" size={18} />
                                <span className="text-sm font-mono text-cyan-300/80">
                                    Alprocoin India Pvt Ltd • Custom Software &amp; Cloud Systems
                                </span>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6 opacity-0 fade-in-element">
                                {[
                                    "Microservices Architecture",
                                    "AI Analytics",
                                    "Cloud Native",
                                    "Zero-Trust Security",
                                    "99.98% SLA",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center gap-1.5 bg-[#060D1A] border border-[#1E2E48] text-slate-300 text-xs px-3 py-1 rounded-md font-mono"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Description */}
                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl opacity-0 fade-in-element">
                                We design and engineer bespoke software platforms, scalable SaaS ecosystems, and automated data pipelines
                                tailored for modern businesses looking to streamline workflows, eliminate tech debt, and dominate their vertical.
                            </p>

                            {/* Hero Stats */}
                            <div className="grid grid-cols-3 gap-3 mb-10 max-w-xl opacity-0 fade-in-element">
                                {heroStats.map((s) => (
                                    <div
                                        key={s.label}
                                        className="p-4 rounded-xl bg-[#060D1A]/90 border border-[#1E2E48] backdrop-blur-md hover:border-cyan-500/40 transition-colors"
                                    >
                                        <div className={`text-2xl sm:text-3xl font-extrabold ${s.accent}`}>{s.value}</div>
                                        <div className="text-slate-400 text-xs mt-1 leading-tight">{s.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 opacity-0 fade-in-element">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Rocket size={18} />
                                    Initiate Project Scoping
                                </Link>
                                <Link
                                    to="/portfolio"
                                    className="inline-flex items-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] text-slate-100 font-semibold px-7 py-3.5 rounded-xl transition-all"
                                >
                                    <Globe size={18} className="text-cyan-400" />
                                    Explore Case Studies
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols) — Cyber IDE & Cloud Telemetry Mockup */}
                        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center opacity-0 fade-in-element">
                            <div className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20 animate-pulse pointer-events-none" />

                            {/* Floating Top Pill */}
                            <div className="absolute -top-4 -right-2 bg-[#060D1A]/90 border border-cyan-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                    <Activity size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        99.98% High Availability
                                    </div>
                                    <div className="text-[11px] text-slate-400">Kubernetes Cluster Active</div>
                                </div>
                            </div>

                            {/* Cyber Terminal IDE Window */}
                            <div className="w-full max-w-md bg-[#060D1A] rounded-2xl border border-[#1E2E48] shadow-[0_0_50px_rgba(56,189,248,0.15)] overflow-hidden z-20">
                                {/* Titlebar */}
                                <div className="bg-[#0A1628] px-4 py-3 border-b border-[#1E2E48] flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#040814] px-3 py-1 rounded-md border border-[#1E2E48] text-[11px] font-mono text-slate-300">
                                        <Terminal size={12} className="text-cyan-400" />
                                        haryvion-engine/server.ts
                                    </div>
                                    <div className="w-4" />
                                </div>

                                {/* Simulated IDE / Telemetry Stream */}
                                <div className="p-5 space-y-4 font-mono text-xs">
                                    <div className="flex items-center justify-between pb-3 border-b border-[#1E2E48]">
                                        <span className="text-cyan-400 font-bold flex items-center gap-2">
                                            <Cpu size={14} /> Microservice Node #04
                                        </span>
                                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                                            HEALTH: OPTIMAL
                                        </span>
                                    </div>

                                    {/* Code Editor Preview */}
                                    <div className="bg-[#030712] p-3.5 rounded-xl border border-[#1E2E48] text-slate-300 space-y-1">
                                        <div className="text-slate-400">// Distributed Microservice Dispatcher</div>
                                        <div>
                                            <span className="text-purple-400">async function</span>{" "}
                                            <span className="text-blue-400">orchestratePipeline</span>(event: <span className="text-amber-300">QueueEvent</span>) &#123;
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-cyan-300">const</span> pod = <span className="text-purple-400">await</span> cluster.allocate(&#123;
                                        </div>
                                        <div className="pl-8 text-slate-400">
                                            cores: <span className="text-emerald-400">8</span>, ram: <span className="text-emerald-400">"32GiB"</span>, region: <span className="text-cyan-300">"ap-south-1"</span>
                                        </div>
                                        <div className="pl-4">&#125;);</div>
                                        <div className="pl-4 text-emerald-400">return pod.execute(event.payload);</div>
                                        <div>&#125;</div>
                                    </div>

                                    {/* Telemetry Metrics */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">Average Execution</div>
                                            <div className="text-emerald-400 text-sm font-bold font-mono mt-1">18.4ms</div>
                                        </div>
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">Test Coverage</div>
                                            <div className="text-cyan-400 text-sm font-bold font-mono mt-1">98.6% PASS</div>
                                        </div>
                                    </div>

                                    {/* Live Status Bar */}
                                    <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48] space-y-1.5">
                                        <div className="flex justify-between text-[11px]">
                                            <span className="text-slate-400">Real-Time Event Bus</span>
                                            <span className="text-cyan-400 font-bold">42,000 req/sec</span>
                                        </div>
                                        <div className="w-full bg-[#060D1A] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[88%]" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Bottom Pill */}
                            <div className="absolute -bottom-4 -left-2 bg-[#060D1A]/90 border border-emerald-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                    <Shield size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">ISO 27001 Aligned</div>
                                    <div className="text-[11px] text-slate-400">Zero-Trust Protected</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ SERVICES / CAPABILITIES ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Star size={12} />
                            Core Engineering Capabilities
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Innovative Software Solutions for <span className="text-cyan-400">Modern Businesses</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            At <strong className="text-white">Alprocoin</strong>, we deliver robust, high-availability software
                            architectures engineered to accelerate market agility, eliminate legacy bottlenecks, and scale sustainably.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-[#060D1A] rounded-2xl p-7 border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 opacity-0 fade-in-element shadow-lg"
                                >
                                    <div
                                        className={`w-14 h-14 rounded-xl border flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${s.iconBg}`}
                                    >
                                        <Icon size={26} className={s.iconColor} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                                        {s.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{s.description}</p>

                                    {/* Progress Telemetry */}
                                    <div className="pt-4 border-t border-[#1E2E48]/80">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-mono text-cyan-400">{s.metric}</span>
                                            <span className="text-xs font-mono text-slate-400">{s.progress}% Benchmark</span>
                                        </div>
                                        <div className="h-1.5 bg-[#040814] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${s.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PERFORMANCE & WHY CHOOSE US ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left — 2x2 Telemetry Grid (5 cols) */}
                        <div className="lg:col-span-5 bg-[#060D1A] rounded-3xl p-6 sm:p-8 border border-[#1E2E48] opacity-0 fade-in-element">
                            <div className="grid grid-cols-2 gap-4">
                                {performanceCards.map((c, i) => {
                                    const Icon = c.icon;
                                    return (
                                        <div
                                            key={i}
                                            className="bg-[#040814] rounded-2xl p-5 border border-[#1E2E48] hover:border-cyan-500/40 text-center transition-all group"
                                        >
                                            <div
                                                className={`w-12 h-12 rounded-xl border flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110 ${c.bg}`}
                                            >
                                                <Icon size={24} className={c.color} />
                                            </div>
                                            <div className="font-bold text-white text-xs sm:text-sm mb-1">{c.title}</div>
                                            <div className="text-slate-400 text-[11px] font-mono">{c.sub}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right — Technical Text & Points (7 cols) */}
                        <div className="lg:col-span-7 opacity-0 fade-in-element">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                                <Sparkles size={12} />
                                Architectural Resilience
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                                Engineered for <span className="text-cyan-400">Peak Performance</span>
                            </h2>
                            <p className="text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                                Our platforms combine low-latency microservices with intelligent auto-scaling infrastructure to deliver
                                unmatched speed, stability, and zero single-points-of-failure.
                            </p>

                            <ul className="space-y-5 mb-8">
                                {performancePoints.map((p, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="w-6 h-6 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-cyan-400">
                                            <CheckCircle2 size={14} />
                                        </span>
                                        <div>
                                            <div className="font-bold text-white text-sm mb-0.5">{p.title}</div>
                                            <div className="text-slate-300 text-xs sm:text-sm">{p.desc}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-7 py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all"
                                >
                                    Schedule Technical Discovery
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ BIG STATS COUNTER STRIP ═══════════════ */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {bigStats.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <div
                                    key={i}
                                    className="bg-[#060D1A] rounded-2xl p-6 border border-[#1E2E48] text-center opacity-0 fade-in-element hover:border-cyan-500/40 transition-all shadow-md"
                                >
                                    <Icon size={32} className={`${s.color} mx-auto mb-3`} />
                                    <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                                    <div className="text-slate-400 text-xs sm:text-sm font-medium">{s.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Globe size={12} />
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            Software Engineering <span className="text-cyan-400">Queries</span>
                        </h2>
                    </div>

                    <div className="space-y-4 opacity-0 fade-in-element">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-white font-semibold text-sm sm:text-base hover:text-cyan-300 transition-colors"
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="text-cyan-400 font-mono text-xs">0{i + 1}.</span>
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-cyan-400" : ""
                                            }`}
                                    />
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-[#1E2E48]/60 pt-4">
                                        {faq.a}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ BOTTOM CTA BANNER ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#060D1A] to-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-5xl mx-auto">
                    <div className="relative rounded-3xl p-10 sm:p-16 text-center overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] shadow-[0_0_60px_rgba(56,189,248,0.15)] opacity-0 fade-in-element">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400">
                                <Rocket size={32} />
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                                Ready to Build Your <span className="text-cyan-400">Custom Software Platform</span>?
                            </h2>
                            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                                Connect directly with our Principal Solutions Architect to evaluate requirements, microservice
                                topologies, and delivery schedules.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Rocket size={18} />
                                    Initiate Technical Scoping
                                </Link>
                                <a
                                    href="https://wa.me/919257112126?text=Hi%20Haryvion%20Technology,%20I%20would%20like%20to%20discuss%20a%20Custom%20Software%20Development%20project."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-semibold px-8 py-4 rounded-xl transition-all"
                                >
                                    <MessageCircle size={18} />
                                    Direct WhatsApp (+91 92571 12126)
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default SoftwareDevelopment;