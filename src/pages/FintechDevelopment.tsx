import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import {
    ArrowRight,
    Network,
    CheckCircle2,
    Cloud,
    Shield,
    BarChart3,
    Code2,
    Smartphone,
    Headphones,
    Fingerprint,
    FileText,
    Wallet,
    Phone,
    IdCard,
    Landmark,
    Receipt,
    Plane,
    CreditCard,
    PanelsTopLeft,
    IndianRupee,
    MessageCircle,
    Building2,
    Users,
    Handshake,
    ChevronDown,
    Star,
    Zap,
    LayoutGrid,
    Lock,
    Terminal,
    Activity,
    Server
} from 'lucide-react';

const FintechDevelopment = () => {
    const { addItem } = useCart();
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const heroStats = [
        { value: "52+", label: "Platforms Deployed" },
        { value: "250+", label: "B2B Enterprise Clients" },
        { value: "99%", label: "Client Satisfaction" },
    ];

    const businessModels = [
        {
            icon: <LayoutGrid className="w-7 h-7 text-white" />,
            iconBg: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400",
            title: "B2B Enterprise Platforms",
            badge: "Enterprise",
            description:
                "Scalable, secure enterprise-grade platforms tailored to complex multi-tenant business workflows with RBAC and automated compliance reporting.",
            points: [
                "Custom B2B software with microservice architecture",
                "Workflow automation & third-party ERP integrations",
                "Secure multi-tenant scalable systems",
                "SLA-backed uptime & 24/7 NOC support",
            ],
        },
        {
            icon: <Smartphone className="w-7 h-7 text-white" />,
            iconBg: "bg-blue-500/15 border-blue-500/30 text-blue-400",
            title: "B2C Consumer Platforms",
            badge: "Consumer",
            description:
                "User-centric digital experiences engineered for maximum engagement and retention — from consumer fintech wallets to lifestyle super-apps.",
            points: [
                "B2C web & native mobile app development",
                "FinTech apps with PCI-DSS secure payment rails",
                "High-performance, biometric-friendly UX",
                "Built for modern digital-native consumers",
            ],
        },
        {
            icon: <Handshake className="w-7 h-7 text-white" />,
            iconBg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
            title: "Reseller & Distribution Networks",
            badge: "Network",
            description:
                "Powerful multi-level reseller portals enabling rapid business expansion through role-based agent networks and real-time commission engines.",
            points: [
                "Advanced B2B & B2C reseller portal development",
                "Role-based dashboards & commission management",
                "Highly customizable & scalable modular architecture",
                "Built to maximize revenue and partner growth",
            ],
        },
    ];

    const features = [
        {
            icon: <Cloud className="w-5 h-5 text-cyan-400" />,
            title: "High-Availability Cloud",
            description: "Scalable multi-region cloud infrastructure with 99.9% uptime guarantee and automated disaster recovery.",
        },
        {
            icon: <Shield className="w-5 h-5 text-cyan-400" />,
            title: "Enterprise-Grade Security",
            description: "AES-256 encryption, multi-factor authentication, and PCI-DSS compliance for zero-vulnerability operations.",
        },
        {
            icon: <BarChart3 className="w-5 h-5 text-cyan-400" />,
            title: "Real-Time Analytics",
            description: "Comprehensive telemetry dashboards with live transaction monitoring and custom report generation.",
        },
        {
            icon: <Code2 className="w-5 h-5 text-cyan-400" />,
            title: "RESTful API Integration",
            description: "Well-documented APIs with webhooks and sandbox environments for seamless third-party integration.",
        },
        {
            icon: <Smartphone className="w-5 h-5 text-cyan-400" />,
            title: "Mobile-First Design",
            description: "Responsive progressive web apps and native apps optimized for all devices and network conditions.",
        },
        {
            icon: <Headphones className="w-5 h-5 text-cyan-400" />,
            title: "24/7 Dedicated Support",
            description: "Round-the-clock technical support via chat, email, and direct hotline with guaranteed SLA response.",
        },
    ];

    const fintechServices = [
        {
            icon: <Fingerprint className="w-6 h-6 text-white" />,
            iconBg: "bg-cyan-500",
            title: "AEPS",
            description: "Aadhaar Enabled Payment System for cash withdrawal, balance inquiry and mini statement services.",
        },
        {
            icon: <FileText className="w-6 h-6 text-white" />,
            iconBg: "bg-blue-600",
            title: "BBPS",
            description: "Bharat Bill Payment System for electricity, gas, water, broadband and utility bill payments.",
        },
        {
            icon: <Wallet className="w-6 h-6 text-white" />,
            iconBg: "bg-indigo-600",
            title: "DMT",
            description: "Instant Domestic Money Transfer service with secure and fast bank-to-bank transactions.",
        },
        {
            icon: <Phone className="w-6 h-6 text-white" />,
            iconBg: "bg-emerald-600",
            title: "Recharge Services",
            description: "Mobile, DTH and data card recharge services with instant processing and cashback offers.",
        },
        {
            icon: <IdCard className="w-6 h-6 text-white" />,
            iconBg: "bg-sky-600",
            title: "Aadhaar Verification",
            description: "Quick Aadhaar verification services for identity authentication and KYC verification.",
        },
        {
            icon: <Landmark className="w-6 h-6 text-white" />,
            iconBg: "bg-amber-600",
            title: "Account Opening",
            description: "Easy digital bank account opening services with paperless KYC and instant onboarding.",
        },
        {
            icon: <Receipt className="w-6 h-6 text-white" />,
            iconBg: "bg-rose-600",
            title: "GST Verification",
            description: "Verify GST numbers instantly for businesses and ensure accurate taxpayer details.",
        },
        {
            icon: <Plane className="w-6 h-6 text-white" />,
            iconBg: "bg-violet-600",
            title: "Travel Booking",
            description: "Book bus, train and flight tickets with fast confirmations and affordable pricing.",
        },
        {
            icon: <CreditCard className="w-6 h-6 text-white" />,
            iconBg: "bg-teal-600",
            title: "AEPS Payout",
            description: "Secure AEPS payout solutions for merchants and retailers with instant settlements.",
        },
        {
            icon: <IdCard className="w-6 h-6 text-white" />,
            iconBg: "bg-orange-600",
            title: "PAN Card Services",
            description: "Apply for new PAN cards, corrections, updates and reprint services quickly online.",
        },
        {
            icon: <IndianRupee className="w-6 h-6 text-white" />,
            iconBg: "bg-cyan-600",
            title: "UPI Payout",
            description: "Fast UPI payout services with secure transactions and real-time payment processing.",
        },
        {
            icon: <PanelsTopLeft className="w-6 h-6 text-white" />,
            iconBg: "bg-indigo-500",
            title: "CMS Services",
            description: "Cash Management Services for retailers and businesses with smooth transaction handling.",
        },
    ];

    const plans = [
        {
            name: "Starter Platform",
            subtitle: "Perfect for small businesses",
            price: 70000,
            displayPrice: "₹70,000",
            popular: false,
            features: [
                "Up to 100 transactions / month",
                "Basic analytics dashboard",
                "Email support",
                "Standard API access",
                "Mobile app access",
            ],
        },
        {
            name: "Professional Suite",
            subtitle: "Best for growing businesses",
            price: 90000,
            displayPrice: "₹90,000",
            popular: true,
            features: [
                "Unlimited transactions",
                "Advanced analytics & reporting",
                "Priority 24/7 support",
                "Full REST API + Webhooks",
                "White-label branding options",
            ],
        },
        {
            name: "Enterprise Network",
            subtitle: "For large organizations",
            price: "Custom",
            displayPrice: "₹1,20,000+",
            popular: false,
            features: [
                "Everything in Professional",
                "Dedicated account manager",
                "Custom SLA agreements",
                "On-premise / hybrid deployment",
                "Training & consulting included",
            ],
        },
    ];

    const faqs = [
        {
            q: "How much does B2B, B2C, and Reseller software development cost?",
            a: "The cost depends on your business model, required features, integrations, user roles, and level of customization. A basic platform costs less, while an enterprise-grade solution with advanced features, APIs, analytics, and automation requires a higher investment. We provide a customized quotation after understanding your business requirements and goals.",
        },
        {
            q: "What is a B2B, B2C, and Reseller platform, and do I need one for my business?",
            a: "A B2B platform connects businesses with other businesses, B2C serves end consumers directly, and a Reseller platform lets you distribute products/services through a multi-level partner network with commissions. If you want to scale distribution, manage agents/retailers, or offer digital financial services, you need one.",
        },
        {
            q: "Can the platform support multiple user roles (Admin, Distributor, Retailer, Customer)?",
            a: "Yes. Our platforms are built with role-based access control (RBAC). You can configure Admin, Distributor, Retailer, Merchant, and Customer roles — each with their own dashboard, permissions, and commission structures.",
        },
        {
            q: "Can each reseller/distributor have their own dashboard?",
            a: "Absolutely. Every reseller and distributor gets a dedicated white-label or branded dashboard to manage downline, view commissions, run services (AEPS, BBPS, DMT, etc.), and track performance in real time.",
        },
        {
            q: "Can I set different commission rates for different products/services or user levels?",
            a: "Yes. Our commission engine supports multi-level, service-wise, slab-based, and user-level commission configurations. You can set different rates for AEPS, BBPS, DMT, recharge, and more — and change them anytime from the admin panel.",
        },
        {
            q: "Can I change commission structures later without rebuilding the platform?",
            a: "Yes. Commission rules are fully configurable from the admin panel. You can update rates, slabs, and hierarchies without any code changes or platform rebuild.",
        },
        {
            q: "Is it built as a ready-made solution or fully custom from scratch?",
            a: "We offer both. You can start with our battle-tested ready-made B2B/B2C/Reseller fintech platform and customize modules, or we can build a fully custom solution from scratch based on your exact workflows.",
        },
        {
            q: "Can I add new modules or services later?",
            a: "Yes. The architecture is modular. You can add new services (e.g. travel, insurance, CMS, new payout rails) later without disrupting existing operations.",
        },
        {
            q: "What all AEPS/fintech services do you offer?",
            a: "We offer AEPS (cash withdrawal, balance inquiry, mini statement), BBPS, DMT, Recharge, Aadhaar & GST verification, Account Opening, PAN services, Travel Booking, AEPS/UPI Payout, CMS, and more — all under one unified platform.",
        },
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
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6"
                            >
                                <Network className="w-4 h-4" />
                                B2B, B2C & Reseller Platforms
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-4 text-white"
                            >
                                Fintech <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                                    Development
                                </span>
                            </motion.h1>

                            {/* Micro Tags */}
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.15 }}
                                className="flex flex-wrap gap-4 mb-6"
                            >
                                {[
                                    { label: "Scalable Platforms", color: "bg-emerald-400" },
                                    { label: "PCI-DSS Secure", color: "bg-cyan-400" },
                                    { label: "24/7 NOC Support", color: "bg-blue-400" },
                                ].map((t) => (
                                    <span key={t.label} className="inline-flex items-center gap-2 text-slate-300 text-xs font-medium">
                                        <span className={`w-1.5 h-1.5 rounded-full ${t.color}`} />
                                        {t.label}
                                    </span>
                                ))}
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-slate-300 text-base sm:text-xl max-w-2xl mb-8 leading-relaxed font-light"
                            >
                                Alprocoin delivers secure, scalable B2B & B2C digital platforms — from enterprise
                                portals and reseller management to AEPS/BBPS/DMT fintech applications — built to accelerate
                                growth and maximize revenue.
                            </motion.p>

                            {/* Metric Badges */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="grid grid-cols-3 gap-3 mb-10"
                            >
                                {heroStats.map((stat, i) => (
                                    <div key={i} className="p-4 rounded-xl bg-[#060D1A]/80 border border-[#1E2E48] backdrop-blur-md text-center">
                                        <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">{stat.value}</div>
                                        <div className="text-[11px] text-slate-400 mt-1">{stat.label}</div>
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
                                <a
                                    href="#business-models"
                                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_25px_rgba(6,182,212,0.35)] flex items-center gap-2"
                                >
                                    Explore Solutions <ArrowRight className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] hover:border-cyan-500/40 text-slate-100 font-semibold rounded-xl transition-all flex items-center gap-2"
                                >
                                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                                    WhatsApp: +91 92571 12126
                                </a>
                            </motion.div>
                        </div>

                        {/* Right Column: AEPS Telemetry Terminal */}
                        <div className="lg:col-span-5 relative hidden lg:block">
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
                                            AEPS Switch: Live Processing
                                        </span>
                                    </div>
                                    <div className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-400">
                                        TPS: 2,341 / sec
                                    </div>
                                </div>

                                {/* Service Processing Cards */}
                                <div className="space-y-3 mb-5">
                                    <div className="p-3.5 bg-[#0A1628] rounded-xl border border-white/5">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="text-[10px] uppercase font-mono text-slate-400">Cash Withdrawal Queue</div>
                                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">PROCESSING</span>
                                        </div>
                                        <div className="text-xl font-bold font-mono text-white">₹ 4,85,230.00</div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-2">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: "72%" }}
                                                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Transaction Feed */}
                                    <div className="bg-[#040814] p-3.5 rounded-xl border border-white/5 font-mono text-xs space-y-2.5">
                                        <div className="flex items-center justify-between text-slate-400 text-[10px] pb-1 border-b border-white/5">
                                            <span>TXN ID</span>
                                            <span>SERVICE</span>
                                            <span>STATUS</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400">AEP8821...</span>
                                            <span className="text-slate-400">Balance Inquiry</span>
                                            <span className="text-emerald-400 font-bold">DONE (12ms)</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400">BBPS4412...</span>
                                            <span className="text-slate-400">Bill Payment</span>
                                            <span className="text-emerald-400 font-bold">SETTLED</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-300">
                                            <span className="text-cyan-400">DMT7721...</span>
                                            <span className="text-slate-400">Money Transfer</span>
                                            <span className="text-cyan-400 font-bold">ROUTING</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Badge */}
                                <div className="p-3.5 bg-[#0A1D36]/80 rounded-xl border border-cyan-500/20 flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-white">Aadhaar eKYC Authentication</div>
                                        <div className="text-[11px] text-slate-400">AES-256 Biometric Encryption Active</div>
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

            {/* ═══════════════ BUSINESS MODELS ═══════════════ */}
            <section id="business-models" className="py-24 bg-[#060D1A]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            <Building2 className="w-3.5 h-3.5" />
                            Business Models
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                            Choose Your{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Business Model
                            </span>
                        </h2>
                        <p className="text-slate-400 text-base sm:text-lg">
                            Flexible, modular solutions designed for every business type and scale.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {businessModels.map((model, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -6 }}
                                transition={{ duration: 0.2 }}
                                className="p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40 transition-all duration-300 flex flex-col group"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${model.iconBg} group-hover:scale-110 transition-transform`}>
                                        {model.icon}
                                    </div>
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                                        {model.badge}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                    {model.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light flex-grow">
                                    {model.description}
                                </p>

                                <div className="pt-5 border-t border-white/5 space-y-2.5">
                                    {model.points.map((pt, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                            <span>{pt}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ KEY FEATURES ═══════════════ */}
            <section className="py-24 bg-[#040814] relative border-y border-[#1E2E48]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            <Star className="w-3.5 h-3.5" />
                            Platform Capabilities
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
                            Powerful Features For{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Every Business
                            </span>
                        </h2>
                        <p className="text-slate-400">
                            Everything you need to scale your operations with institutional reliability.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((feature, i) => (
                            <div
                                key={i}
                                className="p-6 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/30 transition-all duration-300 group"
                            >
                                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="font-bold text-white text-sm mb-2">{feature.title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed font-light">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FINTECH SERVICES GRID ═══════════════ */}
            <section className="py-24 bg-[#060D1A]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            <Zap className="w-3.5 h-3.5" />
                            Service Rails
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
                            Unified FinTech Services For{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Every Network
                            </span>
                        </h2>
                        <p className="text-slate-400 text-base">
                            Fast, secure and reliable digital solutions for retailers, distributors and enterprises.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {fintechServices.map((svc, i) => (
                            <div
                                key={i}
                                className="p-6 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/30 transition-all duration-300 group"
                            >
                                <div className={`w-12 h-12 rounded-xl ${svc.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                                    {svc.icon}
                                </div>
                                <h3 className="font-bold text-white text-sm mb-2">{svc.title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed font-light">{svc.description}</p>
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
                            <IndianRupee className="w-3.5 h-3.5" />
                            Pricing Plans
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
                            Choose The Perfect{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Plan
                            </span>
                        </h2>
                        <p className="text-slate-400">
                            Transparent, scalable pricing options for businesses of all sizes.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${plan.popular
                                    ? 'bg-[#0A1D36] border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.15)] lg:scale-105 z-10'
                                    : 'bg-[#060D1A] border-[#1E2E48] hover:border-white/20'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-full uppercase tracking-widest">
                                        Most Popular
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                                    <p className="text-slate-400 text-xs mb-6">{plan.subtitle}</p>

                                    <div className="mb-6">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-extrabold text-white">{plan.displayPrice}</span>
                                            {typeof plan.price === 'number' && (
                                                <span className="text-slate-400 text-xs">/ one-time</span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-400 mt-2">+18% GST Applicable</p>
                                    </div>

                                    <div className="space-y-3.5 mb-8">
                                        {plan.features.map((feature, fIndex) => (
                                            <div key={fIndex} className="flex items-start gap-3 text-xs">
                                                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                                <span className="text-slate-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Cart / Contact Button */}
                                <div>
                                    {typeof plan.price === 'number' ? (
                                        <button
                                            onClick={() => {
                                                if (typeof plan.price !== 'number') return;

                                                addItem({
                                                    id: `fintech-dev-${plan.name.toLowerCase().replace(/\s+/g, '-')}`,
                                                    name: `Fintech Dev: ${plan.name}`,
                                                    price: plan.price,
                                                    category: 'Fintech Development',
                                                    description: `Custom fintech platform plan: ${plan.name}`
                                                });
                                            }}
                                            className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${plan.popular
                                                ? 'bg-cyan-500 text-[#040814] hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                                                : 'bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] text-white hover:border-cyan-500/40'
                                                }`}
                                        >
                                            Add to Cart
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] text-white hover:border-cyan-500/40"
                                        >
                                            Contact Sales <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    )}
                                    <p className="text-[10px] text-slate-400 text-center mt-3 uppercase tracking-tighter">
                                        {typeof plan.price === 'number'
                                            ? '+18% Statutory GST at Checkout'
                                            : 'Custom Enterprise Scoping'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 bg-[#060D1A]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
                            Technical Advisory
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
            <section className="py-24 bg-[#040814]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-cyan-950/40 via-[#060D1A] to-blue-950/40 border border-cyan-500/30 rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-600/10 blur-[80px] pointer-events-none" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div className="text-left max-w-xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase mb-4">
                                    <Network className="w-3.5 h-3.5" />
                                    Platform Launch Ready
                                </div>
                                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                                    Ready to Launch Your Platform?
                                </h3>
                                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                                    Build your B2B, B2C, or Reseller fintech platform with Alprocoin —
                                    secure, scalable, and built for growth.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_25px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 text-sm"
                                >
                                    Get Started <ArrowRight className="w-4 h-4" />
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

export default FintechDevelopment;