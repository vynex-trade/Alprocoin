import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Star,
    Monitor,
    Code2,
    Database,
    ShieldCheck,
    Zap,
    Rocket,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Cpu,
    Layers,
    Terminal,
    Activity,
    Server,
    Boxes,
    Lock,
    GitBranch,
    RefreshCw,
    Sparkles,
    Radio,
    Workflow,
    Globe
} from "lucide-react";

const MernStack = () => {
    const { addItem } = useCart();
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [addedItem, setAddedItem] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAddToCart = (plan: { id: string; name: string; price: number; image: string }) => {
        addItem({
            id: plan.id,
            name: plan.name,
            price: plan.price,
            category: "MERN Stack Development",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "mern-mvp-starter",
            name: "MERN MVP Rapid Launch Suite",
            price: 39999,
            period: "Turnkey MVP Delivery",
            description: "Full-stack prototype with React 19 frontend, Node.js API, MongoDB database, and JWT security.",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80",
            specs: [
                "React 19 + Tailwind CSS Modern UI",
                "Node.js & Express RESTful API Endpoints",
                "MongoDB Atlas Schema & Indexing",
                "JWT Authentication & Password Hashing",
                "Automated Form Validation (Zod / Joi)",
                "30 Days Post-Launch SLA Support",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "mern-business-platform",
            name: "MERN Business Platform",
            price: 79999,
            period: "Production Web Application",
            description: "Enterprise web application with role-based access control, Razorpay/Stripe payments, and admin metrics.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Complex Multi-Role Admin Dashboard",
                "Aggregated MongoDB Analytics Pipelines",
                "Payment Gateway Integration (UPI / Card)",
                "Real-Time WebSockets (Socket.io Alerts)",
                "Docker Containerization & CI/CD Config",
                "90 Days Dedicated SLA Maintenance",
            ],
            popular: true,
            allowCart: false,
        },
        {
            id: "mern-saas-suite",
            name: "Multi-Tenant MERN SaaS Suite",
            price: 149999,
            period: "Bespoke SaaS Engine",
            description: "Multi-tenant software-as-a-service architecture with automated recurring billing, Redis caching, and org workspaces.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Multi-Tenant Database Isolation Schemas",
                "Automated Recurring Subscription Billing",
                "Redis Distributed Cache & Rate Limiting",
                "Microservice Queue Worker (BullMQ / RabbitMQ)",
                "Zero-Trust OWASP Security Hardening",
                "6 Months 24/7 SLA & DevOps Support",
            ],
            popular: false,
            allowCart: false,
        },
        {
            id: "enterprise-mern-cluster",
            name: "Enterprise Distributed Cluster",
            price: 299999,
            period: "High-Concurrency Scale",
            description: "High-throughput microservices ecosystem with Kubernetes orchestration, Kafka data streaming, and 99.99% uptime.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Kubernetes Multi-Node Cluster Orchestration",
                "MongoDB Sharding & Replica Set Tuning",
                "Kafka / RabbitMQ Event-Driven Streaming",
                "Automated Multi-Region Edge Failover",
                "Dedicated Engineering Pod & Architect",
                "1 Year 24/7 Priority Emergency SLA",
            ],
            popular: false,
            allowCart: false,
        },
    ];

    const services = [
        {
            icon: Monitor,
            badge: "Frontend Layer",
            title: "React 19 Reactive UI Engineering",
            description: "High-performance responsive user interfaces built with React 19, TypeScript, state managers (Zustand/Redux), and Tailwind CSS.",
            features: ["Component-Driven Atomic Design", "Optimistic UI State Updates", "Client-Side Caching (TanStack Query)", "Sub-Second Interactive Latency"],
        },
        {
            icon: Code2,
            badge: "API Middleware",
            title: "Node.js & Express.js Backends",
            description: "Non-blocking, event-driven REST and GraphQL microservice architectures engineered for high concurrency and low memory footprint.",
            features: ["Asynchronous Event-Driven Architecture", "Zod Strict Request Payload Validation", "Custom Middleware Security Pipeline", "Comprehensive OpenAPI / Swagger Docs"],
        },
        {
            icon: Database,
            badge: "NoSQL Core",
            title: "MongoDB Schema & Aggregation",
            description: "Scalable document database architectures with compound indexing, aggregation pipelines, replica sets, and Mongoose schema validation.",
            features: ["High-Throughput Aggregation Pipelines", "Compound & Geospatial Indexing", "Replica Set & Sharding Optimization", "Automated Daily Point-in-Time Backups"],
        },
        {
            icon: Zap,
            badge: "Real-Time Engine",
            title: "Socket.io Bi-Directional Feeds",
            description: "Instantaneous data synchronization for live trading dashboards, in-app messaging, collaborative workspaces, and push alerts.",
            features: ["Bi-Directional WebSocket Streaming", "Presence Detection & Typing Feeds", "Multi-Room Broadcast Topologies", "Redis Pub/Sub Horizontal Scaling"],
        },
        {
            icon: ShieldCheck,
            badge: "Zero-Trust Security",
            title: "Enterprise Auth & Hardening",
            description: "Ironclad application protection including JWT token rotation, RBAC permission matrices, rate limiting, and helmet headers.",
            features: ["JWT Access & Refresh Token Rotation", "Role-Based Access Control (RBAC)", "Distributed IP Rate Limiting", "CORS, XSS & SQL/NoSQL Injection Shield"],
        },
        {
            icon: Rocket,
            badge: "Cloud DevOps",
            title: "Docker, CI/CD & Cloud Orchestration",
            description: "Containerized environments deployed via GitHub Actions onto AWS (ECS / EKS), DigitalOcean, or private KVM hypervisors.",
            features: ["Multi-Stage Docker Containerization", "Automated GitHub Actions CI/CD", "PM2 Cluster & Nginx Reverse Proxy", "Prometheus & Grafana Health Metrics"],
        },
    ];

    const process = [
        {
            step: "01",
            title: "Data Modeling & API Contract",
            time: "Sprint 1",
            description: "Design MongoDB collections, indexing schemas, user journey wireframes, and Swagger/OpenAPI endpoint contracts.",
        },
        {
            step: "02",
            title: "Node.js API & Microservice Build",
            time: "Sprint 2",
            description: "Implement Express routing, authentication pipelines, database models, and unit integration tests.",
        },
        {
            step: "03",
            title: "React UI & Real-Time Binding",
            time: "Sprint 3",
            description: "Connect responsive React views to backend REST/WebSocket endpoints with client-side caching and state sync.",
        },
        {
            step: "04",
            title: "Load Stress Tests & Cloud Rollout",
            time: "Sprint 4",
            description: "Perform 10k concurrent request load testing, security vulnerability scans, and containerized zero-downtime deployment.",
        },
    ];

    const technologies = [
        { name: "MongoDB", icon: "🍃", category: "Database" },
        { name: "Express.js", icon: "⚡", category: "Backend" },
        { name: "React 19", icon: "⚛️", category: "Frontend" },
        { name: "Node.js 22", icon: "🟢", category: "Runtime" },
        { name: "TypeScript", icon: "📘", category: "Language" },
        { name: "Redis Cache", icon: "🔴", category: "Cache" },
        { name: "Socket.io", icon: "🔌", category: "Real-time" },
        { name: "Docker & K8s", icon: "🐳", category: "DevOps" },
    ];

    const faqs = [
        {
            q: "Why is the MERN Stack ideal for modern web applications and SaaS platforms?",
            a: "The MERN stack (MongoDB, Express, React, Node.js) allows full-stack JavaScript/TypeScript across both frontend and backend. This unified language stack drastically reduces development cycles, ensures seamless JSON serialization, enables rich component interactivity, and provides extreme horizontal scalability through Node's non-blocking I/O event loop.",
        },
        {
            q: "How does MongoDB scale compared to traditional relational SQL databases?",
            a: "MongoDB's document-oriented NoSQL architecture stores dynamic JSON-like records, allowing flexible schema iterations without cumbersome database migrations. It scales horizontally across distributed replica sets and shards, making it exceptional for fast-growing data models, analytics feeds, and high-velocity SaaS user bases.",
        },
        {
            q: "Do you write MERN applications in strict TypeScript?",
            a: "Yes. Every enterprise MERN project at Alprocoin is engineered in strict TypeScript. We share type definitions between our backend API responses and frontend React hooks, eliminating runtime type mismatch errors completely.",
        },
        {
            q: "Can the MERN stack handle thousands of simultaneous real-time users?",
            a: "Yes. By clustering Node.js processes, configuring Redis as a shared in-memory session and Pub/Sub broker, and utilizing Socket.io WebSocket connections, we benchmark and architect MERN systems to easily sustain tens of thousands of concurrent active connections.",
        },
        {
            q: "Who owns the source code and Intellectual Property (IP)?",
            a: "You own 100% of the proprietary source code, database architectures, and design assets. Alprocoin India Pvt Ltd executes legally binding IP assignment agreements transferring all repository access upon project milestone completion.",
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
                        {/* Left Column */}
                        <div className="lg:col-span-7">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md">
                                <Boxes size={13} className="text-cyan-400 animate-spin-slow" />
                                <span>Full-Stack MERN Architecture Engineering</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                End-to-End{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    MERN Stack
                                </span>{" "}
                                Web Applications & SaaS Platforms
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Build robust, high-concurrency web platforms powered by{" "}
                                <strong className="text-white font-medium">MongoDB, Express.js, React 19, and Node.js</strong>. Turnkey MVP development starting from ₹39,999 backed by statutory GST compliance by Alprocoin India Pvt Ltd.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "100% TypeScript Monorepo", icon: Code2 },
                                    { label: "Real-Time Socket.io Feeds", icon: Zap },
                                    { label: "Sub-20ms DB Queries", icon: Database },
                                    { label: "100% Client IP Ownership", icon: ShieldCheck },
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

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4 items-center">
                                <a
                                    href="#pricing"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <Rocket size={17} />
                                    Explore MERN Packages
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    Instant WhatsApp Consultation
                                </a>
                            </div>
                        </div>

                        {/* Right Telemetry / Terminal HUD */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl bg-[#060D1A]/90 border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-xl">
                                {/* HUD Header */}
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                        <span className="text-xs font-mono text-slate-400 ml-2">server.ts (Node 22 LTS)</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        MERN CLUSTER ONLINE
                                    </span>
                                </div>

                                {/* Operations Telemetry */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Event Loop Latency</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <Zap size={15} /> 1.12ms (Optimal)
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">MongoDB Replica</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <Database size={15} /> 3 Nodes Synced
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Socket.io Connections</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Radio size={15} /> 14,820 Live
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">API Throughput</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <Activity size={15} /> 9,450 req/s
                                        </div>
                                    </div>
                                </div>

                                {/* Live Console Output */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <div className="text-slate-400">// MERN Microservice Health Feed</div>
                                    <div className="text-cyan-300">GET /api/v1/analytics/realtime - 200 OK (8ms)</div>
                                    <div className="text-emerald-400">MongoDB: Compound index cache hit ratio 99.4%</div>
                                    <div className="text-purple-300">Socket.io: Emitted broadcast to 84 enterprise channels</div>
                                    <div className="text-slate-400 pt-1 border-t border-[#1E2E48]/60 flex items-center gap-1.5">
                                        <CheckCircle2 size={12} className="text-emerald-400" />
                                        Zero uncaught exceptions. Production cluster healthy.
                                    </div>
                                </div>

                                {/* Legal Footprint */}
                                <div className="mt-4 pt-3 border-t border-[#1E2E48] flex items-center justify-between text-[11px] text-slate-400 font-mono">
                                    <span>CIN: U62020DC2026PTC474177</span>
                                    <span className="text-cyan-400">GST: 07AAICH8911J1ZA</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ TECH MATRIX ═══════════════ */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
                        {technologies.map((t, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl bg-[#060D1A] border border-[#1E2E48] p-4 flex flex-col items-center justify-center gap-2 hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 group hover:-translate-y-1"
                            >
                                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{t.icon}</span>
                                <span className="text-xs font-semibold text-slate-100 text-center group-hover:text-cyan-300">{t.name}</span>
                                <span className="text-[10px] font-mono text-slate-400">{t.category}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ WHAT WE BUILD / SERVICES ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full-Stack Engineering</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            What We Build With the{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                MERN Stack
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            From fast MVP software validation to multi-tenant SaaS empires, our team crafts production-hardened full-stack systems.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-7 hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                                                <Icon size={24} />
                                            </div>
                                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#040814] border border-[#1E2E48] text-cyan-300">
                                                {service.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                            {service.title}
                                        </h3>
                                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]">
                                        {service.features.map((feat, fIndex) => (
                                            <div key={fIndex} className="flex items-center gap-2 text-xs text-slate-300">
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

            {/* ═══════════════ ENGINEERING PROCESS ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Workflow size={13} />
                            <span>Sprint Roadmap</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 4-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Full-Stack Delivery Pipeline
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A structured agile methodology ensuring clean API schemas, responsive React state synchronization, and reliable cloud deployments.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {process.map((step, index) => (
                            <div
                                key={index}
                                className="relative rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-6 hover:border-cyan-500/40 hover:bg-[#0A1628] transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono font-bold text-sm flex items-center justify-center">
                                            {step.step}
                                        </span>
                                        <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-[#040814] border border-[#1E2E48]">
                                            {step.time}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-white text-base mb-2">{step.title}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                                </div>
                                <div className="mt-5 pt-3 border-t border-[#1E2E48] flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
                                    <CheckCircle2 size={12} /> Milestone Verified
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING & CART PLANS ═══════════════ */}
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Sparkles size={13} />
                            <span>Transparent Pricing</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            MERN Stack{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Development Packages
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Direct online cart checkout for starter MVP packages under ₹50,000. Enterprise SaaS platforms backed by full SLA agreements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative rounded-2xl bg-[#060D1A] border ${plan.popular ? "border-cyan-500 ring-2 ring-cyan-500/20" : "border-[#1E2E48]"
                                    } p-6 flex flex-col justify-between hover:border-cyan-500/60 transition-all duration-300 hover:-translate-y-1`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-[10px] font-bold text-white tracking-wider uppercase shadow-md">
                                        Most Popular
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                                    <p className="text-slate-400 text-xs mb-4 min-h-[36px]">{plan.description}</p>

                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48] mb-5">
                                        <div className="text-2xl font-extrabold text-white">
                                            ₹{plan.price.toLocaleString("en-IN")}
                                            <span className="text-[10px] font-normal text-slate-400 ml-1 font-mono">
                                                + 18% GST
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-cyan-400 font-mono mt-0.5">{plan.period}</div>
                                    </div>

                                    <div className="space-y-2.5 mb-6">
                                        {plan.specs.map((spec, sIdx) => (
                                            <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-300">
                                                <Check size={13} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span>{spec}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    {plan.allowCart ? (
                                        <button
                                            type="button"
                                            onClick={() => handleAddToCart(plan)}
                                            className={`w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all duration-300 ${addedItem === plan.id
                                                ? "bg-emerald-500 text-slate-950 font-bold"
                                                : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                                                }`}
                                        >
                                            {addedItem === plan.id ? (
                                                <>
                                                    <Check size={15} /> Added to Cart!
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCart size={15} /> Add to Cart — Instant Checkout
                                                </>
                                            )}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 bg-[#0A1628] hover:bg-[#0E2038] text-white border border-[#1E2E48] hover:border-cyan-500/50 transition-all duration-300"
                                        >
                                            <MessageCircle size={15} className="text-cyan-400" />
                                            Contact Enterprise Sales
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        <span>All software agreements executed by Alprocoin India Pvt Ltd (CIN: U62020DC2026PTC474177).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>Full-Stack FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Answers regarding TypeScript integration, MongoDB scaling, real-time WebSockets, and IP ownership.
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
                        Ready to Build an Enterprise{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            MERN Stack Application?
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Partner with Alprocoin India Pvt Ltd for production-ready MERN development engineered for high transaction speed, robust NoSQL data architecture, and continuous scale.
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

                    {/* Legal Notice */}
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

export default MernStack;