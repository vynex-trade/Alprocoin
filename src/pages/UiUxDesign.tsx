import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Star,
    Layout,
    Users,
    Layers,
    Smartphone,
    Monitor,
    Rocket,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Sparkles,
    ShieldCheck,
    Zap,
    Eye,
    Palette,
    MousePointer2,
    Figma,
    Component,
    Boxes,
    Workflow,
    CheckCheck,
    SlidersHorizontal,
    Compass
} from "lucide-react";

const UiUxDesign = () => {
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
            category: "UI/UX Design",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "uiux-landing-page",
            name: "High-Converting Landing Page UI",
            price: 14999,
            period: "Single Page Experience",
            description: "Conversion-optimized landing page design with responsive desktop, tablet, and mobile layouts.",
            image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
            specs: [
                "1 Bespoke Creative Direction Concept",
                "Fully Responsive (Desktop / Mobile / Tablet)",
                "Figma Master File with Auto-Layout 5.0",
                "Exported SVG Icons & WebP Assets",
                "2 Comprehensive Revision Sprints",
                "Tailwind CSS Design Tokens Included",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "uiux-website-redesign",
            name: "Comprehensive Web Platform Redesign",
            price: 39999,
            period: "Multi-Page Experience",
            description: "Complete UI/UX overhaul for existing web portals with user journey maps and interactive prototypes.",
            image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Up to 10 Custom Page Interfaces",
                "User Journey Mapping & Wireframes",
                "Clickable Interactive Figma Prototype",
                "Reusable Component Library & Tokens",
                "3 Iterative Revision Cycles",
                "Developer Handoff Inspection Specs",
            ],
            popular: true,
            allowCart: true,
        },
        {
            id: "uiux-mobile-app",
            name: "Mobile App UI/UX Experience",
            price: 59999,
            period: "iOS & Android Cross-Platform",
            description: "Full end-to-end mobile product design strictly compliant with Apple Human Interface & Google Material 3.",
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Up to 25 Mobile App Screens",
                "iOS HIG & Google Material Design 3 Specs",
                "High-Fidelity Interactive Micro-Interactions",
                "Dark & Light Mode Color Tokens",
                "Splash, Auth, Checkout & Profile Flows",
                "30 Days Post-Handoff Developer Support",
            ],
            popular: false,
            allowCart: false,
        },
        {
            id: "uiux-saas-design-system",
            name: "Enterprise SaaS & Design System",
            price: 89999,
            period: "Complex Dashboard & Ecosystem",
            description: "Data-dense analytics dashboards, complex business logic workflows, and a scalable atomic design system.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Complex Data Visualizations & Table Grids",
                "Full Atomic Design System (Atoms to Organisms)",
                "WCAG 2.1 AA Accessibility Validation",
                "Usability Testing Script & Participant Prep",
                "Storybook Component Alignment Specs",
                "Dedicated Lead Product Designer Pod",
            ],
            popular: false,
            allowCart: false,
        },
    ];

    const services = [
        {
            icon: Layout,
            badge: "Pixel Perfection",
            title: "UI Design & Visual Systems",
            description: "Bespoke digital interfaces engineered with rigorous typography scales, harmonious color schemes, and seamless dark/light modes.",
            features: ["Auto-Layout 5.0 Component Architectures", "Modern Typography & Golden Ratio Scales", "WCAG 2.1 AA High Contrast Compliance", "Dark / Light Adaptive Color Palettes"],
        },
        {
            icon: Users,
            badge: "Data-Driven UX",
            title: "UX Research & Journey Mapping",
            description: "Qualitative stakeholder interviews, user empathy maps, and competitive behavioral analysis that validate every design decision.",
            features: ["User Persona & Empathy Archetypes", "End-to-End Friction Point Mapping", "Tree Testing & Information Architecture", "Heuristic Usability Evaluations"],
        },
        {
            icon: Layers,
            badge: "Clickable Prototypes",
            title: "Wireframing & Micro-Interactions",
            description: "Rapid low-fidelity wireframes evolved into high-fidelity clickable Figma prototypes with lifelike gestures and transitions.",
            features: ["Lo-Fi Structural Wireframe Sprints", "Smart Animate Spring Micro-Interactions", "Realistic Dynamic Form & Modal Flows", "Shareable Prototype Links for User Testing"],
        },
        {
            icon: Smartphone,
            badge: "Native Standards",
            title: "Mobile App UI/UX (iOS & Android)",
            description: "Native mobile experiences complying strictly with Apple's Human Interface Guidelines and Google's Material Design 3 standards.",
            features: ["iOS Dynamic Island & Haptic Feedback", "Material You Dynamic Theming", "Finger-Friendly Touch Target Ergonomics", "Intuitive Multi-Step Onboarding Funnels"],
        },
        {
            icon: Monitor,
            badge: "Data Visualization",
            title: "SaaS Dashboards & Enterprise Portals",
            description: "Transform complex big-data workflows into clean, digestible dashboards with customizable widgets and real-time telemetry tables.",
            features: ["High-Density Real-Time Telemetry Cards", "Filterable & Sortable Data Table UX", "Role-Based Adaptive Navigation Panels", "Exportable Financial Charts & Heatmaps"],
        },
        {
            icon: Rocket,
            badge: "Storybook Ready",
            title: "Design Systems & Token Architecture",
            description: "Scalable design token ecosystems that seamlessly translate from Figma variables into Tailwind CSS classes and React components.",
            features: ["Synchronized Figma Variables & Tokens", "Component Variant Property Matrix", "Comprehensive Zeroheight Styleguides", "Frictionless Developer Handoff Specs"],
        },
    ];

    const process = [
        {
            step: "01",
            title: "Discovery & Behavioral Research",
            time: "Sprint 1",
            description: "Analyze user pain points, audit competitors, establish information architecture, and map out core user journey funnels.",
        },
        {
            step: "02",
            title: "Structural Wireframing & UX Flows",
            time: "Sprint 2",
            description: "Create low-fidelity layout blueprints and validate navigation hierarchies before committing to visual styling.",
        },
        {
            step: "03",
            title: "High-Fidelity UI & Design Systems",
            time: "Sprint 3",
            description: "Craft pixel-perfect visual interfaces, establish typography/color tokens, and build reusable interactive component libraries.",
        },
        {
            step: "04",
            title: "Clickable Prototype & Dev Handoff",
            time: "Sprint 4",
            description: "Deliver high-fidelity interactive prototypes, asset packages, and complete CSS/Tailwind design specs for rapid engineering execution.",
        },
    ];

    const designTools = [
        { name: "Figma Pro", icon: "🎨", role: "Interface Design" },
        { name: "Framer", icon: "⚡", role: "Interactive Web" },
        { name: "Storybook", icon: "📚", role: "Component Docs" },
        { name: "Tailwind CSS", icon: "💨", role: "Design Tokens" },
        { name: "Principle", icon: "✨", role: "Micro-Interactions" },
        { name: "Zeroheight", icon: "📐", role: "System Guidelines" },
        { name: "Hotjar", icon: "🔥", role: "Heatmap Analytics" },
        { name: "WCAG 2.1", icon: "♿", role: "Accessibility Standards" },
    ];

    const faqs = [
        {
            q: "What deliverables will our team receive upon project completion?",
            a: "You will receive organized master Figma files utilizing Auto-Layout 5.0 and Component Variables, fully exportable production assets (SVG, WebP, PNG @1x/2x/3x), clickable interactive prototype links, synchronized design token documentation (JSON/Tailwind), and comprehensive developer handoff specifications.",
        },
        {
            q: "How do you ensure smooth handoff to our frontend software engineers?",
            a: "We structure our Figma files to mirror modern component architecture (React / Next.js). Spacing, typography, and color palettes use standardized 4px/8px grids and Tailwind CSS token names, enabling your frontend developers to inspect and implement components with zero ambiguity.",
        },
        {
            q: "Are your UI/UX designs accessible (WCAG compliant)?",
            a: "Yes. All interfaces are validated against WCAG 2.1 AA accessibility guidelines. We ensure strict 4.5:1 text contrast ratios, intuitive keyboard navigation focus states, accessible touch target sizes (minimum 44x44px), and clear error state indicators.",
        },
        {
            q: "Can you redesign our existing application without disrupting our current user base?",
            a: "Yes. We conduct heuristic usability evaluations to identify existing friction points and preserve familiar user muscle memory while modernizing the aesthetics, reducing click depth, and optimizing conversion rates.",
        },
        {
            q: "How many design revisions are included?",
            a: "Our packages include dedicated revision cycles (2 to 3 iterations depending on the plan). We conduct iterative walkthroughs at each milestone (Wireframe, Visual Style, Prototype) ensuring you have full creative input before final handoff.",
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
                                <Palette size={13} className="text-cyan-400 animate-pulse" />
                                <span>Enterprise UI/UX Design & Product Strategy</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Human-Centric{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    UI/UX Design
                                </span>{" "}
                                Engineered to Convert
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Elevate your digital product with intuitive, high-conversion interfaces crafted with{" "}
                                <strong className="text-white font-medium">Figma Auto-Layout 5.0</strong>, robust atomic design systems, and developer-ready tokens. Design packages starting at{" "}
                                <strong className="text-white font-medium">₹14,999</strong> by Alprocoin India Pvt Ltd.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "Figma Master Files", icon: Figma },
                                    { label: "WCAG 2.1 AA Compliant", icon: ShieldCheck },
                                    { label: "Interactive Micro-Interactions", icon: Zap },
                                    { label: "100% Dev-Ready Tokens", icon: Component },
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
                                    Explore Design Plans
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

                        {/* Right Interactive Figma Canvas HUD */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl bg-[#060D1A]/90 border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-xl">
                                {/* HUD Header */}
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                        <span className="text-xs font-mono text-slate-400 ml-2">AppDesignSystem.fig</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        AUTO-LAYOUT 5.0 ACTIVE
                                    </span>
                                </div>

                                {/* Design Telemetry Metrics */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Contrast Ratio</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <ShieldCheck size={15} /> 21.0 : 1 (AAA Pass)
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Atomic Tokens</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <Boxes size={15} /> 184 Variables
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Micro-Interactions</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Zap size={15} /> 60fps Spring Curve
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Grid Alignment</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <SlidersHorizontal size={15} /> 8pt Baseline Grid
                                        </div>
                                    </div>
                                </div>

                                {/* Figma Node Inspection Stream */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <div className="text-slate-400">// Figma Component Inspector</div>
                                    <div className="text-cyan-300">Selected Node: Frame_HeroSection (w: 1440, h: 900)</div>
                                    <div className="text-emerald-400">Layout: FlexCol | Padding: [32, 24] | Gap: 16px</div>
                                    <div className="text-purple-300">Tokens: bg-[#040814] | border-[#1E2E48] | font-inter</div>
                                    <div className="text-slate-400 pt-1 border-t border-[#1E2E48]/60 flex items-center gap-1.5">
                                        <CheckCircle2 size={12} className="text-emerald-400" />
                                        Developer Handoff: Production Code Ready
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

            {/* ═══════════════ DESIGN TOOLS MATRIX ═══════════════ */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
                        {designTools.map((t, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl bg-[#060D1A] border border-[#1E2E48] p-4 flex flex-col items-center justify-center gap-2 hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 group hover:-translate-y-1"
                            >
                                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{t.icon}</span>
                                <span className="text-xs font-semibold text-slate-100 text-center group-hover:text-cyan-300">{t.name}</span>
                                <span className="text-[10px] font-mono text-slate-400">{t.role}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ SERVICES / WHAT WE DESIGN ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full-Spectrum Product Design</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Comprehensive UI/UX{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Design Capabilities
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            From fast-converting landing page designs to data-dense enterprise SaaS portals, our UI/UX designers create memorable digital experiences.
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
                            <span>Design Pipeline</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 4-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Product Design Lifecycle
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A metric-driven, iterative methodology ensuring intuitive navigation, high usability scores, and effortless developer implementation.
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
                            UI/UX Design{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Investment Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Direct checkout for starter UI packages under ₹50,000. Enterprise design systems quoted bespoke with complete Storybook and token mapping.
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
                        <span>All design contracts executed by Alprocoin India Pvt Ltd (CIN: U62020DC2026PTC474177).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>Design FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Answers regarding Figma deliverables, developer handoff, accessibility, and revisions.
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
                        Ready to Build a High-Conversion{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            User Experience?
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Partner with Alprocoin India Pvt Ltd for world-class UI/UX design that captures attention, reduces churn, and turns casual visitors into loyal brand advocates.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Start Design Sprint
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

export default UiUxDesign;