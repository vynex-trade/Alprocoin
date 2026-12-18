import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Megaphone,
    ArrowRight,
    Search,
    MousePointerClick,
    Share2,
    PenTool,
    Mail,
    BarChart3,
    LineChart,
    Users,
    Rocket,
    Star,
    Facebook,
    Instagram,
    Linkedin,
    Youtube,
    Twitter,
    MessageCircle,
    Hash,
    Clock,
    Shield,
    RefreshCw,
    ShoppingCart,
    Code2,
    HeartPulse,
    Landmark,
    Home,
    GraduationCap,
    Utensils,
    Dumbbell,
    ChevronDown,
    CheckCircle2,
    Target,
    Briefcase,
    Headphones,
    Eye,
    Trophy,
    Building2,
    Terminal,
    Activity,
    Cpu,
    Zap,
    TrendingUp,
    Sparkles,
    PieChart,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const DigitalMarketing = () => {
    const { addItem } = useCart();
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
        { value: "4.8x", label: "Average ROAS", accent: "text-cyan-400" },
        { value: "₹25Cr+", label: "Ad Spend Managed", accent: "text-emerald-400" },
        { value: "1.2M+", label: "Qualified Leads", accent: "text-sky-400" },
    ];

    const services = [
        {
            icon: Search,
            title: "Algorithmic SEO & Search Domination",
            description:
                "Dominate Tier-1 organic search rankings with technical SEO, Core Web Vitals optimization, programmatic semantic schema, and high-authority backlink outreach.",
            features: ["Technical Core Vitals Audits", "Programmatic Keyword Architecture", "High-Domain Authority Link Building", "AI-Powered Local & Global SEO"],
            iconColor: "text-cyan-400",
            iconBg: "bg-cyan-500/10 border-cyan-500/30",
        },
        {
            icon: MousePointerClick,
            title: "High-ROAS Performance PPC",
            description:
                "Maximize conversion efficiency with data-backed pay-per-click campaigns across Google Ads, Performance Max, YouTube, and retargeting display networks.",
            features: ["Google Ads & Search Intent Bidding", "Performance Max (PMax) Automation", "Dynamic Catalog Remarketing", "Real-Time Conversion Rate Optimization"],
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-500/10 border-emerald-500/30",
        },
        {
            icon: Share2,
            title: "Social Performance & Meta Ads",
            description:
                "Scale user acquisition through high-converting creative engines across Meta (Facebook & Instagram), LinkedIn B2B, and TikTok video funnels.",
            features: ["Advantage+ Meta Ad Funnels", "High-Velocity Video Creatives", "B2B Account-Based Marketing (ABM)", "Influencer Growth Synergy"],
            iconColor: "text-indigo-400",
            iconBg: "bg-indigo-500/10 border-indigo-500/30",
        },
        {
            icon: PenTool,
            title: "High-Intent Content Marketing",
            description:
                "Produce authoritative technical articles, interactive lead magnets, whitepapers, and viral video scripts that position your brand as the industry standard.",
            features: ["Thought Leadership & Whitepapers", "Conversion Copywriting & VSLs", "Technical Case Study Production", "Multi-Format Repurposing Engine"],
            iconColor: "text-amber-400",
            iconBg: "bg-amber-500/10 border-amber-500/30",
        },
        {
            icon: Mail,
            title: "Omnichannel Lifecycle & Retention",
            description:
                "Nurture prospects into lifetime advocates with automated behavioral email sequences (Klaviyo/Brevo) and WhatsApp Business API marketing.",
            features: ["Automated Cart & Browse Abandonment", "WhatsApp Official API Broadcasting", "Dynamic Customer Segmentation", "LTV Maximization & Retention Sprints"],
            iconColor: "text-sky-400",
            iconBg: "bg-sky-500/10 border-sky-500/30",
        },
        {
            icon: BarChart3,
            title: "Server-Side Tracking & Attribution",
            description:
                "Eliminate iOS attribution loss with server-side Google Tag Manager (sGTM), Meta CAPI, Mixpanel event telemetry, and custom Looker dashboards.",
            features: ["Server-Side Meta CAPI & sGTM", "GA4 Advanced Event Modeling", "Custom Looker Studio BI Portals", "First-Party Data Infrastructure"],
            iconColor: "text-purple-400",
            iconBg: "bg-purple-500/10 border-purple-500/30",
        },
    ];

    const approach = [
        {
            step: "01",
            title: "Algorithmic Market & Competitor Audit",
            description:
                "We dissect search intent keywords, competitor ad creatives, CPC benchmarks, and current conversion funnels to identify high-leverage growth vectors.",
            tags: ["Deep Market Scrape", "Competitor Ad Intel"],
        },
        {
            step: "02",
            title: "Funnel Architecture & Tracking Setup",
            description:
                "Configuring server-side conversion APIs, pixel telemetry, high-converting landing pages, and deterministic attribution models.",
            tags: ["Server CAPI", "Landing Page CRO"],
        },
        {
            step: "03",
            title: "High-Velocity Creative & Ad Execution",
            description:
                "Deploying segmented ad copy, A/B creative variants, automated bid strategies, and dynamic remarketing across multi-channel networks.",
            tags: ["PMax Launch", "Creative A/B Split"],
        },
        {
            step: "04",
            title: "Machine Learning Optimization & Scaling",
            description:
                "Weekly budget reallocation toward top-performing cohorts, continuous CPA reduction, and expanding into incremental lookalike audiences.",
            tags: ["CPA Reduction", "Weekly BI Telemetry"],
        },
    ];

    const resultsStats = [
        { icon: LineChart, color: "text-cyan-400", value: "350%", label: "Average Traffic Expansion" },
        { icon: Users, color: "text-emerald-400", value: "850K+", label: "Verified Conversions" },
        { icon: Rocket, color: "text-sky-400", value: "500+", label: "Active Growth Sprints" },
        { icon: Star, color: "text-amber-400", value: "98.4%", label: "Client Retention Rate" },
    ];

    const channels = [
        { icon: Search, color: "text-red-400", name: "Google Ads", desc: "Search & Performance Max" },
        { icon: Facebook, color: "text-blue-400", name: "Meta Ads", desc: "Advantage+ Dynamic Scaling" },
        { icon: Instagram, color: "text-pink-400", name: "Instagram Reels", desc: "Short-Form Video Engine" },
        { icon: Linkedin, color: "text-cyan-400", name: "LinkedIn B2B", desc: "Account-Based Targeting" },
        { icon: Youtube, color: "text-red-500", name: "YouTube Ads", desc: "High-Intent Video In-Stream" },
        { icon: Twitter, color: "text-sky-400", name: "X (Twitter) Ads", desc: "Trend & Conversation Ads" },
        { icon: MessageCircle, color: "text-emerald-400", name: "WhatsApp API", desc: "Direct Broadcast & OTP" },
        { icon: Hash, color: "text-rose-400", name: "Pinterest & Native", desc: "Visual Product Discovery" },
    ];

    const packages = [
        {
            name: "Starter Growth Sprint",
            price: "₹24,999",
            period: "/ month + GST",
            subtitle: "For Startups & Local Businesses",
            description: "Foundational digital marketing suite focused on high-intent local search and Google/Meta ad funnels.",
            specs: [
                "Google Search Ads & Meta Ads Management",
                "Targeted SEO (Up to 15 Core Keywords)",
                "Weekly Ad Creative Refreshes (4 Graphics)",
                "Google Business Profile Optimization",
                "Monthly BI Performance Dashboard",
                "Email & WhatsApp Support",
            ],
            popular: false,
            btnText: "Add to Cart",
        },
        {
            name: "Omnichannel Scale Engine",
            price: "₹49,999",
            period: "/ month + GST",
            subtitle: "Most Popular for D2C & SaaS",
            description: "Aggressive multi-channel acquisition engine with server-side tracking, video creatives, and CRO.",
            specs: [
                "Full Google PMax, YouTube & Meta Funnels",
                "Advanced SEO (Up to 45 Competitive Keywords)",
                "Server-Side Meta CAPI & sGTM Setup",
                "High-Converting Video Ad Scripts & Motion",
                "Automated WhatsApp & Klaviyo Flows",
                "Bi-Weekly Strategy & CRO Reviews",
            ],
            popular: true,
            btnText: "Add to Cart",
        },
        {
            name: "Enterprise Market Dominance",
            price: "Custom",
            period: "Retainer SOW",
            subtitle: "For High-Volume Enterprise Brands",
            description: "Dedicated full-squad growth pod managing high-volume programmatic ad spend and global SEO.",
            specs: [
                "Uncapped Multi-Region Ad Spend Management",
                "Dedicated Growth Lead & Media Buyer Pod",
                "Custom Looker Studio Real-Time Data Vault",
                "Omnichannel B2B Account-Based Marketing",
                "Continuous Landing Page A/B Dev Sprints",
                "24/7 Priority SLA & Dedicated Slack Channel",
            ],
            popular: false,
            btnText: "Consult Growth Lead",
        },
    ];

    const industries = [
        { icon: ShoppingCart, title: "E-Commerce & D2C", desc: "ROAS-driven catalog ads and checkout funnel acceleration" },
        { icon: Code2, title: "SaaS & Enterprise Tech", desc: "B2B lead generation, demo bookings, and CAC reduction" },
        { icon: HeartPulse, title: "Healthcare & Clinics", desc: "HIPAA-compliant local patient acquisition pipelines" },
        { icon: Landmark, title: "Fintech & Banking", desc: "High-trust customer onboarding and financial lead gen" },
        { icon: Home, title: "Real Estate & Infra", desc: "High-ticket investor inquiry funnels and geo-targeting" },
        { icon: GraduationCap, title: "EdTech & Academies", desc: "Student enrollment campaigns and webinar funnels" },
        { icon: Utensils, title: "Hospitality & QSR", desc: "Hyperlocal footfall and direct online order growth" },
        { icon: Dumbbell, title: "Fitness & Lifestyle", desc: "Membership conversions and mobile app installs" },
    ];

    const faqs = [
        {
            q: "How does Alprocoin maximize ROAS on paid ad campaigns?",
            a: "We operate on a scientific, data-backed media buying framework: leveraging server-side conversion tracking (Meta CAPI & Google Enhanced Conversions) to bypass cookie restrictions, deploying continuous creative A/B testing, and using algorithmic bid strategies that prioritize actual revenue return rather than vanity clicks.",
        },
        {
            q: "How fast can we expect measurable revenue and lead generation?",
            a: "Paid advertising channels (Google Ads, Meta Ads, and YouTube) start driving targeted traffic and high-intent leads within 24–48 hours of campaign launch. Organic SEO, content authority building, and domain ranking scaling typically hit compound exponential growth within 60 to 90 days.",
        },
        {
            q: "Who owns the ad accounts, creative assets, and tracking pixels?",
            a: "You retain 100% legal ownership of all ad accounts (Google Ads, Meta Business Manager, LinkedIn), pixels, domain verified data, creative designs, and tracking containers. Haryvion operates strictly with partner access permissions.",
        },
        {
            q: "How do you handle attribution tracking and reporting?",
            a: "We provide real-time interactive Looker Studio dashboards integrated directly with your ad accounts, GA4, and payment systems (Shopify / Razorpay / Stripe). You receive transparent, uninflated metrics including blended ROAS, Cost Per Acquisition (CPA), Customer Lifetime Value (LTV), and Click-Through Rates (CTR).",
        },
        {
            q: "Can you manage our existing campaigns without rebuilding from scratch?",
            a: "Yes. We start by conducting a comprehensive 40-point technical audit of your existing ad structure, tracking tags, and negative keyword lists. We then optimize what works while systematically eliminating budget waste and ad fatigue.",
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
                                <Megaphone size={14} className="text-cyan-400" />
                                Data-Driven Performance Growth
                            </div>

                            {/* Headings */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 opacity-0 fade-in-element">
                                Scaling Digital <br className="hidden sm:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                                    Revenue Engines
                                </span>{" "}
                                with Precision
                            </h1>

                            <div className="flex items-center gap-2 mb-6 opacity-0 fade-in-element">
                                <Terminal className="text-cyan-400" size={18} />
                                <span className="text-sm font-mono text-cyan-300/80">
                                    Alprocoin India Pvt Ltd • High-ROAS Performance Marketing
                                </span>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6 opacity-0 fade-in-element">
                                {[
                                    "Google PMax",
                                    "Meta Advantage+",
                                    "Server CAPI",
                                    "Algorithmic SEO",
                                    "WhatsApp API",
                                    "High-ROAS",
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
                                We engineer scalable customer acquisition pipelines for ambitious brands. Combining server-side attribution,
                                high-velocity creative testing, and machine-learning bid automation to maximize conversion volume and lower CAC.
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
                                    Request Free Growth Audit
                                </Link>
                                <a
                                    href="#packages"
                                    className="inline-flex items-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] text-slate-100 font-semibold px-7 py-3.5 rounded-xl transition-all"
                                >
                                    <TrendingUp size={18} className="text-cyan-400" />
                                    View Growth Packages
                                </a>
                            </div>
                        </div>

                        {/* Right Column (5 cols) — Cyber Performance Marketing Dashboard Preview */}
                        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center opacity-0 fade-in-element">
                            <div className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20 animate-pulse pointer-events-none" />

                            {/* Floating Top Pill */}
                            <div className="absolute -top-4 -right-2 bg-[#060D1A]/90 border border-emerald-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                    <TrendingUp size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        Blended ROAS: 4.82x
                                    </div>
                                    <div className="text-[11px] text-slate-400">PMax + Meta Advantage+</div>
                                </div>
                            </div>

                            {/* Marketing Telemetry Hub Card Window */}
                            <div className="w-full max-w-md bg-[#060D1A] rounded-2xl border border-[#1E2E48] shadow-[0_0_50px_rgba(56,189,248,0.15)] overflow-hidden z-20">
                                {/* Titlebar */}
                                <div className="bg-[#0A1628] px-4 py-3 border-b border-[#1E2E48] flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#040814] px-3 py-1 rounded-md border border-[#1E2E48] text-[11px] font-mono text-slate-300">
                                        <Activity size={12} className="text-cyan-400" />
                                        growth-hub.haryvion.ai
                                    </div>
                                    <div className="w-4" />
                                </div>

                                {/* Simulated Growth Telemetry */}
                                <div className="p-5 space-y-4 font-mono text-xs">
                                    <div className="flex items-center justify-between pb-3 border-b border-[#1E2E48]">
                                        <span className="text-cyan-400 font-bold flex items-center gap-2">
                                            <Target size={14} /> Live Funnel Telemetry
                                        </span>
                                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                                            STATUS: OPTIMAL
                                        </span>
                                    </div>

                                    {/* Core Metrics Grid */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">Customer Acq Cost (CAC)</div>
                                            <div className="text-emerald-400 text-sm font-bold font-mono mt-1">₹342.10 (-18%)</div>
                                        </div>
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">Click-Through Rate (CTR)</div>
                                            <div className="text-cyan-400 text-sm font-bold font-mono mt-1">4.62% (+1.4%)</div>
                                        </div>
                                    </div>

                                    {/* Channel Breakdown */}
                                    <div className="bg-[#030712] p-3.5 rounded-xl border border-[#1E2E48] space-y-2">
                                        <div className="flex justify-between text-[11px]">
                                            <span className="text-slate-400">Google Ads (Search & PMax)</span>
                                            <span className="text-white font-bold">₹12.4L rev (5.2x)</span>
                                        </div>
                                        <div className="w-full bg-[#060D1A] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-cyan-400 h-full w-[65%]" />
                                        </div>

                                        <div className="flex justify-between text-[11px] pt-1">
                                            <span className="text-slate-400">Meta Ads (Instagram Reels)</span>
                                            <span className="text-white font-bold">₹8.9L rev (4.4x)</span>
                                        </div>
                                        <div className="w-full bg-[#060D1A] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-indigo-400 h-full w-[45%]" />
                                        </div>
                                    </div>

                                    {/* Real-time Status */}
                                    <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48] flex items-center justify-between text-[11px]">
                                        <span className="text-slate-400 flex items-center gap-1.5">
                                            <Shield size={12} className="text-emerald-400" /> Server CAPI Active
                                        </span>
                                        <span className="text-emerald-400 font-bold">99.8% Match Rate</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Bottom Pill */}
                            <div className="absolute -bottom-4 -left-2 bg-[#060D1A]/90 border border-cyan-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                    <PieChart size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">Full-Funnel Attribution</div>
                                    <div className="text-[11px] text-slate-400">Zero Cookie Loss</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ SERVICES / CORE PILLARS ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Target size={12} />
                            Growth Engineering Pillars
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Complete <span className="text-cyan-400">Digital Marketing Solutions</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            From algorithmic search ranking to hyper-targeted performance ad funnels, we deploy full-funnel systems
                            designed to systematically grow revenue and client lifetime value.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-[#060D1A] rounded-2xl p-8 border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 opacity-0 fade-in-element shadow-lg"
                                >
                                    <div
                                        className={`w-14 h-14 rounded-xl border flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${s.iconBg}`}
                                    >
                                        <Icon size={26} className={s.iconColor} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                        {s.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{s.description}</p>
                                    <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]/80">
                                        {s.features.map((f, idx) => (
                                            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                <CheckCircle2 size={15} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span>{f}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PROVEN ROADMAP ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Briefcase size={12} />
                            Growth Blueprint
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Our 4-Stage <span className="text-cyan-400">Marketing Strategy</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            A structured scientific methodology designed to eliminate ad spend wastage and scale winners rapidly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {approach.map((a, i) => (
                            <div
                                key={i}
                                className="relative bg-[#060D1A] rounded-2xl p-8 border border-[#1E2E48] hover:border-cyan-500/40 transition-all opacity-0 fade-in-element"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-2xl font-black font-mono text-cyan-400/50">{a.step}</span>
                                    <div className="flex gap-2">
                                        {a.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{a.title}</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">{a.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ RESULTS & TELEMETRY STRIP ═══════════════ */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {resultsStats.map((s, i) => {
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

            {/* ═══════════════ ADVERTISING CHANNELS ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Share2 size={12} />
                            Omnichannel Execution
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Multi-Channel <span className="text-cyan-400">Marketing Expertise</span>
                        </h2>
                        <p className="text-slate-300 text-sm">
                            Reach high-value audiences across search, social, video, and direct conversational channels.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-0 fade-in-element">
                        {channels.map((c, i) => {
                            const Icon = c.icon;
                            return (
                                <div
                                    key={i}
                                    className="bg-[#060D1A] rounded-2xl p-6 text-center border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all group"
                                >
                                    <Icon
                                        size={36}
                                        className={`${c.color} mx-auto mb-3 transition-transform group-hover:scale-125`}
                                        strokeWidth={1.5}
                                    />
                                    <h4 className="font-bold text-white text-sm mb-1">{c.name}</h4>
                                    <p className="text-[11px] text-slate-400 font-mono">{c.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING & PACKAGES ═══════════════ */}
            <section id="packages" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Sparkles size={12} />
                            Growth Retainers
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Predictable <span className="text-cyan-400">Marketing Packages</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            Transparent monthly management fees. Clear deliverables with real-time Looker Studio reporting.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                        {packages.map((pkg, index) => {
                            const numericPrice = Number(pkg.price.replace(/[^0-9]/g, ""));
                            const isPurchasable = numericPrice >= 100 && numericPrice <= 50000;

                            return (
                                <div
                                    key={index}
                                    className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 opacity-0 fade-in-element ${pkg.popular
                                        ? "bg-[#0A1628] border-2 border-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.2)] md:-translate-y-2"
                                        : "bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40"
                                        }`}
                                >
                                    {pkg.popular && (
                                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                                            Recommended
                                        </div>
                                    )}

                                    <div>
                                        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                                            {pkg.subtitle}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                                        <p className="text-slate-300 text-xs leading-relaxed mb-6">{pkg.description}</p>

                                        <div className="mb-6 pb-6 border-b border-[#1E2E48]">
                                            <span className="text-4xl font-extrabold text-white">{pkg.price}</span>
                                            <span className="text-slate-400 text-xs ml-2 font-mono">{pkg.period}</span>
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {pkg.specs.map((item, sIdx) => (
                                                <li key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                    <CheckCircle2 size={16} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {isPurchasable ? (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                addItem({
                                                    id: `digital-marketing-${pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                                                    name: pkg.name,
                                                    price: numericPrice,
                                                    period: pkg.period,
                                                    category: "Growth Retainer",
                                                    description: pkg.description,
                                                })
                                            }
                                            className={`w-full py-3.5 rounded-xl font-semibold text-xs tracking-wide transition-all ${pkg.popular
                                                ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                                                : "bg-[#060D1A] border border-cyan-500/40 hover:bg-cyan-500/10 text-cyan-300"
                                                }`}
                                        >
                                            {pkg.btnText}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full inline-flex items-center justify-center py-3.5 rounded-xl font-semibold text-xs tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30 transition-all"
                                        >
                                            {pkg.btnText}
                                            <ArrowRight size={14} className="ml-1.5" />
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ INDUSTRIES MATRIX ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Building2 size={12} />
                            Industry Vertical Expertise
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Specialized Strategies for <span className="text-cyan-400">Every Sector</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-0 fade-in-element">
                        {industries.map((ind, i) => {
                            const Icon = ind.icon;
                            return (
                                <div
                                    key={i}
                                    className="bg-[#060D1A] rounded-2xl p-6 text-center border border-[#1E2E48] hover:border-cyan-500/40 transition-all group shadow-sm"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform">
                                        <Icon size={24} />
                                    </div>
                                    <h4 className="font-bold text-white text-base mb-2">{ind.title}</h4>
                                    <p className="text-xs text-slate-300 leading-relaxed">{ind.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <MessageCircle size={12} />
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            Digital Marketing <span className="text-cyan-400">Queries</span>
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
                                    className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <p className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-[#1E2E48]/60 pt-4">
                                        {faq.a}
                                    </p>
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
                                Ready to Scale Your <span className="text-cyan-400">Customer Acquisition</span>?
                            </h2>
                            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                                Connect directly with our Lead Performance Media Buyer to audit your existing ad accounts and unlock
                                higher ROAS.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Rocket size={18} />
                                    Claim Free Performance Audit
                                </Link>
                                <a
                                    href="https://wa.me/919257112126?text=Hi%20Haryvion%20Technology,%20I%20would%20like%20to%20discuss%20a%20Digital%20Marketing%20campaign."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-semibold px-8 py-4 rounded-xl transition-all"
                                >
                                    <MessageCircle size={18} />
                                    WhatsApp Direct (+91 92571 12126)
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

export default DigitalMarketing;