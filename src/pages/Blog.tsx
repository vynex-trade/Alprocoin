import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    Trophy,
    Star,
    Users,
    PartyPopper,
    Heart,
    Calendar,
    Eye,
    Rocket,
    ArrowRight,
    ExternalLink,
    Sparkles,
    ShieldCheck,
    CheckCircle2,
    X,
    Clock,
    TrendingUp,
    Cpu,
    Layers
} from 'lucide-react';

interface InsightItem {
    id: number;
    title: string;
    category: string;
    tag: string;
    date: string;
    readTime: string;
    description: string;
    fullContent?: string;
    gradient: string;
    icon: React.ElementType;
}

const heroStats = [
    { value: "150+", label: "Enterprise Deployments", icon: Rocket, accent: "from-cyan-400 to-blue-500", color: "text-cyan-400" },
    { value: "200+", label: "Engineering Specialists", icon: Users, accent: "from-blue-400 to-indigo-500", color: "text-blue-400" },
    { value: "99.98%", label: "System Reliability SLA", icon: ShieldCheck, accent: "from-emerald-400 to-teal-500", color: "text-emerald-400" },
    { value: "15+", label: "Industry Recognitions", icon: Trophy, accent: "from-amber-400 to-orange-500", color: "text-amber-400" },
];

const filters = [
    "All",
    "Fintech",
    "AI & Automation",
    "Web Development",
    "App Development",
    "Software Development",
    "B2B & Enterprise",
];

