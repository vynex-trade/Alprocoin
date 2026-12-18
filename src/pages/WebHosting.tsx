import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    Globe,
    Building2,
    Layers,
    Users,
    Zap,
    Shield,
    Award,
    Check,
    ArrowRight,
    ShoppingCart,
    CheckCircle2,
    Server,
    Lock,
    Cpu,
    Activity,
    HardDrive,
    Gauge,
    Terminal,
    FileCheck,
    RefreshCw,
} from "lucide-react";

const WebHosting = () => {
    const { addItem } = useCart();
    const [addedPlan, setAddedPlan] = useState<string | null>(null);

    const plans = [
        {
            id: "webhosting-starter",
            name: "Starter Shared Tier",
            price: 149,
            period: "/month",
            badge: "Personal & Blogs",
            description: "Fast SSD hosting for personal websites, portfolios, and staging blogs.",
            specs: [
                "1 Hosted Website / Domain",
                "10 GB Pure NVMe PCIe Gen4 Storage",
                "Unlimited Bandwidth @ 1 Gbps Port",
                "Free Wildcard SSL Certificate (Auto-Renew)",
                "Industry-Standard cPanel Control Panel",
                "CloudLinux OS with CageFS Isolation",
                "PHP 7.4 - 8.3 & Node.js 18-22 Selector",
                "Weekly Automated Off-Site Backups",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "webhosting-business",
            name: "Business Cloud Hosting",
            price: 399,
            period: "/month",
            badge: "Most Popular",
            description: "High-resource cloud hosting designed for expanding eCommerce & corporate portals.",
            specs: [
                "10 Hosted Websites / Domains",
                "50 GB Enterprise NVMe SSD Storage",
                "2 vCPU & 4 GB Dedicated RAM Allocation",
                "LiteSpeed Web Server Enterprise (LSWS)",
                "Global Edge CDN Acceleration Included",
                "Imunify360 Real-Time Malware Defense",
                "Automated Daily Snapshot Backups (30-Day Retention)",
                "Free 1-Click Domain Email Inboxes",
            ],
            popular: true,
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "webhosting-wordpress-pro",
            name: "WordPress Supercharged",
            price: 699,
            period: "/month",
            badge: "Ultra Fast WP",
            description: "LiteSpeed cache-accelerated WordPress environment with automated staging.",
            specs: [
                "Unlimited WordPress Installations",
                "100 GB Enterprise NVMe Storage",
                "4 vCPU & 8 GB Dedicated RAM Allocation",
                "LSCache Engine with Redis Object Cache",
                "1-Click WP Staging & Clone Tool",
                "Automated WP Core, Theme & Plugin Updates",
                "WP-CLI & SSH Shell Access Included",
                "DDoS Shield & ModSecurity Web Firewall",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "webhosting-reseller",
            name: "Agency Reseller WHM",
            price: 1299,
            period: "/month",
            badge: "Agency White-Label",
            description: "100% white-label cPanel/WHM hosting for agencies, developers, and IT consultants.",
            specs: [
                "Unlimited cPanel Sub-Accounts (WHM)",
                "200 GB Enterprise NVMe Storage",
                "100% White-Label (Private Custom Nameservers)",
                "Overselling Enabled on all Accounts",
                "Custom Package Creator & Resource Throttling",
                "Integrated Billing Ready (WHMCS / Clientexec)",
                "Multi-PHP Version Governance",
                "24/7/365 Tier-3 Priority Partner Support",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
        },
    ];

    const hostingTypes = [
        {
            icon: Globe,
            title: "Shared cPanel Hosting",
            description: "Cost-effective, high-reliability web hosting with CloudLinux CageFS tenant isolation, cPanel management, and one-click Softaculous script installer.",
            features: [
                "Latest cPanel Control Panel v118+",
                "Free Wildcard SSL via Let's Encrypt",
                "400+ 1-Click Apps (WordPress, Joomla, Magento)",
                "Sub-100ms first-byte response time (TTFB)",
            ],
        },
        {
            icon: Building2,
            title: "Business Enterprise Hosting",
            description: "Dedicated CPU and RAM allocations isolated from neighbouring accounts to ensure consistent database query speeds and uninterrupted eCommerce checkout.",
            features: [
                "Guaranteed 2 vCPU / 4 GB Physical RAM",
                "LiteSpeed Enterprise Web Server",
                "High Inode allowances for large asset libraries",
                "Free seamless cPanel-to-cPanel site migration",
            ],
        },
        {
            icon: Layers,
            title: "WordPress LiteSpeed Stack",
            description: "Pre-configured WordPress architecture featuring server-level LSCache integration, Redis micro-caching, and automated malware sanitization.",
            features: [
                "Server-level LiteSpeed Cache plugin",
                "Instant staging environment deployment",
                "Automatic core & security vulnerability patching",
                "WP-CLI terminal & Git deployment pipelines",
            ],
        },
        {
            icon: Users,
            title: "White-Label Reseller Hosting",
            description: "Launch your own web hosting company or manage client sites under your own corporate branding with WebHost Manager (WHM) and private nameservers.",
            features: [
                "Full WHM administrative privileges",
                "Private nameservers (ns1/ns2.yourdomain.com)",
                "Independent cPanel credentials per client",
                "Zero mention of Haryvion branding to end-users",
            ],
        },
        {
            icon: Zap,
            title: "Modern Full-Stack Hosting",
            description: "Native runtime environments for Node.js, Python (Django/Flask), PHP, Ruby, and Go with customizable environment variables and reverse-proxy routing.",
            features: [
                "Node.js 18, 20, 22 runtime selector",
                "Python WSGI application manager",
                "Custom daemon & cron scheduling",
                "Native Git repository webhook integration",
            ],
        },
        {
            icon: Shield,
            title: "Imunify360 & Proactive Shield",
            description: "Enterprise six-layer security suite including artificial intelligence WAF, proactive exploit defense, and automated real-time malware scrubbing.",
            features: [
                "AI-driven Web Application Firewall (WAF)",
                "Zero-day exploit blocking",
                "Automated background malware cleanup",
                "Brute-force login attack protection",
            ],
        },
    ];

    const handleAddToCart = (plan: typeof plans[0]) => {
        addItem({
            id: plan.id,
            name: `${plan.name} (${plan.period})`,
            price: plan.price,
            category: "Web Hosting",
        });
        setAddedPlan(plan.id);
        setTimeout(() => setAddedPlan(null), 2500);
    };

    return (
        <div className="min-h-screen bg-[#040814] text-[#1E2E48] selection:bg-[#FE7E02] selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1E2E48]">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#0284C7]/20 to-[#FE7E02]/15 blur-[120px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-inner shadow-cyan-500/10">
                        <span className="w-2 h-2 rounded-full bg-[#FE7E02] animate-pulse" />
                        LITESPEED ENTERPRISE • HTTP/3 QUIC • 99.99% UPTIME SLA
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                        Ultra-Fast Web Hosting <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FDBA45]">
                            With cPanel & Pure NVMe PCIe Gen4
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
                        Host your websites on enterprise CloudLinux clusters powered by LiteSpeed Web Server, automated SSL, Imunify360 security, and Tier-4 datacenter peering across Delhi/NCR and Mumbai — starting at just ₹149/month.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <a
                            href="#pricing"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
                        >
                            Choose Hosting Plan
                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
                        >
                            Custom Multi-Domain & Agency Consultation
                        </Link>
                    </div>

                    {/* Web Hosting Infrastructure Telemetry HUD */}
                    <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                                    SERVER CLUSTER STATUS • LITESPEED ENTERPRISE 6.2
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                                <span>CONTROL PANEL: <strong className="text-white">cPanel / WHM v118</strong></span>
                                <span>SECURITY: <strong className="text-[#FE7E02]">Imunify360 Active</strong></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">PROTOCOL</div>
                                <div className="text-lg font-bold text-white mt-1">HTTP/3 QUIC</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">0-RTT Handshake</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">STORAGE I/O SPEED</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">7,400 MB/s</div>
                                <div className="text-xs text-[#94A3B8] mt-0.5">PCIe Gen4 NVMe Arrays</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">TENANT ISOLATION</div>
                                <div className="text-lg font-bold text-white mt-1">CageFS Virtualized</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">Zero Cross-Account Risk</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">PEERING LATENCY</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">&lt; 1.8 ms</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">NIXI Delhi Direct Transit</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Grid */}
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#060D1A]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            TRANSPARENT INR HOSTING PACKAGES
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Web Hosting Plans in Indian Rupees
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            All plans include free SSL certificates, automated off-site backups, cPanel control panel, and 24/7 technical hotline support.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative rounded-2xl bg-[#060D1A] p-7 border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${plan.popular
                                    ? "border-[#FE7E02] shadow-2xl shadow-cyan-500/15 ring-1 ring-[#FE7E02]/50"
                                    : "border-[#1E2E48] hover:border-[#FE7E02]/40"
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#0284C7] to-[#FE7E02] text-white text-xs font-mono font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                                        {plan.badge}
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-xs text-[#94A3B8] mb-6 min-h-[36px]">{plan.description}</p>

                                    <div className="mb-6 p-4 rounded-xl bg-[#0A1628] border border-[#1E2E48]">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                                                ₹{plan.price.toLocaleString("en-IN")}
                                            </span>
                                            <span className="text-xs text-[#94A3B8] font-mono">{plan.period}</span>
                                        </div>
                                        <div className="text-[11px] text-[#FE7E02] font-mono mt-1">
                                            + 18% GST • Free Migration Included
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        <p className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold">
                                            Package Features:
                                        </p>
                                        {plan.specs.map((spec, sIndex) => (
                                            <div key={sIndex} className="flex items-start gap-2.5 text-xs text-[#1E2E48]">
                                                <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0 mt-0.5" />
                                                <span>{spec}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleAddToCart(plan)}
                                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${addedPlan === plan.id
                                        ? "bg-[#FE7E02] text-white"
                                        : plan.popular
                                            ? "bg-gradient-to-r from-[#0284C7] to-[#FE7E02] text-white hover:from-[#0369A1] hover:to-[#0891B2] shadow-lg shadow-cyan-500/20"
                                            : "bg-[#0A1628] text-[#FE7E02] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white"
                                        }`}
                                >
                                    {addedPlan === plan.id ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4" /> Added to Cart!
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart className="w-4 h-4" /> Order Hosting
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-left">
                            <h4 className="text-base font-bold text-white">Need Free Site Migration from your existing host?</h4>
                            <p className="text-xs text-[#94A3B8] mt-1">
                                Our sysadmins will migrate your cPanel accounts, databases, and emails with zero downtime at no extra charge.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex items-center px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] whitespace-nowrap transition-all"
                        >
                            Request Free Migration
                            <ArrowRight className="w-3.5 h-3.5 ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Hosting Architecture Matrix */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            ENGINEERED ADVANTAGES
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Complete Web Hosting Technology Stack
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            High-frequency compute hardware tuned for low-latency web delivery, high concurrency, and zero downtime.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {hostingTypes.map((type, idx) => (
                            <div
                                key={idx}
                                className="bg-[#060D1A] rounded-2xl p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 group hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                    <type.icon size={26} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{type.title}</h3>
                                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{type.description}</p>
                                <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]/60">
                                    {type.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-center gap-2 text-xs text-[#1E2E48]">
                                            <Check className="text-[#FE7E02] w-4 h-4 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48] relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
                        <Lock className="w-3.5 h-3.5" /> 100% SECURE INDIAN DATACENTER HOSTING
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Accelerate Your Web Presence Today
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Experience lightning-fast page loading speeds with LiteSpeed web servers, pure NVMe arrays, and automated cPanel management.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Talk to Hosting Specialist
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
                        >
                            Instant WhatsApp Support
                        </a>
                    </div>

                    {/* Statutory Credential Subtext */}
                    <div className="mt-12 pt-8 border-t border-[#1E2E48]/60 text-xs text-[#64748B] font-mono flex flex-wrap justify-center gap-x-6 gap-y-2">
                        <span>LEGAL ENTITY: Alprocoin India Pvt Ltd</span>
                        <span>CIN: U62020DC2026PTC474177</span>
                        <span>GSTIN: 07AAICH8911J1ZA</span>
                        <span>HQ: Sadar Bazar, New Delhi - 110006</span>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WebHosting;