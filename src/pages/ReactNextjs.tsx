import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Code2,
    Zap,
    Layers,
    Globe,
    ShieldCheck,
    Rocket,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Cpu,
    Terminal,
    Activity,
    Server,
    Sparkles,
    GitBranch,
    Gauge,
    Lock,
    Boxes,
    FileCode2,
    Search,
    Workflow
} from "lucide-react";

const ReactNextjs = () => {
    const { addItem } = useCart();
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [addedItem, setAddedItem] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAddToCart = (plan: any) => {
        addItem({
            id: plan.id,
            name: plan.name,
            price: plan.price,
            period: plan.period,
            description: plan.description,
            category: "React & Next.js Development",

        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "react-spa-starter",
            name: "React 19 SPA Performance Suite",
            price: 24999,
            period: "Single Page Application",
            description: "Ultra-interactive client-side application built with React 19, Vite, Zustand, and Tailwind CSS.",
            image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80",
            specs: [
                "React 19 + Vite HMR Pipeline",
                "Zustand / Redux Toolkit State Flow",
                "Axios & React Query Data Fetching",
                "Tailwind CSS v4 & Radix Primitives",
                "Strict TypeScript Type Safety",
                "30 Days Post-Launch Maintenance",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "nextjs-ssg-platform",
            name: "Next.js 15 Static / Headless CMS",
            price: 49999,
            period: "Blazing Fast SSG Platform",
            description: "SEO-optimized static generation with incremental cache invalidation (ISR) and headless CMS connectivity.",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Next.js 15 App Router & Turbopack",
                "Static Site Generation (SSG) & ISR",
                "100/100 Core Web Vitals Benchmark",
                "Headless CMS (Strapi / Sanity / Contentful)",
                "Automated SEO Metadata & OpenGraph",
                "60 Days Post-Launch SLA Support",
            ],
            popular: true,
            allowCart: true,
        },
        {
            id: "nextjs-fullstack-ssr",
            name: "Next.js Full-Stack SSR Platform",
            price: 89999,
            period: "Server-Rendered Web Application",
            description: "Dynamic server-side rendered application with React Server Components, Server Actions, and Postgres/Prisma.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
            specs: [
                "React Server Components & Server Actions",
                "NextAuth v5 / Auth.js (OAuth, JWT, 2FA)",
                "PostgreSQL + Prisma ORM / Drizzle",
                "Redis Caching & Edge Middleware",
                "Docker Containerization & AWS/Vercel CI/CD",
                "90 Days SLA Support & Latency Audit",
            ],
            popular: false,
            allowCart: false,
        },
        {
            id: "enterprise-react-ecosystem",
            name: "Enterprise Micro-Frontend Architecture",
            price: 179999,
            period: "Bespoke Scale Implementation",
            description: "Distributed React ecosystem with Module Federation, multi-zone routing, and multi-tenant isolated state.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Micro-Frontend Webpack / Module Federation",
                "Multi-Zone Next.js Domain Architecture",
                "Storybook Enterprise Design System",
                "Full Cypress & Playwright E2E Test Suite",
                "Multi-Region Edge CDN Orchestration",
                "Dedicated Tech Lead & 1 Year 24/7 SLA",
            ],
            popular: false,
            allowCart: false,
        },
    ];

    const services = [
        {
            icon: Code2,
            title: "React 19 Application Engineering",
            description: "Interactive Single Page Applications engineered with concurrent rendering, React Compiler hooks, and streamlined state managers.",
            features: ["Concurrent React Features", "Zustand & TanStack Query", "Atomic Component Design", "Tailwind CSS & Framer Motion"],
        },
        {
            icon: Zap,
            title: "Next.js 15 App Router & Server Actions",
            description: "Production-grade React architecture utilizing Server Components, Streaming SSR, and instantaneous TurboPack compilation.",
            features: ["React Server Components (RSC)", "Streaming SSR with Suspense", "Server Actions API Architecture", "next/image & Font Optimization"],
        },
        {
            icon: Layers,
            title: "Strict TypeScript Integration",
            description: "Zero-runtime type crashes with end-to-end type safety between database schemas, server actions, and frontend views.",
            features: ["100% Strict Type Checking", "Zod Validation Pipelines", "tRPC / OpenAPI Type Generators", "Shared Schema Monorepos"],
        },
        {
            icon: Search,
            title: "Core Web Vitals & SEO Engineering",
            description: "Engineered for Google's top ranking algorithms with sub-second LCP, zero CLS layout shift, and dynamic schema markup.",
            features: ["100/100 Lighthouse Target", "Dynamic Sitemap & JSON-LD", "Edge-Cached HTML Generation", "Sub-40ms TTFB Global Routing"],
        },
        {
            icon: ShieldCheck,
            title: "Enterprise Auth & Edge Middleware",
            description: "Secure, role-based access control (RBAC), multi-factor authentication, and bot mitigation running at the edge.",
            features: ["NextAuth v5 / Auth.js", "SSO (Google, GitHub, Azure AD)", "CSRF & XSS Ironclad Armor", "Edge Middleware Route Guards"],
        },
        {
            icon: Rocket,
            title: "Edge Deployments & Automated CI/CD",
            description: "Zero-downtime multi-environment deployments to Vercel Enterprise, AWS ECS, Cloudflare Workers, or private Docker clusters.",
            features: ["Vercel Enterprise & AWS Deploy", "Automated GitHub Actions CI/CD", "Ephemeral Preview Environments", "Zero-Downtime Blue/Green Sync"],
        },
    ];

    const process = [
        {
            step: "01",
            title: "Architecture & Token Design",
            time: "Sprint 1",
            description: "Define component wireframes, state lifecycle, Next.js rendering strategy (SSR vs SSG), and Tailwind design tokens.",
        },
        {
            step: "02",
            title: "Modular Atomic UI Library",
            time: "Sprint 2",
            description: "Build reusable, accessible UI components tested against WCAG guidelines and documented via Storybook.",
        },
        {
            step: "03",
            title: "Server Actions & API Routes",
            time: "Sprint 3",
            description: "Implement typed Server Actions, PostgreSQL database connections, Redis edge caching, and Auth.js session handling.",
        },
        {
            step: "04",
            title: "Web Vitals Audit & Edge Launch",
            time: "Sprint 4",
            description: "Conduct load stress tests, achieve 98+ Core Web Vitals, and deploy to automated edge CDN pipelines.",
        },
    ];

    const faqs = [
        {
            q: "Why should we choose Next.js over a standard React SPA?",
            a: "While a pure React Single Page Application (SPA) renders entirely in the user's browser, Next.js combines Server-Side Rendering (SSR), Static Site Generation (SSG), and React Server Components (RSC). This results in near-instant initial page loads, superior SEO indexing on search engines, sub-second TTFB, and secure execution of backend database queries without exposing sensitive API keys to the client.",
        },
        {
            q: "How does Haryvion ensure 95+ Core Web Vitals scores?",
            a: "We implement next/font self-hosting, next/image automated AVIF/WebP image compression, dynamic route splitting with React Suspense, server component streaming, and edge caching. This eliminates cumulative layout shift (CLS) and drives Largest Contentful Paint (LCP) under 0.8 seconds.",
        },
        {
            q: "Can you migrate our existing legacy React or WordPress site to Next.js?",
            a: "Yes. We offer zero-downtime headless migrations from legacy Create React App, WordPress, Angular, or PHP monolithic architectures to modern Next.js 15 App Router while preserving your existing SEO URLs, redirects, and ranking equity.",
        },
        {
            q: "Where do you host and deploy Next.js applications?",
            a: "We deploy Next.js platforms to Vercel Enterprise, AWS (Amplify, ECS Fargate, Lambda@Edge), Cloudflare Workers, or private multi-container Docker/Kubernetes infrastructure depending on your corporate compliance and data sovereignty mandates.",
        },
        {
            q: "Is TypeScript mandatory in your React and Next.js builds?",
            a: "Yes, we build 100% of our production codebases in strict TypeScript. This guarantees compile-time error detection, self-documenting APIs, seamless IDE refactoring, and flawless type propagation from database schema down to front-end props.",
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
                                <span>React 19 & Next.js 15 App Router Architecture</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Blazing Fast{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    Next.js & React
                                </span>{" "}
                                Frontend Engineering
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Build hyper-performant, SEO-dominant web applications powered by{" "}
                                <strong className="text-white font-medium">React 19</strong>,{" "}
                                <strong className="text-white font-medium">Next.js 15 Server Components</strong>, and strict{" "}
                                <strong className="text-white font-medium">TypeScript</strong>. Starting from ₹24,999 with statutory GST compliance by Alprocoin India Pvt Ltd.
                            </p>

                            {/* Capability Badges */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "React Server Components (RSC)", icon: Server },
                                    { label: "100/100 Core Web Vitals", icon: Gauge },
                                    { label: "TypeScript Strict Mode", icon: FileCode2 },
                                    { label: "Edge Middleware & Auth", icon: Lock },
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
                                    Explore Architecture Plans
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    WhatsApp Tech Lead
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
                                        <span className="text-xs font-mono text-slate-400 ml-2">page.tsx (Next.js 15)</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        TURBOPACK READY
                                    </span>
                                </div>

                                {/* Performance Metrics */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">LCP Metric</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <Zap size={15} /> 0.38s (Fast)
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Lighthouse Score</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <Gauge size={15} /> 100 / 100
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Rendering Mode</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Server size={15} /> RSC + Streaming
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Edge Latency</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <Activity size={15} /> 24ms Global
                                        </div>
                                    </div>
                                </div>

                                {/* Code Terminal Output */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <p className="text-slate-400">// Next.js 15 Server Component</p>
                                    <p>
                                        <span className="text-purple-400">export default async function</span>{" "}
                                        <span className="text-blue-300">EnterprisePortal</span>() {"{"}
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-purple-400">const</span> data ={" "}
                                        <span className="text-yellow-300">await</span>{" "}
                                        <span className="text-cyan-300">fetchEnterpriseData</span>();
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-purple-400">return</span> &lt;
                                        <span className="text-emerald-300">DynamicStream</span> client=&#123;data&#125; /&gt;;
                                    </p>
                                    <p>{"}"}</p>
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

            {/* ═══════════════ SERVICES / WHAT WE BUILD ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full-Stack Capabilities</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            What We Build With{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                React & Next.js
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            From high-concurrency enterprise dashboards to SEO-dominant marketing engines, our React engineers construct production-grade architectures.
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
                                        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                                            <Icon size={24} />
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
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Workflow size={13} />
                            <span>Sprint Roadmap</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 4-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Frontend Pipeline
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A structured agile methodology ensuring clean design tokens, reusable atomic components, and seamless CI/CD releases.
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
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Sparkles size={13} />
                            <span>Transparent Pricing</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            React & Next.js{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Implementation Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Direct checkout for starter suites under ₹50,000. Enterprise architectures backed by SLA contracts and dedicated pods.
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
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>Technical FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Answers regarding Next.js rendering strategies, SEO benchmarks, and hosting infrastructure.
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
                        Ready to Build a Fast,{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            SEO-Dominant Web Platform?
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Partner with Alprocoin India Pvt Ltd for enterprise React & Next.js engineering that converts visitors and scales without bottlenecks.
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

export default ReactNextjs;