const insights: InsightItem[] = [
    {
        id: 1,
        title: "Global Fintech Fest & Next-Gen Banking Architecture in India",
        category: "Fintech",
        tag: "Event & Keynote",
        date: "Oct 2024",
        readTime: "4 min read",
        gradient: "from-cyan-950 via-[#0A1D36] to-[#060D1A]",
        icon: TrendingUp,
        description: "Analyzing real-time cross-border settlements, deterministic AI fraud rings, and account aggregator frameworks deployed for Tier-1 banks.",
        fullContent: `At Global Fintech Fest, Alprocoin unveiled its multi-agent telemetry framework for high-throughput core banking microservices. 

Key takeaways covered:
• Sub-millisecond ledger validation across 20,000+ peak TPS loads.
• Zero-knowledge compliance auditing pipeline adhering to RBI and ISO-20022 protocols.
• Automated dispute settlement agents reducing manual intervention by 78%.`
    },
    {
        id: 2,
        title: "KYC Automation Stack: eKYC, Aadhaar, PAN, and Risk Scoring",
        category: "Fintech",
        tag: "Technical Guide",
        date: "Sep 2024",
        readTime: "5 min read",
        gradient: "from-blue-950 via-[#0A1628] to-[#060D1A]",
        icon: ShieldCheck,
        description: "A complete engineering blueprint for compliant user onboarding, biometric liveness verification, and instant AML screening at scale.",
        fullContent: `Modern digital onboarding requires frictionless customer journey without sacrificing fraud posture. 

Haryvion's automated verification engine orchestrates:
• Biometric passive liveness scoring with anti-spoofing neural nets.
• Instant Aadhaar/PAN OCR with automated checksum and blacklist lookups.
• Dynamic risk-tiering routing customers to expedited or manual approval queues.`
    },
    {
        id: 3,
        title: "Autonomous Agentic Workflows for Enterprise Document Processing",
        category: "AI & Automation",
        tag: "Whitepaper",
        date: "Aug 2024",
        readTime: "6 min read",
        gradient: "from-indigo-950 via-[#0E1D33] to-[#060D1A]",
        icon: Cpu,
        description: "How Haryvion's fine-tuned RAG pipelines extract structured intelligence from unstructured enterprise PDFs, invoices, and customs bills.",
        fullContent: `Enterprise documents present tabular, handwritten, and variable formatting challenges. 

Our hybrid vision-language pipelines combine deterministic OCR anchors with contextual LLM reasoning to achieve 99.4% field-level extraction accuracy.`
    },
    {
        id: 4,
        title: "Why Startups & Enterprises Partner with Alprocoin",
        category: "Software Development",
        tag: "Company Insight",
        date: "Jul 2024",
        readTime: "3 min read",
        gradient: "from-sky-950 via-[#0A1D36] to-[#060D1A]",
        icon: Rocket,
        description: "Rapid development velocity, production-ready DevOps foundations, and senior full-stack talent driving global customer success.",
        fullContent: `From early-stage MVPs to distributed enterprise backends, Haryvion provides structured sprint lifecycles with transparent Git telemetry and bi-weekly release cadences.`
    },
    {
        id: 5,
        title: "Enterprise Android & iOS App Engineering Architecture in 2026",
        category: "App Development",
        tag: "Architecture",
        date: "Jun 2024",
        readTime: "4 min read",
        gradient: "from-slate-900 via-[#0A1628] to-[#060D1A]",
        icon: Layers,
        description: "Comparing native Kotlin/Swift versus cross-platform Flutter engines for mission-critical offline-first mobile applications.",
        fullContent: `Choosing the right mobile architecture dictates long-term maintenance overhead. 

We break down state management, SQLite edge syncing, background push pipelines, and biometrics integration for enterprise workforces.`
    },
    {
        id: 6,
        title: "Multi-Tier B2B, B2C, & Reseller Distribution Engine Design",
        category: "B2B & Enterprise",
        tag: "Platform Design",
        date: "May 2024",
        readTime: "5 min read",
        gradient: "from-teal-950 via-[#071E2D] to-[#060D1A]",
        icon: TrendingUp,
        description: "A battle-tested database and commission attribution architecture for multi-tenant fintech, utility, and SaaS reseller ecosystems.",
        fullContent: `Multi-tenant distribution requires hierarchical role-based access control (RBAC), real-time wallet debiting, and instant multi-level commission payouts.`
    },
    {
        id: 7,
        title: "Building Resilient High-Concurrency Web Platforms",
        category: "Web Development",
        tag: "System Design",
        date: "Apr 2024",
        readTime: "4 min read",
        gradient: "from-blue-950 via-[#0B1E38] to-[#060D1A]",
        icon: Cpu,
        description: "Edge caching, Next.js server components, distributed Redis clusters, and zero-downtime Kubernetes deployments.",
        fullContent: `How our web engineering teams achieve sub-800ms Time-to-Interactive (TTI) metrics across heavy data visualization dashboards and e-commerce catalogs.`
    },
];

const timeline = [
    {
        date: "Q4 2024",
        title: "Global Enterprise AI Ecosystem Launch",
        description: "Expanded RAG and autonomous agent suites across 15+ fintech and logistics enterprise accounts.",
        badge: "Milestone",
    },
    {
        date: "Q3 2024",
        title: "North India Emerging Tech Leadership Award",
        description: "Honored for excellence in custom software engineering and enterprise digital transformation.",
        badge: "Award",
    },
    {
        date: "Q2 2024",
        title: "New Delhi Compute Lab Expansion",
        description: "Commissioned dedicated high-throughput AI model benchmarking racks and security sandboxes.",
        badge: "Infrastructure",
    },
    {
        date: "Q1 2024",
        title: "150+ Production Deployments Landmark",
        description: "Celebrated zero-escalation multi-regional cloud rollouts with our engineering leads.",
        badge: "Scale",
    },
];

