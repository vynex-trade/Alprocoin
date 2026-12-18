import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import {
    Building2,
    Smartphone,
    CreditCard,
    Shield,
    TrendingUp,
    Bot,
    Landmark,
    RefreshCw,
    Headphones,
    Globe,
    BarChart3,
    Cloud,
    CheckCircle2,
    ShieldCheck,
    Activity,
    ChevronDown,
    MessageCircle,
    Lock,
    Code2,
    ArrowRight,
    Zap,
    Terminal,
    Cpu,
    Layers,
    FileCheck,
    Server
} from 'lucide-react';

const Fintech = () => {
    const { addItem } = useCart();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [activeTab, setActiveTab] = useState('digital-banking');

    const heroStats = [
        { value: "52+", label: "Banking Engines Built" },
        { value: "<42ms", label: "Tx Switching Latency" },
        { value: "99.999%", label: "Core CBS Uptime" },
        { value: "PCI-DSS", label: "Level 1 Certified" },
    ];

    const services = [
        {
            id: "digital-banking",
            icon: <Smartphone className="w-6 h-6 text-cyan-400" />,
            title: "Digital Neo-Banking Platforms",
            description:
                "Omnichannel mobile and web banking engines engineered with sub-second response times, biometric multi-factor authentication, and open banking integrations.",
            points: ["Native Mobile Banking (iOS/Android)", "Open Banking & Account Aggregator APIs", "Real-Time Balance & Multi-Account Switch"],
            badge: "Core Solution"
        },
        {
            id: "payment-gateways",
            icon: <CreditCard className="w-6 h-6 text-cyan-400" />,
            title: "Payment Switch & UPI 2.0 Aggregators",
            description:
                "High-throughput payment gateways supporting UPI AutoPay, Recurring Mandates, Tokenized Card Vaults, and instant multi-currency settlement rails.",
            points: ["UPI 2.0 & QR Dynamic Switch", "Card Vault (PCI-DSS Tokenization)", "Automated T+0 / T+1 Settlement Rails"],
            badge: "High Throughput"
        },
        {
            id: "security-compliance",
            icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
            title: "Bank-Grade Security & RegTech",
            description:
                "Zero-trust financial perimeter security featuring hardware security module (HSM) integration, AES-256 field-level encryption, and automated KYC/AML.",
            points: ["Hardware Security Module (HSM) Integration", "Automated Video KYC / Aadhaar CKYC", "SOC 2 Type II & RBI Cyber Security Framework"],
            badge: "Institutional"
        },
        {
            id: "lending-lms",
            icon: <TrendingUp className="w-6 h-6 text-cyan-400" />,
            title: "Lending & NBFC Automation (LOS / LMS)",
            description:
                "End-to-end loan origination and lifecycle management systems with automated underwriting, bureau pulling (CIBIL/Experian), and digital e-NACH collection.",
            points: ["Algorithmic Credit Scoring & Bureau Pull", "Instant e-Sign & e-NACH Mandate Setup", "Automated Delinquency & Dunning Engine"],
            badge: "NBFC Ready"
        },
        {
            id: "ai-fraud",
            icon: <Bot className="w-6 h-6 text-cyan-400" />,
            title: "AI Fraud Prevention & AML Sentinel",
            description:
                "Sub-millisecond machine learning algorithms that evaluate transaction telemetry in real time to stop fraudulent transfers, card testing, and identity theft.",
            points: ["Sub-50ms Real-Time Risk Scoring", "Graph Database Anti-Money Laundering (AML)", "Behavioral Biometrics & Device Fingerprinting"],
            badge: "AI Powered"
        },
        {
            id: "cbs-modernization",
            icon: <Landmark className="w-6 h-6 text-cyan-400" />,
            title: "Core Banking Systems (CBS) Modernization",
            description:
                "Microservices-based CBS architecture enabling legacy core offloading, high-concurrency ledger operations, and ISO 20022 message compliance.",
            points: ["Immutable Double-Entry Ledger Engine", "ISO 20022 Financial Messaging", "Scalable High-Concurrency GL Switch"],
            badge: "Enterprise"
        },
    ];

    const enterpriseFeatures = [
        {
            icon: <RefreshCw className="w-5 h-5 text-cyan-400" />,
            title: "Zero-Latency API Switch",
            desc: "Event-driven REST and gRPC microservices delivering sub-45ms responses across multi-bank gateways."
        },
        {
            icon: <Shield className="w-5 h-5 text-cyan-400" />,
            title: "PCI-DSS Level 1 & HSM",
            desc: "Hardware Security Module tokenization ensuring zero plaintext cardholder data touches your application servers."
        },
        {
            icon: <Globe className="w-5 h-5 text-cyan-400" />,
            title: "Multi-Currency & FX Rails",
            desc: "Cross-border payment infrastructure supporting 150+ currencies with real-time treasury rate locking."
        },
        {
            icon: <BarChart3 className="w-5 h-5 text-cyan-400" />,
            title: "Automated Reconciliation",
            desc: "End-of-day automated three-way reconciliation matching bank statements, gateway logs, and internal ledgers."
        },
        {
            icon: <Cloud className="w-5 h-5 text-cyan-400" />,
            title: "High-Availability Cloud CBS",
            desc: "Active-active multi-region deployment on AWS FinCloud / Azure Banking Zone with 99.999% SLA."
        },
        {
            icon: <CheckCircle2 className="w-5 h-5 text-cyan-400" />,
            title: "RBI & Global Compliance",
            desc: "Built-in localization adhering to RBI Master Directions, localized data residency, GDPR, and SOC 2."
        },
    ];

    const technologies = [
        { name: "Java Spring Boot 3", type: "Core Banking Engine", tag: "Java 21" },
        { name: "Golang (gRPC)", type: "Ultra-Fast Switch", tag: "Microservices" },
        { name: "PostgreSQL & CockroachDB", type: "Distributed ACID Ledger", tag: "DB" },
        { name: "Apache Kafka", type: "Event Sourcing & Streaming", tag: "Messaging" },
        { name: "Redis Enterprise", type: "In-Memory Session & Cache", tag: "Low-Latency" },
        { name: "React Native / Flutter", type: "Biometric Mobile Banking", tag: "Mobile" },
        { name: "Python / PyTorch", type: "Fraud & AML Intelligence", tag: "AI/ML" },
        { name: "AWS FinCloud / Kubernetes", type: "Zero-Downtime Infrastructure", tag: "Cloud" },
    ];

    const process = [
        {
            step: "01",
            title: "Regulatory & Architecture Blueprint",
            description: "Comprehensive requirement scoping, RBI compliance mapping, and zero-trust architectural blueprint design."
        },
        {
            step: "02",
            title: "Ledger & Core API Development",
            description: "Engineering double-entry immutable ledgers, payment switch microservices, and HSM tokenization vaults."
        },
        {
            step: "03",
            title: "VAPT & Penetration Testing",
            description: "Rigorous CERT-In empaneled security audits, load stress tests up to 10,000 TPS, and simulated fraud attacks."
        },
        {
            step: "04",
            title: "Production Deployment & 24/7 NOC",
            description: "Controlled pilot rollout with live telemetry, automated settlement monitors, and dedicated L3 support."
        },
    ];

    const pricingTiers = [
        {
            name: "FinTech Gateway & VAPT Audit",
            price: 49999,
            description: "Comprehensive security audit, payment gateway migration, and PCI-DSS compliance readiness.",
            features: [
                "PCI-DSS L1 Security Readiness Audit",
                "UPI & Multi-Gateway Switch Integration",
                "Field-Level Encryption & Tokenization Setup",
                "CERT-In Standard VAPT Report",
                "30 Days Post-Deployment Technical Support"
            ],
            buttonText: "Purchase Security Package",
            highlight: false
        },
        {
            name: "Neo-Bank / LOS Suite MVP",
            price: 185000,
            description: "Complete digital lending or neo-banking platform with mobile app, KYC engine, and core ledger.",
            features: [
                "iOS & Android White-Label Mobile App",
                "Automated Aadhaar / PAN CKYC Verification",
                "Double-Entry Core Ledger System",
                "Dynamic UPI AutoPay & Payment Gateway",
                "Real-Time Admin Operations Dashboard",
                "3 Months SLA Support & AMC Included"
            ],
            buttonText: "Deploy FinTech MVP",
            highlight: true
        },
        {
            name: "Enterprise Core Banking / CBS",
            price: "Custom",
            description: "Institutional CBS modernization, custom credit engine, or cross-border remittance architecture.",
            features: [
                "Custom High-Concurrency CBS Microservices",
                "ISO 20022 Financial Switch & SWIFT Connector",
                "Real-Time AI Anti-Fraud / AML Sentinel",
                "Dedicated On-Premise / FinCloud Deployment",
                "24/7 Dedicated NOC & Banking Engineers",
                "Comprehensive Source Code Ownership & IP"
            ],
            buttonText: "Schedule Architecture Call",
            highlight: false
        }
    ];

    const faqs = [
        {
            q: "How does Haryvion ensure regulatory compliance with RBI and international banking norms?",
            a: "All fintech software architected by Haryvion adheres strictly to RBI Master Directions for Digital Payment Security Controls, localized Indian data residency mandates, PCI-DSS Level 1 tokenization, and SOC 2 Type II compliance. We provide audit-ready technical documentation and assist during CERT-In security certifications."
        },
        {
            q: "What is the typical development timeline for a FinTech MVP vs. a full Core Banking System?",
            a: "A functional FinTech MVP (such as a digital wallet, UPI gateway, or NBFC loan origination platform) typically ships in 6 to 10 weeks. A high-concurrency Core Banking System (CBS) or full-scale Neo-Banking suite with multiple bank host-to-host integrations takes 3 to 6 months depending on regulatory workflows."
        },
        {
            q: "How do you protect customer financial data and transaction ledgers from tampering?",
            a: "We implement defense-in-depth security: all sensitive fields (card numbers, balances, PII) utilize AES-256 envelope encryption backed by Hardware Security Modules (HSM). Ledgers are built on double-entry, write-only immutable logs where every balance change requires an auditable cryptographic counter-entry."
        },
        {
            q: "Do you charge transaction percentages or per-payment commissions?",
            a: "No. Alprocoin is purely an institutional technology and engineering partner. We do not extract hidden per-transaction cuts or take commission from your payment flows. Our commercial engagements are completely transparent: fixed-scope project development, managed retainers, or dedicated engineering squads."
        },
        {
            q: "Can Haryvion integrate with existing legacy Core Banking Systems (Finacle, TCS BaNCS, Flexcube)?",
            a: "Yes. We specialize in building low-latency API abstraction layers and message adapters (ISO 8583, ISO 20022, XML/SOAP, and JSON/gRPC) that wrap legacy core banking systems without requiring risky, wholesale system replacements."
        }
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
            <Navbar />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="relative pt-36 pb-24 overflow-hidden border-b border-[#1E2E48]/60">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none" />
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: "radial-gradient(circle, #FE7E02 1px, transparent 1px)",
                        backgroundSize: "32px 32px"
                    }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column */}
                        <div className="lg:col-span-7 text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6"
                            >
                                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                                RBI & PCI-DSS L1 Compliant Engineering
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white"
                            >
                                Next-Gen <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                                    FinTech & Banking
                                </span> <br />
                                Infrastructure
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-slate-300 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed font-light"
                            >
                                Alprocoin engineers institutional-grade core banking, instant payment switches,
                                automated lending systems, and AI fraud sentinels for banks, NBFCs, and global FinTech pioneers.
                            </motion.p>

                            {/* Metric Badges */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
                            >
                                {heroStats.map((stat, i) => (
                                    <div key={i} className="p-3.5 rounded-xl bg-[#060D1A]/80 border border-[#1E2E48] backdrop-blur-md">
                                        <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-400">{stat.value}</div>
                                        <div className="text-[11px] text-slate-400 mt-0.5 tracking-tight">{stat.label}</div>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Action Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="flex flex-wrap items-center gap-4"
                            >
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_25px_rgba(6,182,212,0.35)] flex items-center gap-2"
                                >
                                    Consult FinTech Architects <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] hover:border-cyan-500/40 text-slate-100 font-semibold rounded-xl transition-all flex items-center gap-2"
                                >
                                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                                    Direct Hotline: +91 92571 12126
                                </a>
                            </motion.div>
                        </div>

                        {/* Right Column: Cyber Banking Telemetry Terminal */}
                        <div className="lg:col-span-5 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="relative z-10 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 shadow-2xl backdrop-blur-xl"
                            >
                                {/* Header HUD */}
                                <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-xs font-mono uppercase tracking-widest text-slate-300 font-semibold">
                                            Core Switch: Live Telemetry
                                        </span>
                                    </div>
                                    <div className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-400">
                                        TPS: 1,842 / sec
                                    </div>
                                </div>

                                {/* Simulated Ledger Cards */}
                                <div className="space-y-3 mb-5">
                                    <div className="p-3.5 bg-[#0A1628] rounded-xl border border-white/5 flex items-center justify-between">
                                        <div>
                                            <div className="text-[10px] uppercase font-mono text-slate-400">Total Settlement Volume (24h)</div>
                                            <div className="text-xl font-bold font-mono text-white mt-0.5">₹ 14,82,90,450.00</div>
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                                                <Activity className="w-3 h-3" /> 99.999% OK
                                            </span>
                                        </div>
                                    </div>

                                    {/* Transaction Feed */}
                                    <div className="bg-[#040814] p-3.5 rounded-xl border border-white/5 font-mono text-xs space-y-2.5">
                                        <div className="flex items-center justify-between text-slate-400 text-[10px] pb-1 border-b border-white/5">
                                            <span>TXN HASH</span>
                                            <span>CHANNEL</span>
                                            <span>STATUS</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400 font-mono">0x92f...a12c</span>
                                            <span className="text-slate-400">UPI 2.0 AutoPay</span>
                                            <span className="text-emerald-400 font-bold">SETTLED (18ms)</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400 font-mono">0x44c...771e</span>
                                            <span className="text-slate-400">IMPS Outward</span>
                                            <span className="text-emerald-400 font-bold">SETTLED (32ms)</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400 font-mono">0x18b...ff89</span>
                                            <span className="text-slate-400">Card Tokenized</span>
                                            <span className="text-cyan-400 font-bold">VAULT OK</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Vault Indicator */}
                                <div className="p-3.5 bg-[#0A1D36]/80 rounded-xl border border-cyan-500/20 flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-white">HSM Cryptographic Key Vault</div>
                                        <div className="text-[11px] text-slate-400">AES-256-GCM Field-Level Encryption Active</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Decorative Backdrops */}
                            <div className="absolute -top-10 -right-10 w-56 h-56 bg-cyan-500/15 blur-3xl rounded-full pointer-events-none" />
                            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-blue-600/15 blur-3xl rounded-full pointer-events-none" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ CORE FINTECH SERVICES ═══════════════ */}
            <section className="py-24 bg-[#060D1A] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            End-to-End Capabilities
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                            Comprehensive Financial Technology Suites
                        </h2>
                        <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                            From high-concurrency payment routing to automated credit engines, we build resilient,
                            scalable, and audited financial software.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((svc) => (
                            <motion.div
                                key={svc.id}
                                whileHover={{ y: -6 }}
                                transition={{ duration: 0.2 }}
                                className="p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            {svc.icon}
                                        </div>
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                                            {svc.badge}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                        {svc.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                                        {svc.description}
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-white/5 space-y-2.5">
                                    {svc.points.map((pt, idx) => (
                                        <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                                            <span>{pt}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ ENTERPRISE SECURITY & ARCHITECTURE ═══════════════ */}
            <section className="py-24 bg-[#040814] relative border-y border-[#1E2E48]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                                Zero-Trust Security
                            </div>
                            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                                Institutional Reliability. <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    Zero Vulnerabilities.
                                </span>
                            </h2>
                            <p className="text-slate-300 text-base leading-relaxed mb-8 font-light">
                                Financial software demands flawless execution. Haryvion embeds security into the core CI/CD pipeline,
                                guaranteeing compliance with central bank regulations, high-volume stress testing, and continuous penetration audits.
                            </p>

                            <div className="space-y-4">
                                <div className="p-4 bg-[#060D1A] border border-[#1E2E48] rounded-xl flex items-start gap-3.5">
                                    <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-sm text-white">PCI-DSS Level 1 & SOC 2 Ready</div>
                                        <div className="text-xs text-slate-400 mt-0.5">Compliant data tokenization preventing plaintext card storage.</div>
                                    </div>
                                </div>
                                <div className="p-4 bg-[#060D1A] border border-[#1E2E48] rounded-xl flex items-start gap-3.5">
                                    <Landmark className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-sm text-white">RBI Master Directions Aligned</div>
                                        <div className="text-xs text-slate-400 mt-0.5">Strict adherence to Indian data localization and cyber security framework.</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {enterpriseFeatures.map((feat, i) => (
                                <div
                                    key={i}
                                    className="p-6 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/30 transition-all duration-300"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                                        {feat.icon}
                                    </div>
                                    <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ TECH STACK MATRIX ═══════════════ */}
            <section className="py-24 bg-[#060D1A]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                            Modern FinTech Technology Matrix
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Engineered with resilient languages and databases engineered for immutable ACID transactions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {technologies.map((tech, i) => (
                            <div
                                key={i}
                                className="p-6 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/30 transition-all group"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                                        {tech.tag}
                                    </span>
                                    <Code2 className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                                </div>
                                <div className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                                    {tech.name}
                                </div>
                                <div className="text-xs text-slate-400 mt-1 font-light">{tech.type}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING & CART INTEGRATION ═══════════════ */}
            <section className="py-24 bg-[#040814] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            Fixed & Transparent Engagements
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
                            Predictable FinTech Engineering
                        </h2>
                        <p className="text-slate-400">
                            Clear timelines, zero hidden transaction fees, and 100% intellectual property transfer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {pricingTiers.map((tier, index) => (
                            <div
                                key={index}
                                className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${tier.highlight
                                    ? 'bg-[#0A1D36] border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.15)] lg:scale-105 z-10'
                                    : 'bg-[#060D1A] border-[#1E2E48] hover:border-white/20'
                                    }`}
                            >
                                {tier.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-full uppercase tracking-widest">
                                        Most Popular
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                                    <div className="mb-6">
                                        {typeof tier.price === 'number' ? (
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-4xl font-extrabold text-white">₹{tier.price.toLocaleString()}</span>
                                                <span className="text-slate-400 text-xs">/ project</span>
                                            </div>
                                        ) : (
                                            <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                                        )}
                                        <p className="text-xs text-slate-400 mt-2 min-h-[36px]">{tier.description}</p>
                                    </div>

                                    <div className="space-y-3.5 mb-8">
                                        {tier.features.map((feature, fIndex) => (
                                            <div key={fIndex} className="flex items-start gap-3 text-xs">
                                                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                                <span className="text-slate-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <button
                                        onClick={() => {
                                            if (typeof tier.price === 'number') {
                                                addItem({
                                                    id: `fintech-${tier.name.toLowerCase().replace(/\s+/g, '-')}`,
                                                    name: `FinTech: ${tier.name}`,
                                                    price: tier.price,
                                                    // image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=2942&auto=format&fit=crop'
                                                    category: 'FinTech Services',
                                                });
                                            } else {
                                                window.location.href = '/contact';
                                            }
                                        }}
                                        className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${tier.highlight
                                            ? 'bg-cyan-500 text-[#040814] hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                                            : 'bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] text-white hover:border-cyan-500/40'
                                            }`}
                                    >
                                        {tier.buttonText}
                                    </button>
                                    {typeof tier.price === 'number' && (
                                        <p className="text-[10px] text-slate-400 text-center mt-3 uppercase tracking-tighter">
                                            +18% Statutory GST Applicable at Checkout
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ ENGINEERING PROCESS ═══════════════ */}
            <section className="py-24 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                            Institutional Delivery Framework
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Strict compliance controls from initial discovery to live clearing-house production.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {process.map((p, i) => (
                            <div key={i} className="p-6 bg-[#060D1A] border border-[#1E2E48] rounded-2xl relative group">
                                <div className="text-3xl font-extrabold font-mono text-cyan-500/30 mb-4 group-hover:text-cyan-400 transition-colors">
                                    {p.step}
                                </div>
                                <h3 className="font-bold text-white text-base mb-2">{p.title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed font-light">{p.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 bg-[#040814]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            FinTech Advisory
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-white hover:text-cyan-300 transition-colors"
                                >
                                    <span className="font-semibold text-sm sm:text-base">
                                        {i + 1}. {faq.q}
                                    </span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180 text-cyan-400' : ''
                                            }`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <p className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-white/5 pt-4 font-light">
                                                {faq.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ CTA FOOTER BANNER ═══════════════ */}
            <section className="pb-24 bg-[#040814]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-cyan-950/40 via-[#060D1A] to-blue-950/40 border border-cyan-500/30 rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div className="text-left max-w-xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase mb-4">
                                    Direct FinTech Consultation
                                </div>
                                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                                    Ready to Architect Your Financial Product?
                                </h3>
                                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                                    Partner with Alprocoin to design, build, and scale high-concurrency payment switches,
                                    neo-banking applications, and loan management engines.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_25px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 text-sm"
                                >
                                    Schedule Consultation <ArrowRight className="w-4 h-4" />
                                </Link>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] hover:border-emerald-500/40 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                                >
                                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                                    WhatsApp Direct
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

export default Fintech;