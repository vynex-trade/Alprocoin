import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Check,
    Star,
    Monitor,
    Globe,
    Code2,
    Zap,
    Layout,
    Search,
    Shield,
    Layers,
    Sparkles,
    Server,
    Cpu,
    ChevronDown,
    MessageCircle,
    Terminal,
    Activity,
    CheckCircle2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const WebDevelopment = () => {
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
        elements.forEach((el, index) =>
            setTimeout(() => observer.observe(el), index * 40)
        );
        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    const heroStats = [
        { value: "350+", label: "Web Deployments", accent: "text-cyan-400" },
        { value: "< 50ms", label: "Edge TTFB Latency", accent: "text-emerald-400" },
        { value: "100/100", label: "Lighthouse Performance", accent: "text-sky-400" },
    ];

    const plans = [
        {
            name: "Starter Web Presence",
            price: "₹14,999",
            period: "+ GST",
            subtitle: "For Startups & Service Portfolios",
            description: "High-speed modern single/multi-page website tailored for rapid brand launch and conversion.",
            specs: [
                "Up to 5 Fully Responsive Pages",
                "React & Tailwind CSS Modern Framework",
                "Semantic SEO & Meta Architecture",
                "Contact & Lead Capture Form Integration",
                "SSL Encryption & Edge CDN Caching",
                "30 Days Post-Deployment Warranty",
            ],
            popular: false,
            btnText: "Add to Cart",
        },
        {
            name: "Corporate Portal",
            price: "₹34,999",
            period: "+ GST",
            subtitle: "Most Popular for Growing Companies",
            description: "Enterprise corporate site with headless CMS, dynamic blog, and high-performance lead pipelines.",
            specs: [
                "Up to 15 High-Fidelity Responsive Pages",
                "Next.js 15 SSR / Static Site Engine",
                "Headless CMS (Strapi / Sanity / WordPress)",
                "Core Web Vitals 95+ Guarantee",
                "Custom Animated UI & Micro-interactions",
                "90 Days Priority Engineering Support",
            ],
            popular: true,
            btnText: "Add to Cart",
        },
        {
            name: "Full-Stack Web App",
            price: "₹49,999",
            period: "+ GST",
            subtitle: "For Dynamic SaaS & Digital Portals",
            description: "Custom web application with authenticated dashboards, database backends, and role permissions.",
            specs: [
                "Custom Interactive SaaS Dashboard",
                "Secure User Auth (OAuth, JWT, 2FA)",
                "REST & GraphQL Microservices Architecture",
                "PostgreSQL / MongoDB Cloud Integration",
                "Stripe / Razorpay Payment Webhooks",
                "180 Days Stabilization SLA",
            ],
            popular: false,
            btnText: "Add to Cart",
        },
        {
            name: "Enterprise Architecture",
            price: "Custom",
            period: "Milestone SOW",
            subtitle: "For High-Concurrency Platforms",
            description: "Distributed cloud applications built for millions of concurrent users with zero-downtime SLA.",
            specs: [
                "Decoupled Microservices & Kubernetes Pods",
                "Multi-Region Edge Caching (Cloudflare/AWS)",
                "Zero-Trust SAML/SSO Security Vault",
                "Custom Automated CI/CD Deployment Pipelines",
                "24/7 Dedicated L3 DevOps & SLA Guarantee",
                "Dedicated Engineering Squad & Lead Architect",
            ],
            popular: false,
            btnText: "Consult Enterprise Lead",
        },
    ];

    const services = [
        {
            icon: Layout,
            title: "Bespoke UI/UX Web Design",
            description:
                "Unique, high-conversion visual design systems engineered from scratch in Figma. Zero cookie-cutter templates.",
            features: [
                "Tailored Design Tokens & Systems",
                "Interactive Click-Through Prototypes",
                "WCAG 2.1 Accessible & High Contrast",
                "Mobile-First Responsive Layouts",
            ],
        },
        {
            icon: Monitor,
            title: "Next.js & React SPA Engineering",
            description:
                "Ultra-fast web platforms leveraging Next.js App Router, Server Components, and sub-second client transitions.",
            features: [
                "Server-Side Rendering (SSR) & SSG",
                "React 19 Concurrent Features",
                "Zero Layout Shift (CLS < 0.05)",
                "Granular Code Splitting",
            ],
        },
        {
            icon: Code2,
            title: "Headless CMS & Content Hubs",
            description:
                "Empower your marketing squad to publish dynamic content instantly with decoupled CMS architectures.",
            features: [
                "Strapi, Sanity & Headless WordPress",
                "Automated Content Cache Purging",
                "Role-Based Editorial Workflows",
                "Multi-Language Localization",
            ],
        },
        {
            icon: Zap,
            title: "Core Web Vitals Optimization",
            description:
                "Accelerate conversion rates with sub-50ms Time To First Byte (TTFB) and 99+ Google Lighthouse scores.",
            features: [
                "Lighthouse 95+ Audit Guarantee",
                "Lossless AVIF / WebP Asset Pipeline",
                "Edge Compute Caching & CDNs",
                "Critical CSS Inline Injection",
            ],
        },
        {
            icon: Search,
            title: "Technical SEO & Semantic Data",
            description:
                "Structured JSON-LD schema, automated XML sitemaps, and canonical resolution for dominant search indexing.",
            features: [
                "Rich Snippets & JSON-LD Schemas",
                "Automated OpenGraph Social Previews",
                "Dynamic XML Sitemaps & Robots.txt",
                "Crawl Budget Optimization",
            ],
        },
        {
            icon: Globe,
            title: "Enterprise SaaS & Client Portals",
            description:
                "Mission-critical portals with secure token authentication, encrypted databases, and real-time dashboards.",
            features: [
                "OAuth2, SAML & Biometric Auth",
                "Role-Based Access Control (RBAC)",
                "Real-Time WebSocket Streams",
                "End-to-End Encrypted Storage",
            ],
        },
    ];

    const process = [
        {
            step: "01",
            icon: Search,
            title: "Architecture & Discovery",
            description:
                "We dissect your target audience, commercial objectives, and technical constraints to draft comprehensive blueprints.",
        },
        {
            step: "02",
            icon: Layout,
            title: "Figma UI/UX Prototyping",
            description:
                "Pixel-precise design systems and interactive prototypes validated before a single line of production code is written.",
        },
        {
            step: "03",
            icon: Code2,
            title: "Sprint Engineering & QA",
            description:
                "Clean, test-driven TypeScript development with automated linting, unit testing, and cross-browser regression audits.",
        },
        {
            step: "04",
            icon: Zap,
            title: "Edge Deploy & Zero-Downtime",
            description:
                "Global CDN distribution, DNS configuration, SSL handshake optimization, and 24/7 post-launch monitoring.",
        },
    ];

    const techStack = [
        { name: "Next.js 15", category: "Framework", icon: "▲" },
        { name: "React 19", category: "Library", icon: "⚛️" },
        { name: "TypeScript", category: "Language", icon: "📘" },
        { name: "Tailwind CSS", category: "Styling", icon: "🎨" },
        { name: "Node.js", category: "Backend", icon: "🟢" },
        { name: "PostgreSQL", category: "Database", icon: "🐘" },
        { name: "GraphQL", category: "API Layer", icon: "⚡" },
        { name: "Redis Cache", category: "In-Memory", icon: "🔴" },
        { name: "Docker", category: "DevOps", icon: "🐳" },
        { name: "AWS Cloud", category: "Infrastructure", icon: "☁️" },
        { name: "Cloudflare", category: "Edge CDN", icon: "🛡️" },
        { name: "Strapi CMS", category: "Headless CMS", icon: "🚀" },
    ];

    const faqs = [
        {
            q: "What technologies do you use for building web applications?",
            a: "Our core engineering stack is centered around modern standards: Next.js (SSR & SSG), React, TypeScript, and Tailwind CSS on the frontend. On the backend, we implement Node.js, Go, or Python microservices paired with PostgreSQL, MongoDB, or Redis, deployed to edge cloud networks like AWS and Cloudflare.",
        },
        {
            q: "How do you guarantee high performance and Google Core Web Vitals scores?",
            a: "We engineer websites with a zero-bloat philosophy: utilizing Server Components, automatic font & image optimization (AVIF/WebP), critical CSS extraction, edge caching, and strict bundle size budgeting. This ensures sub-second load times and 90+ Core Web Vitals benchmarks across mobile and desktop.",
        },
        {
            q: "Can my team update site content without coding knowledge?",
            a: "Yes. For content-heavy platforms, we integrate modern headless CMS solutions (like Strapi, Sanity, or WordPress REST API). Your marketing team gets an intuitive visual dashboard to create pages, write blog posts, and upload assets without touching source code.",
        },
        {
            q: "Do I get full ownership of the source code and IP?",
            a: "Absolutely. 100% of the intellectual property, Git repositories, Figma design files, and deployment configurations are transferred to your company upon project milestone completion.",
        },
        {
            q: "How long does a web development project typically take?",
            a: "Starter web portals are typically completed and launched within 2–3 weeks. Multi-featured corporate platforms take 4–6 weeks, while complex full-stack web applications or SaaS portals take 8–12 weeks across bi-weekly agile sprint milestones.",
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
                {/* Ambient Grid & Glow */}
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
                                Full-Stack Web Engineering
                            </div>

                            {/* Headings */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 opacity-0 fade-in-element">
                                Engineering <br className="hidden sm:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                                    Ultra-Fast, Scalable
                                </span>{" "}
                                Web Platforms
                            </h1>

                            <div className="flex items-center gap-2 mb-6 opacity-0 fade-in-element">
                                <Terminal className="text-cyan-400" size={18} />
                                <span className="text-sm font-mono text-cyan-300/80">
                                    Alprocoin India Pvt Ltd • Next.js & Edge Architectures
                                </span>
                            </div>

                            {/* Tech Tags */}
                            <div className="flex flex-wrap gap-2 mb-6 opacity-0 fade-in-element">
                                {[
                                    "Next.js 15 SSR",
                                    "React 19",
                                    "TypeScript",
                                    "Tailwind CSS",
                                    "Edge CDN Caching",
                                    "Core Web Vitals 99+",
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
                                From high-conversion corporate web platforms to complex distributed SaaS portals, we engineer
                                lightning-fast digital experiences starting from <strong className="text-cyan-300">₹14,999</strong> with
                                guaranteed sub-50ms latency and 99.9% uptime.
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
                                <a
                                    href="#pricing"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
                                >
                                    Explore Pricing Packages
                                    <ArrowRight size={18} />
                                </a>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] text-slate-100 font-semibold px-7 py-3.5 rounded-xl transition-all"
                                >
                                    <Globe size={18} className="text-cyan-400" />
                                    Request Free Technical Audit
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols) — Cyber Browser Telemetry Preview */}
                        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center opacity-0 fade-in-element">
                            <div className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20 animate-pulse pointer-events-none" />

                            {/* Floating Top Pill */}
                            <div className="absolute -top-4 -right-2 bg-[#060D1A]/90 border border-emerald-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                    <Zap size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        Lighthouse: 100 / 100
                                    </div>
                                    <div className="text-[11px] text-slate-400">Core Web Vitals Pass</div>
                                </div>
                            </div>

                            {/* Browser Mockup Window */}
                            <div className="w-full max-w-md bg-[#060D1A] rounded-2xl border border-[#1E2E48] shadow-[0_0_50px_rgba(56,189,248,0.15)] overflow-hidden z-20">
                                {/* Browser Titlebar */}
                                <div className="bg-[#0A1628] px-4 py-3 border-b border-[#1E2E48] flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#040814] px-3 py-1 rounded-md border border-[#1E2E48] text-[11px] font-mono text-slate-300">
                                        <Shield size={12} className="text-emerald-400" />
                                        https://app.haryvion.com
                                    </div>
                                    <div className="w-4" />
                                </div>

                                {/* Browser Content Simulated View */}
                                <div className="p-5 space-y-4 font-mono text-xs">
                                    <div className="flex items-center justify-between pb-3 border-b border-[#1E2E48]">
                                        <span className="text-cyan-400 font-bold flex items-center gap-2">
                                            <Activity size={14} /> Edge Telemetry Hub
                                        </span>
                                        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded">
                                            SSR: Active
                                        </span>
                                    </div>

                                    {/* Metrics Tiles */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">First Contentful Paint</div>
                                            <div className="text-emerald-400 text-sm font-bold font-mono mt-1">0.38s</div>
                                        </div>
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px]">Time to Interactive</div>
                                            <div className="text-cyan-400 text-sm font-bold font-mono mt-1">0.62s</div>
                                        </div>
                                    </div>

                                    {/* Code Snippet */}
                                    <div className="bg-[#030712] p-3.5 rounded-xl border border-[#1E2E48] text-slate-300 space-y-1">
                                        <div className="text-slate-400">// Next.js 15 Server Action Pipeline</div>
                                        <div>
                                            <span className="text-purple-400">export async function</span>{" "}
                                            <span className="text-blue-400">renderEdge</span>() &#123;
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-cyan-300">const</span> res ={" "}
                                            <span className="text-purple-400">await</span> fetch(cache, &#123;{" "}
                                            <span className="text-amber-300">revalidate</span>: 60 &#125;);
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-purple-400">return</span> res.json();
                                        </div>
                                        <div>&#125;</div>
                                    </div>

                                    {/* Latency Bar */}
                                    <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48] space-y-1.5">
                                        <div className="flex justify-between text-[11px]">
                                            <span className="text-slate-400">Global Cloudflare Edge</span>
                                            <span className="text-emerald-400 font-bold">24ms avg</span>
                                        </div>
                                        <div className="w-full bg-[#060D1A] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full w-[95%]" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Bottom Pill */}
                            <div className="absolute -bottom-4 -left-2 bg-[#060D1A]/90 border border-cyan-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                    <Server size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">Zero Cloud Lock-In</div>
                                    <div className="text-[11px] text-slate-400">AWS / Vercel / Docker Ready</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ SERVICES / WHAT WE BUILD ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Sparkles size={12} />
                            Full-Lifecycle Engineering
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            What We <span className="text-cyan-400">Architect &amp; Build</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            From dynamic high-converting corporate sites to multi-tenant SaaS dashboards, we build robust web
                            ecosystems engineered for maximum conversion, top search visibility, and flawless scalability.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative bg-[#060D1A] rounded-2xl p-8 border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 opacity-0 fade-in-element shadow-lg"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 transition-transform">
                                        <Icon size={26} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{service.description}</p>
                                    <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]/80">
                                        {service.features.map((feature, fIndex) => (
                                            <div key={fIndex} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                <CheckCircle2 size={15} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PROCESS / ROADMAP ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Zap size={12} />
                            Sprint Roadmap
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Our Web Development <span className="text-cyan-400">Lifecycle</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            A structured agile methodology with bi-weekly demo staging links and transparent Git repository commits.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {process.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={index}
                                    className="relative bg-[#060D1A] rounded-2xl p-7 border border-[#1E2E48] hover:border-cyan-500/40 transition-all opacity-0 fade-in-element"
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-2xl font-black font-mono text-cyan-400/50">{step.step}</span>
                                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                            <Icon size={20} />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{step.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ TECH STACK MATRIX ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Layers size={12} />
                            Frameworks &amp; Protocols
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Technologies <span className="text-cyan-400">We Leverage</span>
                        </h2>
                        <p className="text-slate-300 text-sm">
                            Battle-tested frameworks chosen for type safety, sub-second render speeds, and cloud-native resilience.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 opacity-0 fade-in-element">
                        {techStack.map((tech, index) => (
                            <div
                                key={index}
                                className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all group"
                            >
                                <span className="text-2xl mb-2 transition-transform group-hover:scale-125">{tech.icon}</span>
                                <span className="text-xs font-bold text-white">{tech.name}</span>
                                <span className="text-[10px] text-cyan-300/80 font-mono mt-0.5">{tech.category}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING PACKAGES ═══════════════ */}
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Star size={12} />
                            Transparent Development Tiers
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Web Development <span className="text-cyan-400">Pricing</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            Transparent upfront quotes in Indian Rupees (INR). Milestone-based deliverables with 100% IP handover.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                        {plans.map((plan, index) => {
                            const numericPrice = Number(plan.price.replace(/[^0-9]/g, ""));
                            const isPurchasable = numericPrice >= 100 && numericPrice <= 50000;

                            return (
                                <div
                                    key={index}
                                    className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 opacity-0 fade-in-element ${plan.popular
                                        ? "bg-[#0A1628] border-2 border-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.2)] lg:-translate-y-2"
                                        : "bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40"
                                        }`}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                                            Most Popular
                                        </div>
                                    )}

                                    <div>
                                        <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-1">
                                            {plan.subtitle}
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                        <p className="text-slate-300 text-xs leading-relaxed mb-5">{plan.description}</p>

                                        <div className="mb-6 pb-6 border-b border-[#1E2E48]">
                                            <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                                            <span className="text-slate-400 text-xs ml-1.5 font-mono">{plan.period}</span>
                                        </div>

                                        <div className="space-y-3 mb-8">
                                            {plan.specs.map((spec, sIndex) => (
                                                <div key={sIndex} className="flex items-start gap-2 text-xs text-slate-300">
                                                    <CheckCircle2 size={15} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                    <span>{spec}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {isPurchasable ? (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                addItem({
                                                    id: `web-dev-${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                                                    name: plan.name,
                                                    price: numericPrice,
                                                    period: plan.period,
                                                    category: "Web Engineering",
                                                    description: plan.description,
                                                })
                                            }
                                            className={`w-full py-3.5 rounded-xl font-semibold text-xs tracking-wide transition-all ${plan.popular
                                                ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                                                : "bg-[#060D1A] border border-cyan-500/40 hover:bg-cyan-500/10 text-cyan-300"
                                                }`}
                                        >
                                            {plan.btnText}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full inline-flex items-center justify-center py-3.5 rounded-xl font-semibold text-xs tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30 transition-all"
                                        >
                                            {plan.btnText}
                                            <ArrowRight size={14} className="ml-1.5" />
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <p className="text-center text-xs text-slate-400 mt-8 font-mono opacity-0 fade-in-element">
                        All prices in INR. GST extra as applicable. Statutory invoice provided with registered GSTIN.
                    </p>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Globe size={12} />
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            Web Development <span className="text-cyan-400">Queries</span>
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

            {/* ═══════════════ BOTTOM CTA ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#060D1A] to-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-5xl mx-auto">
                    <div className="relative rounded-3xl p-10 sm:p-16 text-center overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] shadow-[0_0_60px_rgba(56,189,248,0.15)] opacity-0 fade-in-element">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 px-4 py-2 rounded-full text-cyan-300 text-xs font-semibold mb-6">
                                <Star size={14} className="text-cyan-400" />
                                <span>Web Packages Starting at ₹14,999</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                                Ready to Build Your <span className="text-cyan-400">Digital Flagship</span>?
                            </h2>
                            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                                Let's architect a high-speed, secure, and conversion-focused web presence tailored for your business
                                expansion.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    Start Your Project
                                    <ArrowRight size={18} />
                                </Link>
                                <a
                                    href="https://wa.me/919257112126?text=Hi%20Haryvion%20Technology,%20I%20would%20like%20to%20discuss%20a%20Web%20Development%20project."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-semibold px-8 py-4 rounded-xl transition-all"
                                >
                                    <MessageCircle size={18} />
                                    WhatsApp Us (+91 92571 12126)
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

export default WebDevelopment;