const Achievements: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);

    const filteredInsights = activeFilter === "All"
        ? insights
        : insights.filter(item => item.category === activeFilter);

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
            {/* 1. Navbar */}
            <Navbar />

            <main className="flex-grow pt-28 pb-20">
                {/* Background Ambient Orbs */}
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                    <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] rounded-full" />
                    <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-blue-600/5 blur-[160px] rounded-full" />
                </div>

                {/* 2. Hero Section */}
                <section className="relative z-10 container mx-auto px-6 mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
                            >
                                <Trophy className="w-3.5 h-3.5 text-cyan-400" />
                                <span>Impact & Track Record</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6"
                            >
                                Engineering Milestones that{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                                    Move You Forward
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
                            >
                                Every deployment reflects our uncompromising commitment to high-concurrency architecture, bulletproof fintech security, and real business ROI.
                            </motion.p>

                            {/* Action Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap gap-4"
                            >
                                <Link
                                    to="/careers"
                                    className="px-7 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center space-x-2"
                                >
                                    <Users className="w-4 h-4" />
                                    <span>Join Our Team</span>
                                </Link>
                                <Link
                                    to="/portfolio"
                                    className="px-7 py-3.5 bg-[#060D1A] hover:bg-[#0A1628] text-white border border-[#1E2E48] hover:border-cyan-500/50 font-semibold rounded-xl transition-all flex items-center space-x-2"
                                >
                                    <Eye className="w-4 h-4 text-cyan-400" />
                                    <span>View Our Work</span>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Right: 2x2 Dark Metric Dashboard */}
                        <div className="lg:col-span-5">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="grid grid-cols-2 gap-4"
                            >
                                {heroStats.map((stat, idx) => {
                                    const Icon = stat.icon;
                                    return (
                                        <div
                                            key={idx}
                                            className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-5 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 group"
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Icon className={`w-5 h-5 ${stat.color}`} />
                                            </div>
                                            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                                                {stat.value}
                                            </div>
                                            <div className="text-slate-400 text-xs font-medium leading-snug">
                                                {stat.label}
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 3. Sticky Filter Tabs */}
                <section className="sticky top-20 z-30 bg-[#040814]/90 backdrop-blur-xl border-y border-[#1E2E48] py-4 px-6 mb-12">
                    <div className="container mx-auto">
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            {filters.map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${activeFilter === f
                                        ? 'bg-cyan-500 text-[#040814] font-bold shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                                        : 'bg-[#060D1A] text-slate-400 border border-[#1E2E48] hover:border-cyan-500/40 hover:text-white'
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. Insights & Case Studies Grid */}
                <section className="relative z-10 container mx-auto px-6 mb-28">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence mode="popLayout">
                            {filteredInsights.map((item) => {
                                const CardIcon = item.icon;
                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                        onClick={() => setSelectedInsight(item)}
                                        className="flex flex-col bg-[#060D1A] border border-[#1E2E48] rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 group cursor-pointer"
                                    >
                                        {/* Visual Card Banner */}
                                        <div className={`relative h-44 bg-gradient-to-br ${item.gradient} p-6 flex flex-col justify-between overflow-hidden border-b border-[#1E2E48]`}>
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl pointer-events-none" />

                                            <div className="relative z-10 flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                                                        <CardIcon className="w-4 h-4 text-cyan-400" />
                                                    </div>
                                                    <span className="text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                                                        Haryvion
                                                    </span>
                                                </div>
                                                <span className="text-slate-400 text-xs font-mono">{item.date}</span>
                                            </div>

                                            <div className="relative z-10">
                                                <span className="inline-block px-2.5 py-1 bg-[#040814]/80 backdrop-blur-md border border-[#1E2E48] text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-wider rounded-md">
                                                    {item.tag}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Body */}
                                        <div className="p-6 flex flex-col flex-grow">
                                            <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono mb-2">
                                                <span className="text-cyan-400 font-semibold">{item.category}</span>
                                                <span>•</span>
                                                <span>{item.readTime}</span>
                                            </div>

                                            <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors leading-snug">
                                                {item.title}
                                            </h3>

                                            <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
                                                {item.description}
                                            </p>

                                            <div className="mt-auto pt-4 border-t border-[#1E2E48] flex items-center justify-between text-xs">
                                                <span className="text-cyan-400 font-semibold flex items-center group-hover:underline">
                                                    Read Case Brief <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                                                </span>
                                                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400" />
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {filteredInsights.length === 0 && (
                        <div className="text-center py-20 bg-[#060D1A]/50 border border-[#1E2E48] rounded-2xl">
                            <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <h4 className="text-lg font-bold text-white mb-1">No insights found in this domain</h4>
                            <p className="text-slate-400 text-sm">Please select another category tab above.</p>
                        </div>
                    )}
                </section>

                {/* 5. Celebration & Milestone Timeline */}
                <section className="relative z-10 container mx-auto px-6 mb-28">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>Chronology of Success</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                                Corporate & Tech Milestones
                            </h2>
                        </div>

                        <div className="relative">
                            {/* Cyan Vertical Line */}
                            <div className="absolute left-4 sm:left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent" />

                            <div className="space-y-8">
                                {timeline.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="relative flex items-start space-x-6 sm:space-x-8 pl-1 sm:pl-2"
                                    >
                                        {/* Glowing Bullet */}
                                        <div className="relative z-10 shrink-0 mt-1">
                                            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#040814] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                                                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-cyan-400" />
                                            </div>
                                        </div>

                                        {/* Card Content */}
                                        <div className="flex-1 bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 sm:p-7 hover:border-cyan-500/50 transition-all">
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                <span className="text-cyan-400 text-xs font-mono font-bold tracking-wider">
                                                    {item.date}
                                                </span>
                                                <span className="px-2.5 py-0.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono uppercase tracking-widest rounded-md">
                                                    {item.badge}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. High-Impact CTA */}
                <section className="relative z-10 container mx-auto px-6">
                    <div className="bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[130px] pointer-events-none" />

                        <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Trophy className="w-8 h-8 text-cyan-400" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                            Be Part of Our Next Milestone
                        </h2>

                        <p className="text-slate-400 mb-8 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
                            Whether you want to engineer high-throughput systems with our team or partner with us to accelerate your digital transformation — let's build together.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                to="/careers"
                                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center space-x-2"
                            >
                                <Users className="w-4 h-4" />
                                <span>Explore Careers</span>
                            </Link>
                            <Link
                                to="/contact"
                                className="px-8 py-4 bg-[#060D1A] hover:bg-[#0A1628] text-white border border-[#1E2E48] hover:border-cyan-500/50 font-semibold rounded-xl transition-all flex items-center space-x-2"
                            >
                                <Rocket className="w-4 h-4 text-cyan-400" />
                                <span>Start a Project</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* 7. Full Article / Insight Reader Modal */}
            <AnimatePresence>
                {selectedInsight && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedInsight(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#040814]/90 backdrop-blur-xl overflow-y-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-2xl w-full bg-[#060D1A] rounded-3xl overflow-hidden border border-[#1E2E48] shadow-2xl p-8 sm:p-10 my-8"
                        >
                            <button
                                onClick={() => setSelectedInsight(null)}
                                className="absolute top-5 right-5 p-2 bg-[#040814]/80 hover:bg-[#0A1628] rounded-full text-slate-400 hover:text-white border border-[#1E2E48] transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="flex items-center space-x-3 text-xs font-mono text-cyan-400 mb-3">
                                <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-md font-bold uppercase">
                                    {selectedInsight.category}
                                </span>
                                <span>•</span>
                                <span>{selectedInsight.date}</span>
                                <span>•</span>
                                <span>{selectedInsight.readTime}</span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-tight">
                                {selectedInsight.title}
                            </h2>

                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                                {selectedInsight.description}
                            </p>

                            {selectedInsight.fullContent && (
                                <div className="pt-6 border-t border-[#1E2E48] text-slate-400 text-sm leading-relaxed whitespace-pre-line space-y-4">
                                    {selectedInsight.fullContent}
                                </div>
                            )}

                            <div className="mt-8 pt-6 border-t border-[#1E2E48] flex justify-end">
                                <button
                                    onClick={() => setSelectedInsight(null)}
                                    className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all"
                                >
                                    Close Brief
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 8. Footer */}
            <Footer />
        </div>
    );
};

export default Achievements;