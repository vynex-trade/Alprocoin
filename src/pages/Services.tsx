import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    Smartphone,
    Globe,
    ShoppingCart,
    Code2,
    Cpu,
    TrendingUp,
    MessageSquare,
    PhoneCall,
    Megaphone,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    ShieldCheck,
    Zap,
    Server,
    Layers,
    ChevronRight,
    Clock,
    Send,
    Building2,
    BarChart3,
    Bot,
    Radio,
    Headphones,
    Check,
    ExternalLink
} from 'lucide-react';

interface ServiceDetail {
    id: string;
    name: string;
    tagline: string;
    icon: React.ElementType;
    description: string;
    highlights: string[];
    capabilities: {
        title: string;
        desc: string;
        metrics: string;
    }[];
    techStack: string[];
    timeline: string;
    pricingTier: string;
    useCases: string[];
}

const servicesData: ServiceDetail[] = [
    {
        id: "mobile-app-dev",
        name: "Mobile App Dev",
        tagline: "High-Performance Native & Cross-Platform Mobile Systems",
        icon: Smartphone,
        description: "We engineer resilient, sub-second response mobile applications for iOS and Android. From real-time fintech wallets to offline-first enterprise field telemetry, our mobile engineering incorporates reactive local storage, biometric security, and native device APIs.",
        highlights: [
            "Native iOS (Swift) & Android (Kotlin) development",
            "Cross-platform Flutter & React Native architectures",
            "Offline-first sync with SQLite & WatermelonDB",
            "Biometric authentication (FaceID, Fingerprint) & hardware encryption",
            "CI/CD automated store deployment & crash analytics"
        ],
        capabilities: [
            { title: "Fintech & Wallets", desc: "Sub-millisecond UPI and multi-currency mobile ledger transactions.", metrics: "<800ms TTI" },
            { title: "On-Demand Logistics", desc: "Live GPS fleet tracking with background battery-optimized telemetry.", metrics: "99.98% Accuracy" },
            { title: "Enterprise Field Apps", desc: "Offline-first inventory and field workforce sync pipelines.", metrics: "Zero Data Loss" },
            { title: "Consumer Social Apps", desc: "Low-latency WebRTC audio/video and WebSockets real-time feeds.", metrics: "<50ms Latency" }
        ],
        techStack: ["Flutter", "React Native", "Swift", "Kotlin", "SQLite", "Firebase", "WebRTC", "Fastlane"],
        timeline: "4 – 10 Weeks",
        pricingTier: "Milestone / Dedicated Pod",
        useCases: ["Digital Banking", "E-Commerce Apps", "Healthcare Tele-consult", "Fleet Dispatch"]
    },
    {
        id: "web-development",
        name: "Web Development",
        tagline: "Scalable Full-Stack Web Platforms & Microservices",
        icon: Globe,
        description: "Custom enterprise web applications built with Next.js, React, Node.js, and high-concurrency microservices. We architect edge-cached, zero-downtime platforms designed to support millions of concurrent sessions with sub-second PageSpeed scores.",
        highlights: [
            "Server-Side Rendered (SSR) & Static Next.js architectures",
            "Distributed microservices with gRPC & GraphQL APIs",
            "Edge caching via Cloudflare Workers & multi-region CDNs",
            "Automated unit, integration, and End-to-End Cypress suites",
            "Zero-downtime Kubernetes rolling deployment pipelines"
        ],
        capabilities: [
            { title: "Enterprise SaaS Platforms", desc: "Multi-tenant architecture with isolated database sharding.", metrics: "20,000+ TPS" },
            { title: "Real-time Portals", desc: "Event-driven WebSocket dashboards with instant state synchronization.", metrics: "Sub-100ms Sync" },
            { title: "B2B Supply Chain Hubs", desc: "Automated purchase order workflows and vendor integration.", metrics: "100% Audit Log" },
            { title: "Interactive Web Apps", desc: "High-density data visualization charts and spatial interfaces.", metrics: "60 FPS Renders" }
        ],
        techStack: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Redis", "Docker", "AWS"],
        timeline: "3 – 8 Weeks",
        pricingTier: "Fixed Milestone / Retainer",
        useCases: ["Custom SaaS", "Client Dashboards", "ERP Web Portals", "Fintech Admin Consoles"]
    },
    {
        id: "ecommerce-solution",
        name: "Ecommerce Solution",
        tagline: "Headless Commerce, Multi-Vendor Marketplaces & Instant Checkout",
        icon: ShoppingCart,
        description: "Enterprise e-commerce engineering designed for high conversion and fault-tolerant flash sales. We build headless commerce backends, multi-vendor commission engines, and unified omnichannel inventory synchronizers.",
        highlights: [
            "Headless Shopify, MedusaJS, and custom React/Next.js store engines",
            "Multi-vendor marketplace portals with automated vendor settlement",
            "Sub-second checkout pipelines with UPI, Cards, NetBanking & Wallets",
            "Real-time ERP inventory syncing & automated warehouse dispatch",
            "AI-driven personalization & predictive product recommendations"
        ],
        capabilities: [
            { title: "High-Volume Flash Sales", desc: "Concurrency handling with Redis queueing during peak marketing spikes.", metrics: "Zero Checkout Drops" },
            { title: "Omnichannel Logistics", desc: "Automated courier allocation via Shiprocket, Delhivery, and Bluedart.", metrics: "Automated AWB" },
            { title: "B2B Wholesale Portals", desc: "Tiered wholesale pricing, credit limits, and automated GST billing.", metrics: "Instant E-Invoicing" },
            { title: "Multi-Currency Engines", desc: "Geo-targeted pricing, automated currency hedging, and global tax compliance.", metrics: "120+ Currencies" }
        ],
        techStack: ["Shopify Plus", "MedusaJS", "WooCommerce", "Next.js Commerce", "Razorpay", "Stripe", "PostgreSQL", "Algolia"],
        timeline: "4 – 12 Weeks",
        pricingTier: "Turnkey Project",
        useCases: ["D2C Brands", "B2B Wholesale Portals", "Multi-Vendor Marketplaces", "Subscription Commerce"]
    },
    {
        id: "software-dev",
        name: "Software Dev",
        tagline: "Custom Enterprise Software, ERP/CRM & Digital Infrastructure",
        icon: Code2,
        description: "Tailor-made software systems engineered to solve complex operational bottlenecks. We replace legacy, fragmented spreadsheets with centralized ERPs, automated workflow engines, and deterministic business intelligence dashboards.",
        highlights: [
            "Modular ERP & CRM platforms tailored to exact business workflows",
            "Legacy software modernization & secure cloud migration",
            "Role-Based Access Control (RBAC) & granular security auditing",
            "Automated document processing pipelines with OCR & AI parsing",
            "Sub-minute database failover and automated automated backup telemetry"
        ],
        capabilities: [
            { title: "Enterprise Workflow Automation", desc: "Eliminating manual data entry with deterministic event queues.", metrics: "70% OpEx Reduction" },
            { title: "Core Banking & NBFC Suites", desc: "Loan origination, EMI amortisation, and CIBIL API integrations.", metrics: "RBI Compliant" },
            { title: "Inventory & POS Systems", desc: "Barcode-enabled multi-location warehouse tracking and reconciliation.", metrics: "Real-Time Sync" },
            { title: "Custom Telemetry Portals", desc: "Live operational telemetry with executive KPI forecasting.", metrics: "Instant Reports" }
        ],
        techStack: ["Python", "Java / Spring Boot", "Node.js", "C# / .NET", "PostgreSQL", "Kafka", "Kubernetes", "GraphQL"],
        timeline: "6 – 16 Weeks",
        pricingTier: "Enterprise Contract",
        useCases: ["Healthcare Systems", "NBFC / Lending ERP", "Supply Chain Command", "HRMS Portals"]
    },
    {
        id: "blockchain-dev",
        name: "Blockchain Dev",
        tagline: "Smart Contracts, Web3 DApps, Tokenomics & Decentralized Ledgers",
        icon: Cpu,
        description: "Secure, audited Web3 and distributed ledger engineering. We build tamper-proof smart contracts, decentralized finance (DeFi) protocols, cross-border settlement channels, and private enterprise ledgers with zero security vulnerabilities.",
        highlights: [
            "EVM & Solana smart contract engineering with formal verification",
            "Decentralized application (DApp) frontends with Web3.js & Ethers.js",
            "Private enterprise ledgers using Hyperledger Fabric & Polygon CDK",
            "Automated smart contract auditing & reentrancy attack mitigation",
            "Cross-chain asset bridging & decentralized identity (DID) pipelines"
        ],
        capabilities: [
            { title: "Fintech Settlement Rails", desc: "Instant low-fee cross-border payments with algorithmic stablecoin settlements.", metrics: "<3s Finality" },
            { title: "Supply Chain Provenance", desc: "Immutable batch tracking from farm/factory to end-consumer checkout.", metrics: "100% Anti-Counterfeit" },
            { title: "Tokenized Real-World Assets", desc: "Fractionalized asset ownership compliant with regulatory frameworks.", metrics: "Smart Escrow" },
            { title: "Custom Smart Contracts", desc: "Formally audited Solidity and Rust programs with zero vulnerability track record.", metrics: "$0 Exploit History" }
        ],
        techStack: ["Solidity", "Rust", "Ethereum", "Polygon", "Solana", "Hyperledger", "Hardhat", "IPFS", "The Graph"],
        timeline: "4 – 12 Weeks",
        pricingTier: "Milestone / Custom Scope",
        useCases: ["DeFi Protocols", "Supply Chain Tracking", "Loyalty Rewards Token", "Decentralized Escrow"]
    },
    {
        id: "digital-marketing",
        name: "Digital Marketing",
        tagline: "Data-Driven Performance Marketing, SEO & Revenue Acceleration",
        icon: TrendingUp,
        description: "ROI-centric customer acquisition and funnel optimization. We combine technical search engine optimization (SEO), high-converting paid search/social advertising, and programmatic retargeting to maximize enterprise Customer Lifetime Value (LTV).",
        highlights: [
            "Technical, On-Page & programmatic enterprise SEO optimization",
            "High-ROAS Google Ads, Meta Ads & LinkedIn B2B campaign management",
            "Conversion Rate Optimization (CRO) with A/B heat-map experiments",
            "Automated lead nurturing funnels via WhatsApp & Email triggers",
            "Custom multi-touch attribution dashboards with Google Analytics 4"
        ],
        capabilities: [
            { title: "B2B Lead Generation", desc: "Hyper-targeted account-based marketing (ABM) for high-ticket contracts.", metrics: "4.8x ROAS" },
            { title: "Organic Search Authority", desc: "First-page ranking strategy for competitive commercial fintech keywords.", metrics: "+320% Organic Traffic" },
            { title: "App Install Scaling", desc: "Cost-efficient Google UAC and Apple Search Ads for rapid user acquisition.", metrics: "< ₹12 CPI" },
            { title: "Retargeting Engines", desc: "Dynamic product remarketing to recapture abandoned checkout carts.", metrics: "35% Cart Recovery" }
        ],
        techStack: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "SEMrush", "GA4", "Hotjar", "HubSpot", "Zapier"],
        timeline: "Monthly Retainer",
        pricingTier: "Growth / Enterprise Tier",
        useCases: ["Fintech User Growth", "D2C Brand Scaling", "B2B Tech Lead Generation", "App Acquisition"]
    },
    {
        id: "bulk-sms",
        name: "Bulk SMS",
        tagline: "High-Throughput DLT-Compliant Transactional & OTP Gateway",
        icon: MessageSquare,
        description: "Enterprise-grade SMS delivery infrastructure operating over direct SMPP operator routes. Ensure sub-3-second OTP verification, regulatory DLT compliance, and high-volume promotional broadcast delivery with real-time delivery telemetry.",
        highlights: [
            "Ultra-low latency OTP delivery routes with 99.98% SLA",
            "Seamless DLT registration support (TRAI regulatory compliance)",
            "High-throughput SMPP & REST API integrations (50,000+ SMS/sec)",
            "Dynamic sender ID routing across Airtel, Jio, and Vodafone-Idea gateways",
            "Real-time webhook delivery receipts (DLR) and failure failover logic"
        ],
        capabilities: [
            { title: "Mission-Critical OTPs", desc: "Dedicated priority carrier routing for instant user authentication.", metrics: "<2.4s Avg Delivery" },
            { title: "Promotional Broadcasts", desc: "High-speed multi-operator blast engines with smart scheduling.", metrics: "50k SMS/sec" },
            { title: "2-Way SMS & Shortcodes", desc: "Interactive customer polling, keyword opt-ins, and automated replies.", metrics: "Instant Webhooks" },
            { title: "DLT Template Engine", desc: "Automated entity & header verification compliant with Indian telecom norms.", metrics: "100% Compliant" }
        ],
        techStack: ["Direct SMPP", "HTTP REST API", "DLT Header Routing", "Kafka Message Bus", "Redis Queues", "Webhook Push"],
        timeline: "Instant API Setup (<24 Hours)",
        pricingTier: "Pay-As-You-Go / Volume Bundles",
        useCases: ["Banking OTP Alerts", "E-Commerce Dispatch SMS", "Marketing Broadcasts", "Service Reminders"]
    },
    {
        id: "toll-free-ivr",
        name: "Toll Free / IVR",
        tagline: "Cloud Telephony, Multi-Level Voice IVR & 1800 Virtual Numbers",
        icon: PhoneCall,
        description: "Intelligent cloud-hosted voice telephony and interactive voice response (IVR) systems. Route incoming customer calls across distributed support agents, record calls for compliance, and provide seamless 1800 toll-free connectivity.",
        highlights: [
            "Custom 1800 Toll-Free numbers & Virtual Landline connections",
            "Multi-level interactive voice response (IVR) with speech synthesis",
            "Dynamic call routing based on agent availability and customer language",
            "Instant CRM call logging, audio recordings & sentiment telemetry",
            "Click-to-Call API integrations for web and mobile dashboards"
        ],
        capabilities: [
            { title: "24/7 Virtual Receptionist", desc: "Automated business hours routing and call queue management.", metrics: "Zero Call Drops" },
            { title: "CRM Sync & Lead Capture", desc: "Instant sync with LeadSquared, Zoho, and Salesforce upon call completion.", metrics: "Instant Lead Creation" },
            { title: "Automated Voice OTPs", desc: "Text-to-speech fallback calls when SMS delivery is delayed.", metrics: "99.99% Reach" },
            { title: "Agent Performance Analytics", desc: "Live call monitoring, talk-time leaderboards, and quality scoring.", metrics: "Complete Audio Logs" }
        ],
        techStack: ["Cloud PBX", "SIP Trunking", "WebRTC Voice", "TTS Engines", "Twilio / Exotel APIs", "Node.js Webhooks"],
        timeline: "24 – 48 Hours Activation",
        pricingTier: "Monthly Subscription + Call Minutes",
        useCases: ["Customer Support Hotlines", "Lead Qualification IVR", "Order Confirmation Calls", "Emergency Dispatch"]
    },
    {
        id: "online-promotion",
        name: "Online Promotion",
        tagline: "Digital PR, Influencer Campaigns & Brand Authority Building",
        icon: Megaphone,
        description: "Comprehensive digital reputation management, media wire syndication, and high-impact influencer marketing. We position your brand as a market leader across tier-1 news publications and viral digital communities.",
        highlights: [
            "Guaranteed press release syndication on national & international media",
            "Vetted tech, fintech, and lifestyle influencer partnership management",
            "Online Reputation Management (ORM) & positive review acceleration",
            "Viral social campaign strategy for product launches and funding rounds",
            "Programmatic digital billboard and high-impact display network buying"
        ],
        capabilities: [
            { title: "National Media Wire PR", desc: "Featured editorial coverage on leading tech and financial portals.", metrics: "150+ News Outlets" },
            { title: "Influencer Campaign RoI", desc: "Data-vetted creators with authentic audience engagement metrics.", metrics: "High Brand Lift" },
            { title: "Brand Reputation Shield", desc: "Proactive search engine ORM suppressing negative mentions.", metrics: "Top 10 Google Control" },
            { title: "Product Launch Hype", desc: "Multi-channel coordinated blitz campaigns for rapid initial traction.", metrics: "Viral Reach" }
        ],
        techStack: ["PR Newswire", "Brand24", "BuzzSumo", "Sprout Social", "Influencer CRM", "Google News Indexing"],
        timeline: "Campaign Based / Monthly PR Retainer",
        pricingTier: "Campaign Package",
        useCases: ["Startup Funding Launches", "Product Unveiling", "Brand Defense & ORM", "Executive Branding"]
    }
];

const ServicesPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');

    const [activeServiceId, setActiveServiceId] = useState<string>(
        categoryParam && servicesData.some(s => s.id === categoryParam)
            ? categoryParam
            : servicesData[0].id
    );

    const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
    const [estimateScope, setEstimateScope] = useState('Standard MVP');
    const [estimateTimeline, setEstimateTimeline] = useState('4-6 Weeks');

    useEffect(() => {
        if (categoryParam && servicesData.some(s => s.id === categoryParam)) {
            setActiveServiceId(categoryParam);
        }
    }, [categoryParam]);

    const activeService = servicesData.find(s => s.id === activeServiceId) || servicesData[0];
    const ActiveIcon = activeService.icon;

    const handleSelectService = (id: string) => {
        setActiveServiceId(id);
        setSearchParams({ category: id });
        window.scrollTo({ top: 380, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
            {/* 1. Navbar */}
            <Navbar />

            <main className="flex-grow pt-28 pb-20">
                {/* Background Ambient Glows */}
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                    <div className="absolute top-20 left-1/4 w-[550px] h-[550px] bg-cyan-500/5 blur-[150px] rounded-full" />
                    <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-blue-600/5 blur-[160px] rounded-full" />
                </div>

                {/* 2. Hero Section */}
                <section className="relative z-10 container mx-auto px-6 mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Haryvion Engineering & Digital Services</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight max-w-4xl mx-auto"
                    >
                        Technology Services Engineered to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                            Move You Forward
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10"
                    >
                        End-to-end digital solutions spanning custom mobile & web applications, scalable software architectures, Web3 smart contracts, high-throughput telecom gateways, and growth marketing.
                    </motion.p>

                    {/* Quick Metrics Bar */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-white font-mono">9 Core</div>
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Specialized Domains</div>
                        </div>
                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-cyan-400 font-mono">150+</div>
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Production Deliveries</div>
                        </div>
                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-blue-400 font-mono">99.99%</div>
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Infrastructure SLA</div>
                        </div>
                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-emerald-400 font-mono">24/7/365</div>
                            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">SRE Support</div>
                        </div>
                    </div>
                </section>

                {/* 3. Main Interactive Service Hub (Sidebar + Detail Stage) */}
                <section className="relative z-10 container mx-auto px-6 mb-28">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Column: Interactive 9-Service Navigation Menu (Matching Screenshot) */}
                        <div className="lg:col-span-4 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-4 sm:p-5 sticky top-24 shadow-2xl">
                            <div className="flex items-center space-x-2 px-3 py-2 mb-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-400 border-b border-[#1E2E48]">
                                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                                <span>Select Service Domain</span>
                            </div>

                            <div className="space-y-1.5">
                                {servicesData.map((item) => {
                                    const ItemIcon = item.icon;
                                    const isActive = item.id === activeServiceId;
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => handleSelectService(item.id)}
                                            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-left text-sm font-semibold transition-all duration-200 group ${isActive
                                                    ? 'bg-cyan-500 text-[#040814] font-bold shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                                                    : 'text-slate-300 hover:text-white hover:bg-[#0A1628]'
                                                }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <ItemIcon className={`w-4 h-4 ${isActive ? 'text-[#040814]' : 'text-cyan-400 group-hover:scale-110 transition-transform'}`} />
                                                <span>{item.name}</span>
                                            </div>
                                            <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-[#040814] translate-x-1' : 'text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5'}`} />
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Instant Callout in Sidebar */}
                            <div className="mt-6 pt-5 border-t border-[#1E2E48] bg-[#040814]/70 rounded-2xl p-4">
                                <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 font-bold mb-1">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span>Enterprise SLA Included</span>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                    Need a custom multi-domain scope combining Mobile, Web & Telecom? Our architects provide custom technical roadmaps.
                                </p>
                                <Link
                                    to="/contact"
                                    className="mt-3 block text-center py-2 bg-[#0A1628] hover:bg-[#0E1D33] border border-[#1E2E48] hover:border-cyan-500/50 rounded-lg text-xs font-bold text-cyan-300 transition-all"
                                >
                                    Schedule Technical Brief
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: Active Service Deep-Dive Showcase */}
                        <div className="lg:col-span-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeService.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.25 }}
                                    className="space-y-8"
                                >
                                    {/* Service Header Stage */}
                                    <div className="bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[120px] pointer-events-none" />

                                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase">
                                                <ActiveIcon className="w-3.5 h-3.5" />
                                                <span>Domain Capabilities</span>
                                            </div>

                                            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
                                                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                                                <span>Avg Delivery: <strong className="text-white">{activeService.timeline}</strong></span>
                                            </div>
                                        </div>

                                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">
                                            {activeService.name}
                                        </h2>
                                        <p className="text-cyan-400 font-medium text-base mb-6 font-mono">
                                            {activeService.tagline}
                                        </p>

                                        <p className="text-slate-300 text-base leading-relaxed mb-8">
                                            {activeService.description}
                                        </p>

                                        {/* Key Highlights Checklist */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-6 border-t border-[#1E2E48]">
                                            {activeService.highlights.map((highlight, hIdx) => (
                                                <div key={hIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-300">
                                                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                                    <span>{highlight}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CTA Actions */}
                                        <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-[#1E2E48]">
                                            <Link
                                                to="/contact"
                                                className="px-7 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center space-x-2"
                                            >
                                                <span>Start {activeService.name} Project</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                            <Link
                                                to="/portfolio"
                                                className="px-7 py-3.5 bg-[#060D1A] hover:bg-[#0A1628] text-white border border-[#1E2E48] hover:border-cyan-500/50 font-semibold text-sm rounded-xl transition-all"
                                            >
                                                View Case Studies
                                            </Link>
                                        </div>
                                    </div>

                                    {/* 4 Architectural Pillars / Use-Case Matrix */}
                                    <div className="bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8">
                                        <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                                            <Zap className="w-5 h-5 text-cyan-400" />
                                            <span>Specialized Architecture & Performance Benchmarks</span>
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {activeService.capabilities.map((cap, cIdx) => (
                                                <div
                                                    key={cIdx}
                                                    className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-5 hover:border-cyan-500/40 transition-all group"
                                                >
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h4 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                                                            {cap.title}
                                                        </h4>
                                                        <span className="px-2.5 py-0.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[11px] font-mono font-bold rounded-md">
                                                            {cap.metrics}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-400 text-xs leading-relaxed">
                                                        {cap.desc}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Tech Stack Matrix & Industry Implementations */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Tech Stack Chips */}
                                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6">
                                            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
                                                <Server className="w-4 h-4 text-cyan-400" />
                                                <span>Core Tech Stack</span>
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {activeService.techStack.map((tech, tIdx) => (
                                                    <span
                                                        key={tIdx}
                                                        className="px-3 py-1.5 bg-[#040814] border border-[#1E2E48] text-slate-100 text-xs font-mono font-semibold rounded-lg hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Common Industry Verticals */}
                                        <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6">
                                            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
                                                <Building2 className="w-4 h-4 text-blue-400" />
                                                <span>Target Industry Sectors</span>
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {activeService.useCases.map((useCase, uIdx) => (
                                                    <span
                                                        key={uIdx}
                                                        className="px-3 py-1.5 bg-[#040814] border border-[#1E2E48] text-cyan-300 text-xs font-mono rounded-lg"
                                                    >
                                                        {useCase}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </section>

                {/* 4. Complete 9-Service Grid Overview */}
                <section className="relative z-10 container mx-auto px-6 mb-28">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                            <Layers className="w-3.5 h-3.5" />
                            <span>Full Portfolio Spectrum</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                            All 9 Specialized Service Offerings
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {servicesData.map((svc, sIdx) => {
                            const SvcIcon = svc.icon;
                            return (
                                <div
                                    key={svc.id}
                                    onClick={() => handleSelectService(svc.id)}
                                    className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-7 flex flex-col hover:border-cyan-500/50 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 group cursor-pointer"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                        <SvcIcon className="w-6 h-6 text-cyan-400" />
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                        {svc.name}
                                    </h3>

                                    <p className="text-slate-400 text-xs leading-relaxed mb-6 line-clamp-3">
                                        {svc.description}
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-[#1E2E48] flex items-center justify-between text-xs">
                                        <span className="text-slate-400 font-mono">Delivery: <strong className="text-white">{svc.timeline}</strong></span>
                                        <span className="text-cyan-400 font-semibold flex items-center group-hover:underline">
                                            Explore <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 5. Enterprise Project Kickoff CTA */}
                <section className="relative z-10 container mx-auto px-6">
                    <div className="bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[130px] pointer-events-none" />

                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
                            <Zap className="w-3.5 h-3.5" />
                            <span>Turnkey Software Engineering & Deployments</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                            Ready to Build Your Next Digital System?
                        </h2>

                        <p className="text-slate-400 mb-8 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
                            Consult with our Solutions Architects at our New Delhi headquarters to scope your milestone architecture, estimate engineering timelines, and reserve dedicated developer capacity.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                to="/contact"
                                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center space-x-2"
                            >
                                <span>Request Project Proposal</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/careers"
                                className="px-8 py-4 bg-[#060D1A] hover:bg-[#0A1628] text-white border border-[#1E2E48] hover:border-cyan-500/50 font-semibold rounded-xl transition-all"
                            >
                                Hire Dedicated Developers
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* 6. Footer */}
            <Footer />
        </div>
    );
};

export default ServicesPage;