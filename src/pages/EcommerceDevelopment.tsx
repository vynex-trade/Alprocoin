import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ShoppingBag,
    Layers,
    Globe,
    Code2,
    Zap,
    Shield,
    Users,
    CheckCircle2,
    ArrowRight,
    ChevronDown,
    Terminal,
    Activity,
    Sparkles,
    Star,
    IndianRupee,
    CreditCard,
    Truck,
    Lock,
    Package,
    MessageCircle,
    Cpu,
    Check,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const EcommerceDevelopment = () => {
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
        { value: "450+", label: "Stores Launched", accent: "text-cyan-400" },
        { value: "< 0.4s", label: "Instant Checkout", accent: "text-emerald-400" },
        { value: "₹50Cr+", label: "GMV Processed", accent: "text-sky-400" },
    ];

    const plans = [
        {
            name: "Starter D2C Store",
            price: "₹29,999",
            period: "+ GST",
            subtitle: "For Emerging Brands & Boutiques",
            description: "High-speed D2C storefront built with WooCommerce or Shopify, configured for instant UPI checkouts.",
            specs: [
                "Up to 100 Catalog Products",
                "Responsive Mobile-First UI/UX",
                "Razorpay / Paytm UPI Integration",
                "Automated WhatsApp Order Alerts",
                "Shiprocket Logistics Sync",
                "30 Days Post-Launch Support",
            ],
            popular: false,
            btnText: "Add to Cart",
        },
        {
            name: "Pro Commerce Engine",
            price: "₹49,999",
            period: "+ GST",
            subtitle: "Most Popular for Scaling Retailers",
            description: "Advanced custom e-commerce solution with dynamic inventory sync, abandoned cart recovery, and CRM.",
            specs: [
                "Up to 1,000 Catalog Products",
                "Custom Liquid / React Storefront",
                "Multi-Gateway (Cards, NetBanking, EMI)",
                "Automated Abandoned Cart Engine",
                "Real-Time Stock & Warehouse Sync",
                "90 Days Priority SLA Maintenance",
            ],
            popular: true,
            btnText: "Add to Cart",
        },
        {
            name: "Custom Headless Suite",
            price: "₹1,19,999",
            period: "Milestone SOW",
            subtitle: "For High-Volume Enterprise Brands",
            description: "Decoupled headless architecture utilizing Next.js 15, Medusa.js/Shopify Hydrogen, and edge CDN rendering.",
            specs: [
                "Unlimited Global Product SKUs",
                "Headless Next.js App Router Storefront",
                "Sub-Second Page Load Guarantee",
                "Custom ERP & SAP API Connectors",
                "Algolia Instant AI Search & Filters",
                "180 Days Dedicated DevOps SLA",
            ],
            popular: false,
            btnText: "Consult Enterprise Lead",
        },
        {
            name: "Multi-Vendor Marketplace",
            price: "₹1,99,999",
            period: "Milestone SOW",
            subtitle: "Amazon / Flipkart Style Platform",
            description: "Full-scale multi-vendor marketplace with automated merchant commission splits, payout wallets, and analytics.",
            specs: [
                "Unlimited Independent Merchant Portals",
                "Automated Commission & Split Escrow",
                "Vendor Payout & Ledger Accounting",
                "Hyperlocal Geo-Delivery Dispatch",
                "Role-Based Master Admin Dashboard",
                "Annual Dedicated Engineering Squad",
            ],
            popular: false,
            btnText: "Consult Enterprise Lead",
        },
    ];

    const services = [
        {
            icon: Globe,
            title: "E Commerce & High-Scale WordPress",
            description:
                "Custom themes, specialized plugins, and sub-second caching designed for high-concurrency WooCommerce deployments.",
            features: [
                "Custom Block Theme Architecture",
                "Database Indexing & Query Tuning",
                "Razorpay / Stripe Native Modules",
                "Automated Batch Product Importers",
            ],
        },
        {
            icon: Layers,
            title: "Shopify & Shopify Plus Engineering",
            description:
                "Bespoke Shopify OS 2.0 Liquid themes, custom private apps, and streamlined checkout extensions for enterprise Plus merchants.",
            features: [
                "Custom Liquid & Webhook Development",
                "Shopify Checkout Extensibility",
                "ERP / Inventory Bi-Directional Sync",
                "Shopify Plus B2B Wholesale Portals",
            ],
        },
        {
            icon: Code2,
            title: "Headless Commerce (Next.js & Medusa)",
            description:
                "Decoupled edge storefronts providing ultimate design freedom, instant navigation, and zero server-side bottlenecks.",
            features: [
                "Next.js App Router Storefronts",
                "Medusa.js / Shopify Hydrogen Core",
                "Tailored One-Click Checkout Flows",
                "Edge-Cached Product Catalogs",
            ],
        },
        {
            icon: Zap,
            title: "Payment Gateway Architecture",
            description:
                "PCI-DSS compliant payment integration supporting tokenized UPI, Credit/Debit cards, Net Banking, EMI, and Wallets.",
            features: [
                "Tokenized UPI Intent & QR Flows",
                "Multi-Gateway Dynamic Routing",
                "International Currency & Stripe",
                "Automated Refund & Webhook Triage",
            ],
        },
        {
            icon: Shield,
            title: "Automated Logistics & Warehousing",
            description:
                "Seamless synchronization with India’s leading 3PL providers, live tracking webhooks, and automated returns management.",
            features: [
                "Shiprocket, Delhivery & Bluedart APIs",
                "Real-Time Multi-Warehouse Tracking",
                "Automated NDR & Return Triage",
                "SMS & WhatsApp Status Updates",
            ],
        },
        {
            icon: Users,
            title: "Multi-Vendor Marketplace Infrastructure",
            description:
                "Robust marketplace platforms with automated vendor onboarding, commission engines, split payments, and vendor analytics.",
            features: [
                "Vendor Self-Serve Portals",
                "Automated Commission Deductions",
                "Merchant Wallet & Payout Ledgers",
                "Aggregated Customer Cart Engine",
            ],
        },
    ];

    const process = [
        {
            step: "01",
            icon: ShoppingBag,
            title: "Architecture & Catalog Blueprint",
            description:
                "We structure SKU hierarchies, taxonomy attributes, payment gateway compliance, and logistical routing rules.",
        },
        {
            step: "02",
            icon: Sparkles,
            title: "Conversion-Centric UI/UX",
            description:
                "Designing high-conversion product detail pages (PDP), frictionless cart drawers, and one-tap checkout funnels.",
        },
        {
            step: "03",
            icon: Code2,
            title: "Full-Stack Build & Integrations",
            description:
                "Theme development, API webhooks, 3PL courier mapping, payment gateways, and automated transaction notifications.",
        },
        {
            step: "04",
            icon: Zap,
            title: "Load Stressing & Scale Launch",
            description:
                "Simulating high flash-sale concurrency, edge cache tuning, SEO indexing, and real-time transaction monitoring.",
        },
    ];

    const techStack = [
        { name: "Next.js 15", category: "Headless UI", icon: "▲" },
        { name: "Shopify Plus", category: "E-Com Platform", icon: "🛍️" },
        { name: "WooCommerce", category: "Open Source", icon: "🌐" },
        { name: "Medusa.js", category: "Headless Engine", icon: "🐙" },
        { name: "Razorpay", category: "Payments", icon: "💳" },
        { name: "Stripe", category: "Global Gateway", icon: "⚡" },
        { name: "PostgreSQL", category: "Database", icon: "🐘" },
        { name: "Redis", category: "Cart Cache", icon: "🔴" },
        { name: "Shiprocket", category: "Logistics API", icon: "📦" },
        { name: "Algolia", category: "Search & Discovery", icon: "🔍" },
        { name: "Tailwind CSS", category: "Styling", icon: "🎨" },
        { name: "AWS Cloud", category: "Infrastructure", icon: "☁️" },
    ];

    const faqs = [
        {
            q: "Which platform should I choose: Shopify, WooCommerce, or Headless Next.js?",
            a: "If you prioritize rapid deployment, zero server maintenance, and seamless app ecosystem integrations, Shopify is ideal. If you require full open-source control, low operational SaaS fees, and deep customization, WooCommerce is excellent. If you run a high-volume brand demanding sub-second page speeds, custom interactive 3D product previews, and zero checkout lag, a Headless Next.js build provides the highest conversion rate.",
        },
        {
            q: "Which payment gateways and checkout options are supported?",
            a: "We integrate all leading Indian and international payment systems, including Razorpay, PayU, Cashfree, Stripe, and Paytm. This includes tokenized one-tap UPI (GPay, PhonePe, Paytm), EMI options, Net Banking across 50+ banks, Buy Now Pay Later (BNPL), and Cash on Delivery (COD) with OTP verification.",
        },
        {
            q: "How do you handle shipping, logistics, and order fulfillment sync?",
            a: "We integrate direct APIs with major shipping aggregators and 3PL partners like Shiprocket, Delhivery, Bluedart, and Pickrr. This enables automated AWB generation, real-time courier rate comparison at checkout, automated pickup dispatch, and live tracking notifications via SMS and WhatsApp.",
        },
        {
            q: "Can the platform handle sudden traffic spikes during flash sales?",
            a: "Yes. Our architectures utilize edge CDN caching (Cloudflare), database read-replicas, Redis distributed cart caching, and auto-scaling compute pods to handle millions of simultaneous SKU lookups and checkout requests with zero downtime.",
        },
        {
            q: "Do I get full administrative control to manage products, orders, and coupons?",
            a: "Yes, 100%. You receive an intuitive master admin dashboard where your team can upload unlimited products, create discount codes, manage customer profiles, generate GST tax invoices, and analyze revenue cohorts.",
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
                                <ShoppingBag size={14} className="text-cyan-400" />
                                High-Throughput E-Commerce &amp; Retail Engines
                            </div>

                            {/* Headings */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 opacity-0 fade-in-element">
                                Architecting <br className="hidden sm:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                                    High-Conversion
                                </span>{" "}
                                E-Commerce
                            </h1>

                            <div className="flex items-center gap-2 mb-6 opacity-0 fade-in-element">
                                <Terminal className="text-cyan-400" size={18} />
                                <span className="text-sm font-mono text-cyan-300/80">
                                    Alprocoin India Pvt Ltd • Shopify, WooCommerce &amp; Headless
                                </span>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6 opacity-0 fade-in-element">
                                {[
                                    "Shopify Plus",
                                    "WooCommerce Pro",
                                    "Headless Next.js",
                                    "Razorpay / UPI",
                                    "Shiprocket 3PL",
                                    "Multi-Vendor",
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
                                From high-growth D2C brands to complex multi-vendor marketplaces, we engineer scalable e-commerce
                                ecosystems starting from <strong className="text-cyan-300">₹29,999</strong> with sub-second page loads,
                                one-tap UPI checkouts, and seamless 3PL fulfillment.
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
                                    Schedule Store Consultation
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols) — Cyber E-Commerce Telemetry Visual */}
                        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center opacity-0 fade-in-element">
                            <div className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20 animate-pulse pointer-events-none" />

                            {/* Floating Top Pill */}
                            <div className="absolute -top-4 -right-2 bg-[#060D1A]/90 border border-emerald-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                    <CreditCard size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        UPI 2.0 Instant Token
                                    </div>
                                    <div className="text-[11px] text-slate-400">0.38s Auth Latency</div>
                                </div>
                            </div>

                            {/* Checkout Telemetry Card Window */}
                            <div className="w-full max-w-md bg-[#060D1A] rounded-2xl border border-[#1E2E48] shadow-[0_0_50px_rgba(56,189,248,0.15)] overflow-hidden z-20">
                                {/* Titlebar */}
                                <div className="bg-[#0A1628] px-4 py-3 border-b border-[#1E2E48] flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#040814] px-3 py-1 rounded-md border border-[#1E2E48] text-[11px] font-mono text-slate-300">
                                        <Lock size={12} className="text-emerald-400" />
                                        https://checkout.haryvion.store
                                    </div>
                                    <div className="w-4" />
                                </div>

                                {/* Simulated Store Telemetry */}
                                <div className="p-5 space-y-4 font-mono text-xs">
                                    <div className="flex items-center justify-between pb-3 border-b border-[#1E2E48]">
                                        <span className="text-cyan-400 font-bold flex items-center gap-2">
                                            <Activity size={14} /> Real-Time Cart Stream
                                        </span>
                                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                                            Live Gateway: Active
                                        </span>
                                    </div>

                                    {/* Cart Item Row */}
                                    <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48] flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                                <Package size={20} />
                                            </div>
                                            <div>
                                                <div className="text-white font-bold text-xs">Cyber Core Edition</div>
                                                <div className="text-slate-400 text-[10px]">SKU: HV-CORE-900</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-cyan-300 font-bold">₹29,999</div>
                                            <div className="text-emerald-400 text-[10px]">In Stock</div>
                                        </div>
                                    </div>

                                    {/* Logistics Status */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px] flex items-center gap-1.5">
                                                <Truck size={12} className="text-sky-400" /> 3PL Dispatch
                                            </div>
                                            <div className="text-slate-100 text-xs font-bold font-mono mt-1">Delhivery Air</div>
                                        </div>
                                        <div className="bg-[#040814] p-3 rounded-xl border border-[#1E2E48]">
                                            <div className="text-slate-400 text-[10px] flex items-center gap-1.5">
                                                <Shield size={12} className="text-emerald-400" /> PCI DSS Level 1
                                            </div>
                                            <div className="text-emerald-400 text-xs font-bold font-mono mt-1">Encrypted</div>
                                        </div>
                                    </div>

                                    {/* One-Tap Checkout Action */}
                                    <div className="pt-2">
                                        <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-center text-xs font-bold text-white shadow-md shadow-cyan-500/30 flex items-center justify-center gap-2">
                                            <Zap size={14} /> Pay via Instant UPI • ₹29,999
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Bottom Pill */}
                            <div className="absolute -bottom-4 -left-2 bg-[#060D1A]/90 border border-cyan-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                    <Cpu size={16} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">Redis Cart Caching</div>
                                    <div className="text-[11px] text-slate-400">Zero Inventory Drift</div>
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
                            Commercial Architectural Verticals
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Comprehensive <span className="text-cyan-400">E-Commerce Solutions</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            At <strong className="text-white">Alprocoin</strong>, we design, engineer, and deploy high-speed
                            e-commerce storefronts built for conversion, automated inventory orchestration, and payment resilience.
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
                            Our Store Delivery <span className="text-cyan-400">Lifecycle</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            From catalog modeling and checkout wireframing to live payment testing and production go-live.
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
                            Frameworks &amp; Commerce APIs
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Technologies <span className="text-cyan-400">We Leverage</span>
                        </h2>
                        <p className="text-slate-300 text-sm">
                            Integrated with the world's most dependable commerce APIs, databases, and payment rails.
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
                            <IndianRupee size={12} />
                            Transparent Development Packages
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            E-Commerce <span className="text-cyan-400">Pricing Tiers</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            Clear upfront estimates in Indian Rupees (INR). Milestone deliverables with complete source code &amp; IP ownership.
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
                                                    id: `ecommerce-dev-${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                                                    name: plan.name,
                                                    price: numericPrice,
                                                    period: plan.period,
                                                    category: "E-Commerce Engineering",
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
                            E-Commerce Development <span className="text-cyan-400">Queries</span>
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
                                <span>Stores Starting at ₹29,999</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                                Ready to Accelerate Your <span className="text-cyan-400">Online GMV</span>?
                            </h2>
                            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                                Connect directly with our Chief E-Commerce Architect to discuss catalog architecture, payment gateways,
                                and milestone delivery schedules.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    Start Your Store Project
                                    <ArrowRight size={18} />
                                </Link>
                                <a
                                    href="https://wa.me/919257112126?text=Hi%20Haryvion%20Technology,%20I%20would%20like%20to%20discuss%20an%20E-Commerce%20Development%20project."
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

export default EcommerceDevelopment;