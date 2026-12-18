import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Code2,
    Smartphone,
    Globe,
    Building2,
    CheckCircle2,
    ChevronDown,
    MessageCircle,
    Rocket,
    ShieldCheck,
    Cpu,
    Layers,
    ShoppingBag,
    Plane,
    HeartPulse,
    Car,
    Home,
    GraduationCap,
    Star,
    Users,
    Wrench,
    Lock,
    RefreshCw,
    Headphones,
    Infinity as InfinityIcon,
    BarChart3,
    Send,
    Cog,
    Sparkles,
    Database,
    Cloud,
    Terminal,
    Activity,
    Check,
    ShoppingCart,
    Server,
    Zap,
    GitBranch,
    Shield,
    FileCheck,
    Clock,
    PhoneCall,
    Laptop
} from "lucide-react";

const CustomSoftware = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [activeTab, setActiveTab] = useState<string>("all");
    const [addedItem, setAddedItem] = useState<string | null>(null);
    const { addItem } = useCart();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAddToCart = (plan: {
        id: string;
        name: string;
        price: number;
        period?: string;
        description?: string;
        image?: string;
    }) => {
        addItem({
            id: plan.id,
            name: plan.name,
            price: plan.price,
            period: plan.period,
            description: plan.description,
            category: "custom-software",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const whatWeBuild = [
        {
            icon: Cog,
            badge: "Automation Core",
            title: "Custom Application Development",
            description:
                "High-performance bespoke applications engineered to automate complex workflows, connect siloed departmental data, and eliminate operational bottlenecks.",
            features: ["Custom Business Logic", "Role-Based Access Control", "Microservices Architecture", "Automated Pipelines"],
        },
        {
            icon: Smartphone,
            badge: "Native & Cross-Platform",
            title: "Custom Mobile Applications",
            description:
                "From consumer-facing apps to secure enterprise field worker tools on Android & iOS with offline synchronization and biometric security.",
            features: ["Offline SQLite Sync", "Biometric Auth (Face/Fingerprint)", "Push Notification Gateways", "Native Hardware Access"],
        },
        {
            icon: Globe,
            badge: "High-Traffic Web",
            title: "Custom Web Portals & Platforms",
            description:
                "Next.js and React enterprise web applications engineered for sub-second page loads, ironclad SEO indexing, and enterprise resilience under peak load.",
            features: ["Server-Side Rendering (SSR)", "Global Edge CDN Caching", "Real-Time WebSocket Feeds", "Enterprise CMS Integration"],
        },
        {
            icon: Building2,
            badge: "Enterprise ERP & CRM",
            title: "Custom Enterprise Software",
            description:
                "Purpose-built ERP, CRM, and supply chain management software engineered around your specific operational processes rather than generic SaaS constraints.",
            features: ["Custom Inventory & Billing", "Multi-Entity Financial Ledger", "Audit Logging & Compliance", "REST/GraphQL Integration"],
        },
    ];

    const industries = [
        {
            id: "fintech",
            icon: Layers,
            title: "Fintech & Banking Resellers",
            description:
                "High-frequency transaction switches, white-label DMT, AEPS, BBPS, micro-ATM portals, UPI v3.0 routing, and sub-merchant wallet ledger systems.",
            badge: "ISO 20022 & PCI-DSS",
        },
        {
            id: "ecommerce",
            icon: ShoppingBag,
            title: "E-Commerce & Marketplaces",
            description:
                "Multi-vendor vendor portals, omnichannel inventory sync, custom checkout funnels, dynamic pricing engines, and automated GST invoice generators.",
            badge: "High Concurrency",
        },
        {
            id: "travel",
            icon: Plane,
            title: "Travel & Hospitality",
            description:
                "GDS/LCC flight aggregators, hotel inventory reservation engines, dynamic itinerary planners, and automated commission reconciliation portals.",
            badge: "GDS API Integrations",
        },
        {
            id: "healthcare",
            icon: HeartPulse,
            title: "Healthcare & Telemedicine",
            description:
                "ABHA-compliant Electronic Health Record (EHR) platforms, secure telehealth video consultations, pathology lab automation, and pharmacy dispatch modules.",
            badge: "HIPAA & NDHM Ready",
        },
        {
            id: "enterprise",
            icon: Building2,
            title: "Commercial & Enterprise ERP",
            description:
                "Custom workflow automation, multi-branch HRMS with automated payroll, procurement oversight, and executive KPI business intelligence dashboards.",
            badge: "Complete Process Fit",
        },
        {
            id: "transport",
            icon: Car,
            title: "Mobility & Fleet Telematics",
            description:
                "On-demand ride hailing engines, GPS geofencing, dynamic surge fare algorithms, driver payout ledgers, and cold-chain supply chain tracking.",
            badge: "Real-time Telemetry",
        },
        {
            id: "realestate",
            icon: Home,
            title: "Real Estate & PropTech",
            description:
                "Interactive virtual 3D property tours, dynamic CRM lead assignment matrices, commission ledger trackers, and tenant lease management workflows.",
            badge: "Lead Acceleration",
        },
        {
            id: "education",
            icon: GraduationCap,
            title: "EdTech & Custom LMS",
            description:
                "Proctored online examination engines, live interactive virtual classrooms, automated student fee collection portals, and modular curriculum management.",
            badge: "Scalable EdTech",
        },
    ];

    const processSteps = [
        {
            step: "01",
            title: "Discovery & Blueprinting",
            timeframe: "Week 1",
            description:
                "Deep technical analysis of business logic, database entities, actor permissions, and integration dependencies to create an immutable Architecture Blueprint.",
        },
        {
            step: "02",
            title: "System & Database Architecture",
            timeframe: "Week 2",
            description:
                "Crafting ERD diagrams, microservices boundaries, API contracts (OpenAPI/Swagger), and cybersecurity threat models for scalable high-load throughput.",
        },
        {
            step: "03",
            title: "Agile Development Sprints",
            timeframe: "Weeks 3–8",
            description:
                "Bi-weekly modular sprint releases with full CI/CD deployment pipelines, automated linting, test-driven logic, and visible client demo milestones.",
        },
        {
            step: "04",
            title: "Rigorous QA & Security Audit",
            timeframe: "Week 9",
            description:
                "Vulnerability scanning, automated regression suites, load stress tests (10k+ concurrent requests), OWASP Top 10 auditing, and penetration testing.",
        },
        {
            step: "05",
            title: "Production Deployment & SLA Support",
            timeframe: "Week 10 & Ongoing",
            description:
                "Zero-downtime blue-green production deployment on AWS/Private Cloud, 24/7 telemetry monitoring, database indexing, and dedicated maintenance SLAs.",
        },
    ];

    const technologies = [
        { name: "Java Spring Boot", icon: "☕", category: "backend" },
        { name: "Node.js / Express", icon: "🟢", category: "backend" },
        { name: "Python / Django", icon: "🐍", category: "backend" },
        { name: "Go Lang", icon: "🐹", category: "backend" },
        { name: "React 19 / Next.js", icon: "⚛️", category: "frontend" },
        { name: "Angular 18", icon: "🅰️", category: "frontend" },
        { name: "React Native", icon: "📱", category: "mobile" },
        { name: "Flutter 3.x", icon: "🦋", category: "mobile" },
        { name: "Swift / iOS", icon: "🍎", category: "mobile" },
        { name: "Kotlin / Android", icon: "🤖", category: "mobile" },
        { name: "PostgreSQL", icon: "🐘", category: "database" },
        { name: "MongoDB", icon: "🍃", category: "database" },
        { name: "Redis Cache", icon: "⚡", category: "database" },
        { name: "Docker & K8s", icon: "🐳", category: "cloud" },
        { name: "AWS Cloud", icon: "☁️", category: "cloud" },
        { name: "Kafka Streaming", icon: "📊", category: "cloud" },
    ];

    const packages = [
        {
            id: "cust-soft-audit-blueprint",
            name: "MVP Architecture & Prototype Blueprint",
            price: 9999,
            period: "One-time Engineering Blueprint",
            description: "Complete technical scope, interactive UI prototype, database ERD schema, and high-concurrency architecture roadmap.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
            features: [
                "Interactive Clickable Figma Prototype",
                "System Architecture & Microservice ERD",
                "Technology Stack Recommendation Spec",
                "API Contract (Swagger / OpenAPI Draft)",
                "Security & Compliance Assessment",
                "Deliverable within 7 Business Days"
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "cust-soft-api-module",
            name: "Custom API & Workflow Automation Module",
            price: 29999,
            period: "Single Service Deployment",
            description: "Dedicated microservice or backend automated workflow integration connecting your CRM, payments, and internal databases.",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
            features: [
                "Dedicated Node/Spring Boot Microservice",
                "3 Third-Party API Integrations (CRM/ERP)",
                "PostgreSQL / MongoDB Schemas + Redis",
                "Full Automated Unit & Integration Tests",
                "Docker Containerization & CI/CD Config",
                "30-Day Post-Launch SLA Support"
            ],
            popular: true,
            allowCart: true,
        },
        {
            id: "cust-soft-enterprise-platform",
            name: "Enterprise Digital Platform Suite",
            price: 149999,
            period: "Bespoke Full-Cycle Implementation",
            description: "End-to-end proprietary enterprise software suite engineered from scratch with dedicated multi-developer pods.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
            features: [
                "Full Web + Mobile Cross-Platform Solution",
                "Distributed Microservice Architecture",
                "Unlimited Custom Database Entities & Logic",
                "Automated CI/CD & Multi-Cloud Deployment",
                "ISO 20022 / OWASP Security Hardening",
                "12 Months 24/7 SLA & Dedicated Tech Lead"
            ],
            popular: false,
            allowCart: false,
        },
    ];

    const faqs = [
        {
            q: "What makes custom software development superior to off-the-shelf SaaS?",
            a: "Off-the-shelf SaaS software charges recurring per-user monthly subscription fees and forces your business to adapt its internal workflows to someone else's generic rules. Custom software from Alprocoin gives you 100% intellectual property ownership, zero per-seat licensing penalties, bespoke integration with your legacy databases, and the power to build proprietary features that give you an insurmountable competitive advantage.",
        },
        {
            q: "Who owns the Intellectual Property (IP) and Source Code?",
            a: "You retain 100% full legal ownership of the source code, design files, database architectures, and intellectual property. Upon project sign-off and settlement, all Git repositories, container manifests, and cloud credentials are transferred completely to your corporate entity.",
        },
        {
            q: "How does Haryvion ensure high concurrency and sub-second performance?",
            a: "We architect custom applications using modern distributed microservices, Redis in-memory caching tiers, connection-pooled relational databases (PostgreSQL), asynchronous message brokers (RabbitMQ/Kafka), and automated container scaling (Kubernetes/AWS ECS). We benchmark all builds under simulated high-concurrency loads before production launch.",
        },
        {
            q: "Can our existing legacy database or software be integrated?",
            a: "Yes. We frequently build custom middle-layer APIs, synchronization bridges, and modern front-end web/mobile dashboards that securely interface with legacy Oracle, SQL Server, SAP, or on-premise mainframe infrastructure via encrypted REST, gRPC, or SOAP connectors.",
        },
        {
            q: "What is your development timeline and milestone schedule?",
            a: "A targeted MVP or workflow microservice module takes approximately 3 to 6 weeks, while a full enterprise-grade platform spans 8 to 16 weeks. We operate strictly in two-week agile sprints, providing transparent demo builds and test links at every milestone.",
        },
        {
            q: "What post-launch support and maintenance SLAs do you provide?",
            a: "We provide comprehensive 24/7 SLA packages encompassing automated infrastructure monitoring, zero-day security patching, database performance indexing, minor functional updates, and rapid hotfix response teams.",
        },
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200" ref={sectionRef}>
            <Navbar />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#060D1A] via-[#040814] to-[#040814]">
                {/* Glow Spheres */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-indigo-600/0 blur-[130px] pointer-events-none" />
                <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-7">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md">
                                <Terminal size={13} className="text-cyan-400 animate-pulse" />
                                <span>Enterprise Custom Software Engineering</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Proprietary Software{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    Engineered to Scale
                                </span>{" "}
                                Your Real-World Workflows
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Break free from generic SaaS templates and restrictive per-user licensing fees.{" "}
                                <strong className="text-white font-medium">Alprocoin India Pvt Ltd</strong> designs, builds, and maintains custom enterprise applications, high-throughput microservices, and bespoke digital platforms engineered around your exact corporate processes.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "100% IP & Code Ownership", icon: ShieldCheck },
                                    { label: "Sub-Second Latency Microservices", icon: Zap },
                                    { label: "Zero Per-Seat License Fees", icon: Lock },
                                    { label: "ISO 20022 & OWASP Certified", icon: FileCheck },
                                ].map((item, idx) => (
                                    <span
                                        key={idx}
                                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#060D1A] border border-[#1E2E48] text-slate-300 text-xs font-medium hover:border-cyan-500/40 transition-colors"
                                    >
                                        <item.icon size={14} className="text-cyan-400" />
                                        {item.label}
                                    </span>
                                ))}
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 items-center">
                                <a
                                    href="#pricing-plans"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <Rocket size={17} />
                                    Explore Packages
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    Instant Tech Consultation
                                </a>
                            </div>
                        </div>

                        {/* Right Architecture HUD Box */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl bg-[#060D1A]/90 border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-xl">
                                {/* Header terminal row */}
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                        <span className="text-xs font-mono text-slate-400 ml-2">haryvion-custom-stack.json</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        SYSTEM LIVE
                                    </span>
                                </div>

                                {/* Telemetry metrics */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]/80">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Architecture</div>
                                        <div className="text-sm font-semibold text-cyan-300 flex items-center gap-1.5">
                                            <Cpu size={14} className="text-cyan-400" /> Microservices + K8s
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]/80">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Database Sharding</div>
                                        <div className="text-sm font-semibold text-emerald-300 flex items-center gap-1.5">
                                            <Database size={14} className="text-emerald-400" /> Multi-Tenant Active
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]/80">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">API Response Latency</div>
                                        <div className="text-sm font-semibold text-sky-300 flex items-center gap-1.5">
                                            <Zap size={14} className="text-sky-400" /> &lt; 28ms Edge Cache
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]/80">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Security Standard</div>
                                        <div className="text-sm font-semibold text-amber-300 flex items-center gap-1.5">
                                            <ShieldCheck size={14} className="text-amber-400" /> AES-256 / OWASP
                                        </div>
                                    </div>
                                </div>

                                {/* Live Console Output */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <p className="text-slate-400">// Deploying custom enterprise pipeline</p>
                                    <p>
                                        <span className="text-purple-400">const</span>{" "}
                                        <span className="text-cyan-300">enterpriseSystem</span> = {"{"}
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-slate-400">org:</span>{" "}
                                        <span className="text-emerald-300">'Alprocoin India Pvt Ltd'</span>,
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-slate-400">cin:</span>{" "}
                                        <span className="text-sky-300">'U62020DC2026PTC474177'</span>,
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-slate-400">scalability:</span>{" "}
                                        <span className="text-amber-300">'100k Concurrent Users'</span>,
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-slate-400">ownership:</span>{" "}
                                        <span className="text-cyan-300">'100% Client IP Assured'</span>
                                    </p>
                                    <p>{"}"};</p>
                                    <p className="text-emerald-400 pt-1 font-semibold flex items-center gap-1.5">
                                        <CheckCircle2 size={13} /> Custom build ready for production rollout.
                                    </p>
                                </div>

                                {/* Footer Legal Verification Mini */}
                                <div className="mt-4 pt-3 border-t border-[#1E2E48]/80 flex items-center justify-between text-[11px] text-slate-400">
                                    <span>CIN: U62020DC2026PTC474177</span>
                                    <span className="text-cyan-400 font-mono">GSTIN: 07AAICH8911J1ZA</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ WHAT WE BUILD ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full-Cycle Solutions</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Custom Software Development{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Capabilities
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            From high-load transaction switches to distributed enterprise portals, we architect proprietary software tailored to your specific competitive edge.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {whatWeBuild.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={idx}
                                    className="rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-6 hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                                                <Icon size={24} />
                                            </div>
                                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#040814] border border-[#1E2E48] text-cyan-300">
                                                {item.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-400 text-xs leading-relaxed mb-6">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-[#1E2E48] space-y-2">
                                        {item.features.map((feat, fIdx) => (
                                            <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                                                <Check size={13} className="text-cyan-400 flex-shrink-0" />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ INDUSTRIES WE SERVE ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Building2 size={13} />
                            <span>Domain Verticals</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Engineered for Every{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                High-Stakes Industry
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Industry-compliant software architectures meeting the strictest compliance benchmarks, regulatory guidelines, and low-latency standards.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {industries.map((ind, i) => {
                            const Icon = ind.icon;
                            return (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-6 hover:border-cyan-500/40 hover:bg-[#0A1628] transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-11 h-11 rounded-xl bg-cyan-950/70 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                                <Icon size={20} />
                                            </div>
                                            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#040814] border border-[#1E2E48] text-slate-300">
                                                {ind.badge}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-white text-base mb-2">{ind.title}</h3>
                                        <p className="text-slate-400 text-xs leading-relaxed mb-4">{ind.description}</p>
                                    </div>
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors pt-3 border-t border-[#1E2E48]"
                                    >
                                        Discuss Custom Project <ArrowRight size={13} />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PROCESS SPRINT PIPELINE ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <RefreshCw size={13} />
                            <span>Agile Sprints</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 5-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Delivery Lifecycle
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A transparent, metric-driven agile engineering cycle ensuring zero budget overruns and bi-weekly production-grade builds.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {processSteps.map((step, idx) => (
                            <div
                                key={idx}
                                className="relative rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-5 hover:border-cyan-500/40 hover:bg-[#0A1628] transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono font-bold text-xs flex items-center justify-center">
                                            {step.step}
                                        </span>
                                        <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-[#040814] border border-[#1E2E48]">
                                            {step.timeframe}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-white text-sm mb-2">{step.title}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-[#1E2E48] flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
                                    <CheckCircle2 size={12} /> Milestone Verified
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ TECH STACK MATRIX ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Code2 size={13} />
                            <span>Full-Stack Mastery</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Modern, Future-Ready{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Tech Ecosystem
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm">
                            We engineer custom applications using production-hardened languages, frameworks, and low-latency databases.
                        </p>
                    </div>

                    {/* Grid of Tech Tiles */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 mb-16">
                        {technologies.map((t, i) => (
                            <div
                                key={i}
                                className="rounded-xl bg-[#060D1A] border border-[#1E2E48] p-4 flex flex-col items-center justify-center gap-2 hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 group hover:-translate-y-1"
                            >
                                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{t.icon}</span>
                                <span className="text-xs font-semibold text-slate-100 text-center group-hover:text-cyan-300">{t.name}</span>
                            </div>
                        ))}
                    </div>

                    {/* Banner Box */}
                    <div className="rounded-3xl bg-gradient-to-r from-cyan-950/60 via-[#0A1D36] to-[#060D1A] border border-cyan-500/30 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="relative z-10 max-w-3xl">
                            <span className="px-3 py-1 rounded-md bg-cyan-500/20 text-cyan-300 font-mono text-xs uppercase tracking-wider mb-4 inline-block">
                                Architectural Guarantee
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                                Need a Custom Architectural Audit Before You Build?
                            </h3>
                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                                Our Principal System Architects will inspect your legacy schemas, review API throughput limits, and draft an end-to-end Technical Blueprint tailored to your enterprise.
                            </p>
                            <div className="flex flex-wrap gap-4 items-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all"
                                >
                                    <Send size={15} /> Request Architecture Consultation
                                </Link>
                                <a
                                    href="tel:+919257112126"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#040814] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 text-sm font-semibold transition-all"
                                >
                                    <PhoneCall size={15} className="text-cyan-400" /> +91 92571 12126
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING & CART PACKAGES ═══════════════ */}
            <section id="pricing-plans" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <BarChart3 size={13} />
                            <span>Transparent Packages</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Custom Software{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Engineering Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Transparent, statutory GST-compliant engineering packages. Order blueprints directly online or consult our tech leads for bespoke platforms.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                        {packages.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative rounded-2xl bg-[#060D1A] border ${plan.popular ? "border-cyan-500 ring-2 ring-cyan-500/20" : "border-[#1E2E48]"
                                    } p-8 flex flex-col justify-between hover:border-cyan-500/60 transition-all duration-300 hover:-translate-y-1`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3.5 right-6 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-[11px] font-bold text-white tracking-wide uppercase shadow-md">
                                        Most Popular
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed mb-6">{plan.description}</p>

                                    {/* Price */}
                                    <div className="p-4 rounded-xl bg-[#040814] border border-[#1E2E48] mb-6">
                                        <div className="text-3xl font-extrabold text-white">
                                            ₹{plan.price.toLocaleString("en-IN")}
                                            <span className="text-xs font-normal text-slate-400 ml-1.5 font-mono">
                                                + 18% statutory GST
                                            </span>
                                        </div>
                                        <div className="text-xs text-cyan-400 font-mono mt-1">{plan.period}</div>
                                    </div>

                                    {/* Features */}
                                    <div className="space-y-3 mb-8">
                                        {plan.features.map((feat, fIdx) => (
                                            <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                <CheckCircle2 size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Cart Action */}
                                <div>
                                    {plan.allowCart ? (
                                        <button
                                            onClick={() => handleAddToCart(plan)}
                                            className={`w-full py-3.5 px-6 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all duration-300 ${addedItem === plan.id
                                                ? "bg-emerald-500 text-slate-950 font-bold"
                                                : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                                                }`}
                                        >
                                            {addedItem === plan.id ? (
                                                <>
                                                    <Check size={16} /> Added to Cart!
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCart size={16} /> Add to Cart — Instant Checkout
                                                </>
                                            )}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                                className="w-full py-3.5 px-6 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 bg-[#0A1628] hover:bg-[#0E2038] text-white border border-[#1E2E48] hover:border-cyan-500/50 transition-all duration-300"
                                            >
                                                <MessageCircle size={16} className="text-cyan-400" />
                                                Contact Enterprise Sales
                                            </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        <span>All corporate software contracts backed by Alprocoin India Pvt Ltd (GSTIN: 07AAICH8911J1ZA).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ ACCORDION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>Tech FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Clear answers regarding intellectual property, sprints, pricing, and infrastructure security.
                        </p>
                    </div>

                    <div className="space-y-3.5">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="rounded-2xl bg-[#060D1A] border border-[#1E2E48] overflow-hidden transition-colors"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-white hover:text-cyan-300 transition-colors"
                                >
                                    <span className="font-semibold text-sm sm:text-base flex items-center gap-3">
                                        <span className="text-cyan-400 font-mono text-xs">{String(i + 1).padStart(2, "0")}.</span>
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-cyan-400" : ""
                                            }`}
                                    />
                                </button>
                                {openFaq === i && (
                                    <div className="px-6 pb-6 pt-1 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-[#1E2E48]/50">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FINAL HIGH-TECH CTA ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#040814] via-[#060D1A] to-[#040814] relative overflow-hidden border-t border-[#1E2E48]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400 shadow-lg shadow-cyan-500/10">
                        <Rocket size={30} />
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
                        Ready to Build Software That{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            Empowers Your Enterprise?
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Partner with Alprocoin India Pvt Ltd for proprietary software engineering engineered around your exact corporate processes, strict security standards, and rapid scaling goals.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Start Your Project
                            <ArrowRight size={16} />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 text-slate-100 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <MessageCircle size={16} className="text-emerald-400" />
                            WhatsApp: +91 92571 12126
                        </a>
                    </div>

                    {/* Legal Footprint Notice */}
                    <div className="mt-12 pt-6 border-t border-[#1E2E48]/80 text-[11px] text-slate-400 space-y-1">
                        <p>Alprocoin India Pvt Ltd | Corporate Identity Number (CIN): U62020DC2026PTC474177</p>
                        <p>Registered Office: Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, Delhi — 110006</p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CustomSoftware;