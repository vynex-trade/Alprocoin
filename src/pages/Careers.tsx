import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Users,
    Code2,
    Palette,
    Megaphone,
    Rocket,
    HeartHandshake,
    TrendingUp,
    Scale,
    IndianRupee,
    Heart,
    MapPin,
    Clock,
    Briefcase,
    Search,
    Mail,
    Phone,
    Upload,
    CheckCircle2,
    Send,
    HelpCircle,
    Sparkles,
    Building2,
    Headphones,
    Cpu,
    ShieldCheck,
    Zap,
    ArrowUpRight,
    Terminal,
} from "lucide-react";

const Careers = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        position: "",
        linkedin: "",
        coverLetter: "",
        source: "",
        notRobot: false,
    });
    const [fileName, setFileName] = useState("");
    const [submitted, setSubmitted] = useState(false);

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
            setTimeout(() => observer.observe(el), index * 50);
        });

        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    const heroStats = [
        { value: "50+", label: "Core Engineers" },
        { value: "250+", label: "Products Shipped" },
        { value: "4.9 / 5", label: "Team Glassdoor" },
        { value: "100%", label: "Remote / Hybrid" },
    ];

    const benefits = [
        {
            icon: Code2,
            title: "Cutting-Edge Tech Stack",
            description:
                "Work with generative AI agents, LLM vector pipelines, modern TypeScript, Next.js, Flutter, and high-concurrency microservices.",
        },
        {
            icon: HeartHandshake,
            title: "Collaborative Engineering",
            description:
                "Join a high-trust team of experienced architects. Peer code reviews, tech talks, and open knowledge sharing are in our DNA.",
        },
        {
            icon: TrendingUp,
            title: "Accelerated Career Trajectory",
            description:
                "Bi-annual promotion reviews, sponsored technical certifications (AWS/GCP), and fast-track leadership opportunities.",
        },
        {
            icon: Scale,
            title: "Work-Life Integration",
            description:
                "Flexible working hours, async-first communication, remote work stipends, and generous paid time off.",
        },
        {
            icon: IndianRupee,
            title: "High-Tier Compensation",
            description:
                "Top-percentile salary benchmarks, performance-linked milestone bonuses, and equity grants for key contributors.",
        },
        {
            icon: Heart,
            title: "Comprehensive Wellness",
            description:
                "Full family medical insurance coverage, mental health support allowances, and annual health checkups.",
        },
    ];

    const openPositions = [
        {
            title: "Senior Full Stack / AI Engineer",
            team: "AI & Platform Engineering",
            tags: [
                { label: "Remote", icon: MapPin },
                { label: "Full-time", icon: Clock },
                { label: "Engineering", icon: Code2 },
            ],
            description:
                "Architect scalable RAG systems, microservices, and high-throughput APIs using Node.js, Python, PostgreSQL, and modern LLM frameworks.",
            salary: "₹12,00,000 – ₹22,00,000 / yr",
            icon: Cpu,
        },
        {
            title: "React / Next.js Developer",
            team: "Frontend & Web Architecture",
            tags: [
                { label: "Hybrid / Remote", icon: MapPin },
                { label: "Full-time", icon: Clock },
                { label: "Engineering", icon: Code2 },
            ],
            description:
                "Build ultra-responsive web applications, enterprise dashboards, and Progressive Web Apps with modern TypeScript and Tailwind CSS.",
            salary: "₹6,00,000 – ₹12,00,000 / yr",
            icon: Code2,
        },
        {
            title: "UI/UX & Product Designer",
            team: "Product & Human Interface",
            tags: [
                { label: "Hybrid", icon: MapPin },
                { label: "Full-time", icon: Clock },
                { label: "Design", icon: Palette },
            ],
            description:
                "Craft dark-aesthetic design systems, component libraries in Figma, user journey wireframes, and interactive product prototypes.",
            salary: "₹5,50,000 – ₹10,00,000 / yr",
            icon: Palette,
        },
        {
            title: "Fintech Business Development Executive",
            team: "Growth & Partnerships",
            tags: [
                { label: "On-site / Delhi", icon: MapPin },
                { label: "Full-time", icon: Clock },
                { label: "Sales & Growth", icon: Briefcase },
            ],
            description:
                "Drive B2B partnerships with fintech providers, digital banking clients, and enterprise SaaS prospects across India and global markets.",
            salary: "₹3,50,000 – ₹7,00,000 + Incentives",
            icon: Headphones,
        },
    ];

    const hiringSteps = [
        {
            step: "01",
            title: "Application Review",
            description:
                "Submit your resume and portfolio. Our engineering leads review each application within 3 business days.",
        },
        {
            step: "02",
            title: "Introductory Discovery Call",
            description:
                "A 25-minute casual conversation to align on career goals, expectations, role scope, and our work culture.",
        },
        {
            step: "03",
            title: "Practical Technical Assessment",
            description:
                "A realistic, role-specific coding challenge or design sprint tailored to everyday problems we solve.",
        },
        {
            step: "04",
            title: "Architecture & Culture Discussion",
            description:
                "Meet potential teammates and lead architects to discuss approach, problem-solving mindset, and teamwork.",
        },
        {
            step: "05",
            title: "Offer & Fast-Track Onboarding",
            description:
                "Receive a competitive compensation package and step into our structured 30-day onboarding blueprint.",
        },
    ];

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            setFormData((prev) => ({
                ...prev,
                [name]: (e.target as HTMLInputElement).checked,
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setFileName(file.name);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.notRobot) {
            alert("Please confirm you are not a robot.");
            return;
        }
        setSubmitted(true);
    };

    return (
        <div
            className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden"
            ref={sectionRef}
        >
            <Navbar />

            <main>
                {/* ======================================================
            HERO SECTION
        ====================================================== */}
                <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
                    {/* Ambient Radial Glows */}
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

                    {/* Background Grid Pattern */}
                    <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                    {/* Decorative Rings */}
                    <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-12 items-center">

                            {/* Left Content */}
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md mb-6">
                                    <Sparkles size={13} className="text-cyan-400" />
                                    Careers at Alprocoin
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] mb-6">
                                    Build Groundbreaking Systems.{" "}
                                    <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                                        Grow With Us.
                                    </span>
                                </h1>

                                <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal">
                                    Join an agile team of engineers, architects, and product designers solving complex challenges across AI, Fintech platforms, and Cloud applications.
                                </p>

                                {/* Role tags */}
                                <div className="flex flex-wrap gap-2.5 mb-8">
                                    {[
                                        { label: "AI & Full Stack", icon: Code2 },
                                        { label: "Product & UI/UX", icon: Palette },
                                        { label: "Growth & Fintech", icon: Megaphone },
                                    ].map((t) => (
                                        <span
                                            key={t.label}
                                            className="inline-flex items-center gap-1.5 bg-[#060D1A] border border-[#1E2E48] text-slate-300 text-xs font-semibold px-3.5 py-1.5 rounded-full"
                                        >
                                            <t.icon size={13} className="text-cyan-400" />
                                            {t.label}
                                        </span>
                                    ))}
                                </div>

                                {/* CTAs */}
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href="#positions"
                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-sky-500 hover:brightness-110 text-slate-950 font-bold px-7 py-3.5 rounded-xl text-sm transition-all shadow-[0_0_25px_rgba(56,189,248,0.35)] hover:-translate-y-0.5"
                                    >
                                        <Search size={16} />
                                        View Open Positions
                                    </a>
                                    <a
                                        href="#culture"
                                        className="inline-flex items-center gap-2 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-all hover:border-cyan-400/40 hover:text-cyan-300"
                                    >
                                        <Sparkles size={16} />
                                        Our Engineering Culture
                                    </a>
                                </div>
                            </div>

                            {/* Right: Live Engineering Pod Glass Card */}
                            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-indigo-500/20 blur-2xl pointer-events-none" />

                                <div className="relative rounded-[2rem] border border-[#1E2E48] bg-[#060D1A]/90 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                                    {/* Top Bar */}
                                    <div className="flex items-center justify-between border-b border-[#1E2E48]/80 pb-4 mb-6">
                                        <div className="flex items-center gap-2">
                                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                        </div>
                                        <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
                                            HARYVION // TEAM PODS
                                        </span>
                                    </div>

                                    {/* Pod Features List */}
                                    <div className="space-y-3.5 mb-6">
                                        <div className="p-3.5 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-300 border border-cyan-400/25">
                                                    <Terminal size={18} />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-white">Sprint Cycles</div>
                                                    <div className="text-[10px] text-slate-400">Bi-weekly CI/CD Automated Releases</div>
                                                </div>
                                            </div>
                                            <span className="text-[11px] font-mono font-bold text-cyan-300 bg-cyan-400/10 px-2.5 py-1 rounded-full border border-cyan-400/30">
                                                Agile
                                            </span>
                                        </div>

                                        <div className="p-3.5 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/25">
                                                    <Zap size={18} />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-white">AI Scaffolding Tools</div>
                                                    <div className="text-[10px] text-slate-400">Copilot &amp; LLM-assisted workflows</div>
                                                </div>
                                            </div>
                                            <span className="text-[11px] font-mono font-bold text-violet-300 bg-violet-400/10 px-2.5 py-1 rounded-full border border-violet-400/30">
                                                2.5x Speed
                                            </span>
                                        </div>

                                        <div className="p-3.5 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                                                    <ShieldCheck size={18} />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-white">Code Review Standard</div>
                                                    <div className="text-[10px] text-slate-400">Zero-compromise security linting</div>
                                                </div>
                                            </div>
                                            <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/30">
                                                100% Tested
                                            </span>
                                        </div>
                                    </div>

                                    {/* Growth Metric Badge */}
                                    <div className="rounded-xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-sky-500/10 to-blue-500/10 p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                                                    Engineering Pods
                                                </div>
                                                <div className="text-sm font-bold text-white mt-0.5">
                                                    High Ownership &amp; Zero Bureaucracy
                                                </div>
                                            </div>
                                            <Rocket size={20} className="text-cyan-300" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ======================================================
            STATS STRIP
        ====================================================== */}
                <section className="border-y border-[#1E2E48]/80 bg-[#060D1A]/90 py-8 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:divide-x lg:divide-[#1E2E48]/80">
                            {heroStats.map((s, idx) => (
                                <div key={s.label} className={`text-center ${idx !== 0 ? "lg:pl-6" : ""}`}>
                                    <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">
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
            WHY JOIN US / CULTURE
        ====================================================== */}
                <section id="culture" className="py-24 sm:py-32 bg-[#040814] relative">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Sparkles size={13} />
                                Work Culture &amp; Benefits
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                                More Than Just A Workplace.
                            </h2>
                            <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
                                We believe exceptional software is built by empowered engineers who are given the autonomy, tools, and support to excel.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {benefits.map((b, i) => {
                                const Icon = b.icon;
                                return (
                                    <div
                                        key={i}
                                        className="group rounded-2xl border border-[#1E2E48] bg-[#060D1A]/90 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:bg-[#0A1628] hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center mb-6 text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                                                <Icon size={24} />
                                            </div>
                                            <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                                {b.title}
                                            </h3>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {b.description}
                                            </p>
                                        </div>

                                        <div className="mt-6 pt-4 border-t border-[#1E2E48]/60 flex items-center gap-2 text-xs font-semibold text-slate-400">
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                            Core Benefit
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </section>

                {/* ======================================================
            OPEN POSITIONS
        ====================================================== */}
                <section id="positions" className="py-24 sm:py-32 bg-[#060D1A] border-y border-[#1E2E48]/80">
                    <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Briefcase size={13} />
                                Current Opportunities
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                                Find Your Next Role
                            </h2>
                            <p className="text-slate-300 mt-4 text-base leading-relaxed">
                                Explore active openings across engineering, product design, and business development.
                            </p>
                        </div>

                        <div className="space-y-5 mb-12">
                            {openPositions.map((job, i) => {
                                const Icon = job.icon;
                                return (
                                    <div
                                        key={i}
                                        className="group rounded-2xl border border-[#1E2E48] bg-[#060D1A]/90 p-6 sm:p-8 transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#0A1628] hover:shadow-2xl"
                                    >
                                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                                                        <Icon size={20} />
                                                    </div>
                                                    <div>
                                                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                                                            {job.team}
                                                        </span>
                                                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                                                            {job.title}
                                                        </h3>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-2 my-4">
                                                    {job.tags.map((tag) => (
                                                        <span
                                                            key={tag.label}
                                                            className="inline-flex items-center gap-1.5 bg-[#0A1628] border border-[#1E2E48] text-slate-300 text-xs font-medium px-3 py-1 rounded-lg"
                                                        >
                                                            <tag.icon size={12} className="text-cyan-400" />
                                                            {tag.label}
                                                        </span>
                                                    ))}
                                                </div>

                                                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                                                    {job.description}
                                                </p>

                                                <div className="text-xs font-bold text-cyan-300 font-mono">
                                                    Salary: {job.salary}
                                                </div>
                                            </div>

                                            <div className="flex lg:flex-col items-center justify-end gap-3 shrink-0">
                                                <a
                                                    href="#apply"
                                                    onClick={() => setFormData((prev) => ({ ...prev, position: job.title }))}
                                                    className="inline-flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:scale-105"
                                                >
                                                    Apply For Role
                                                    <ArrowRight size={15} />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* General Inquiries */}
                        <div className="text-center p-8 rounded-2xl border border-[#1E2E48] bg-[#060D1A]/60">
                            <p className="text-slate-300 text-sm mb-4">
                                Don't see an exact fit for your skills right now?
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <a
                                    href="mailto:Alprocoin@gmail.com"
                                    className="inline-flex items-center justify-center gap-2 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white hover:text-cyan-300 hover:border-cyan-400/40 font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all"
                                >
                                    <Mail size={15} />
                                    Send General CV / Speculative Application
                                </a>
                            </div>
                        </div>

                    </div>
                </section>

                {/* ======================================================
            HIRING PROCESS
        ====================================================== */}
                <section id="hiring-process" className="py-24 sm:py-32 bg-[#040814]">
                    <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Users size={13} />
                                Interview Roadmap
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white">
                                Our Transparent 5-Step Process
                            </h2>
                            <p className="text-slate-300 mt-3 text-base leading-relaxed">
                                No endless interview rounds. A swift, respectful process designed to evaluate mutual fit.
                            </p>
                        </div>

                        <div className="relative">
                            {/* Connecting vertical line */}
                            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#1E2E48] hidden sm:block" />

                            <div className="space-y-6">
                                {hiringSteps.map((step) => (
                                    <div
                                        key={step.step}
                                        className="relative flex flex-col sm:flex-row gap-5"
                                    >
                                        {/* Node Number */}
                                        <div className="relative z-10 flex-shrink-0">
                                            <div className="w-12 h-12 rounded-xl bg-[#0A1628] border border-cyan-400/40 text-cyan-300 font-mono font-bold text-base flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                                                {step.step}
                                            </div>
                                        </div>

                                        <div className="flex-1 bg-[#060D1A] rounded-2xl p-6 sm:p-7 border border-[#1E2E48] hover:border-cyan-400/40 transition-colors">
                                            <h3 className="font-bold text-white text-base sm:text-lg mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-slate-300 text-sm leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </section>

                {/* ======================================================
            APPLICATION FORM (DARK TECH STYLING)
        ====================================================== */}
                <section id="apply" className="py-24 sm:py-32 bg-[#060D1A] border-t border-[#1E2E48]/80">
                    <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">

                        <div className="text-center mb-12">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                                <Send size={13} />
                                Submit Application
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-white">
                                Start Your Journey Today
                            </h2>
                            <p className="text-slate-300 mt-2 text-sm sm:text-base">
                                Fill in your candidate details below and our hiring leads will reach out directly.
                            </p>
                        </div>

                        {submitted ? (
                            <div className="bg-[#060D1A] border border-cyan-400/40 rounded-2xl p-10 text-center shadow-[0_0_50px_rgba(56,189,248,0.2)]">
                                <div className="w-16 h-16 bg-cyan-400/20 border border-cyan-400/40 rounded-2xl flex items-center justify-center mx-auto mb-5 text-cyan-300">
                                    <CheckCircle2 size={36} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Application Received!</h3>
                                <p className="text-slate-300 text-sm mb-6 max-w-md mx-auto leading-relaxed">
                                    Thank you for applying to Alprocoin. Our talent acquisition team will review your credentials and get in touch within 3–5 business days.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="inline-flex items-center gap-2 text-cyan-300 text-sm font-bold hover:underline"
                                >
                                    Submit another application <ArrowRight size={14} />
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                    className="bg-[#060D1A] rounded-2xl shadow-2xl border border-[#1E2E48] p-6 sm:p-10 space-y-5"
                                >
                                    {/* Name Row */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                                First Name <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                required
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                placeholder="Jane"
                                                className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                                Last Name <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                required
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                placeholder="Doe"
                                                className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Email + Phone */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                                Email Address <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="jane.doe@example.com"
                                                className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                                Phone Number <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+91 98765 43210"
                                                className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Position */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Role Applied For <span className="text-cyan-400">*</span>
                                        </label>
                                        <select
                                            name="position"
                                            required
                                            value={formData.position}
                                            onChange={handleChange}
                                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all cursor-pointer"
                                        >
                                            <option value="" className="bg-[#060D1A] text-slate-400">
                                                Select target position
                                            </option>
                                            {openPositions.map((j) => (
                                            <option key={j.title} value={j.title} className="bg-[#060D1A] text-white">
                                                {j.title} ({j.team})
                                            </option>
                                        ))}
                                            <option value="General Application" className="bg-[#060D1A] text-white">
                                                Other / General Application
                                            </option>
                                        </select>
                                    </div>

                                    {/* LinkedIn Profile */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            LinkedIn / GitHub / Portfolio URL
                                        </label>
                                        <input
                                            type="url"
                                            name="linkedin"
                                            value={formData.linkedin}
                                            onChange={handleChange}
                                            placeholder="https://linkedin.com/in/username or https://github.com/..."
                                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                                        />
                                    </div>

                                    {/* Resume Upload */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Resume / CV (PDF, DOCX) <span className="text-cyan-400">*</span>
                                        </label>
                                        <label className="flex items-center gap-3 w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm cursor-pointer hover:border-cyan-400/40 transition-colors">
                                            <span className="inline-flex items-center gap-2 bg-[#060D1A] border border-[#1E2E48] text-cyan-300 font-semibold px-3 py-1.5 rounded-lg text-xs">
                                                <Upload size={13} />
                                                Choose File
                                            </span>
                                            <span className="text-slate-400 text-xs">
                                                {fileName || "No file chosen (Max 5MB)"}
                                            </span>
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                required
                                                onChange={handleFile}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>

                                    {/* Cover Letter */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Short Introduction or Key Highlights
                                        </label>
                                        <textarea
                                            name="coverLetter"
                                            rows={4}
                                            value={formData.coverLetter}
                                            onChange={handleChange}
                                            placeholder="Briefly describe your experience, notable projects, and what excites you about joining Alprocoin..."
                                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all resize-none"
                                        />
                                    </div>

                                    {/* Source */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            How did you hear about us?
                                        </label>
                                        <select
                                            name="source"
                                            value={formData.source}
                                            onChange={handleChange}
                                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all cursor-pointer"
                                        >
                                            <option value="" className="bg-[#060D1A] text-slate-400">Select source</option>
                                            <option value="LinkedIn" className="bg-[#060D1A]">LinkedIn</option>
                                            <option value="Company Website" className="bg-[#060D1A]">Company Website</option>
                                            <option value="Employee Referral" className="bg-[#060D1A]">Employee Referral</option>
                                            <option value="Job Board" className="bg-[#060D1A]">Job Portal</option>
                                            <option value="Other" className="bg-[#060D1A]">Other</option>
                                        </select>
                                    </div>

                                    {/* Captcha Checkbox */}
                                    <label className="flex items-center gap-3 bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 cursor-pointer hover:border-cyan-400/40 transition-colors">
                                        <input
                                            type="checkbox"
                                            name="notRobot"
                                            checked={formData.notRobot}
                                            onChange={handleChange}
                                            className="w-4 h-4 rounded border-[#1E2E48] bg-[#060D1A] text-cyan-400 focus:ring-cyan-400/20"
                                        />
                                        <span className="text-xs sm:text-sm text-slate-300 font-medium">
                                            I confirm that the provided information is accurate and I am not a robot
                                        </span>
                                    </label>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                    className="w-full bg-gradient-to-r from-cyan-400 to-sky-500 hover:brightness-110 text-slate-950 font-bold py-4 rounded-xl text-sm transition-all shadow-[0_0_25px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                >
                                    <Send size={16} />
                                    Submit Application
                                </button>
                            </form>
                        )}

                    </div>
                </section>

                {/* ======================================================
            BOTTOM CTA / QUESTIONS BANNER
        ====================================================== */}
                <section className="px-5 py-20 sm:px-8 sm:py-28 bg-[#040814]">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-r from-[#060D1A] via-[#0A1D36] to-[#08182E] px-8 py-14 sm:px-14 lg:px-16 shadow-[0_0_60px_rgba(56,189,248,0.15)] text-center">

                        <div className="absolute top-0 left-0 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 right-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                        <div className="relative max-w-3xl mx-auto">
                            <div className="w-14 h-14 bg-cyan-400/10 border border-cyan-400/25 rounded-2xl flex items-center justify-center mx-auto mb-5 text-cyan-300">
                                <HeartHandshake size={28} />
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                                Questions About Working Here?
                            </h2>

                            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
                                Our recruitment and leadership team is happy to assist. Reach out for any questions regarding our agile pod structure or application guidelines.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                                <a
                                    href="mailto:Alprocoin@gmail.com"
                                    className="inline-flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                                >
                                    <Mail size={16} />
                                    Alprocoin@gmail.com
                                </a>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 text-xs">
                                <span className="flex items-center gap-1.5">
                                    <CheckCircle2 size={14} className="text-cyan-400" /> Equal Opportunity Employer
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <CheckCircle2 size={14} className="text-cyan-400" /> High-Trust Culture
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <CheckCircle2 size={14} className="text-cyan-400" /> Remote-First Flexibility
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Careers;