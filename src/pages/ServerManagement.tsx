import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Star,
    Terminal,
    Layers,
    Rocket,
    Activity,
    Zap,
    ShieldCheck,
    RefreshCw,
    Package,
    Eye,
    Server,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Lock,
    Cpu,
    Database,
    Radio,
    FileCheck2,
    Workflow,
    Sparkles,
    AlertTriangle,
    HardDrive,
    ShieldAlert,
    GitBranch
} from "lucide-react";

const ServerManagement = () => {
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
            category: "Server Management",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "srv-mgmt-basic-care",
            name: "Basic Care Infrastructure",
            price: 999,
            period: "/month",
            billing: "Single Server Node (+ 18% GST)",
            description: "Essential 24/7 uptime monitoring, security patching, and weekly automated backups for 1 server.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
            specs: [
                "1 Dedicated or VPS Server Node",
                "24/7 Ping & Port Uptime Monitoring",
                "OS Kernel & Security Updates",
                "Automated Weekly Offsite Backup",
                "Firewall & SSH Port Lockdown",
                "Email & Helpdesk Ticket Support",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "srv-mgmt-pro-manage",
            name: "Pro Manage Multi-Node",
            price: 2499,
            period: "/month",
            billing: "Up to 5 Server Nodes (+ 18% GST)",
            description: "Full-stack management for production environments with performance tuning and incident mitigation.",
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Up to 5 Server Instances (Cloud/VPS)",
                "24/7 Proactive Metric Telemetry",
                "Nginx / Apache / PHP-FPM Optimization",
                "Database Tuning (MySQL / PostgreSQL)",
                "SSL Certificate Auto-Renewal & HSTS",
                "Dedicated WhatsApp & Slack Alerts",
            ],
            popular: true,
            allowCart: true,
        },
        {
            id: "srv-mgmt-business-ops",
            name: "Business Ops Production Tier",
            price: 4999,
            period: "/month",
            billing: "Up to 15 Server Nodes (+ 18% GST)",
            description: "High-concurrency cluster management, zero-downtime migration, and CIS benchmark server hardening.",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Up to 15 Servers / Container Clusters",
                "Under 15-Minute Critical Incident SLA",
                "CIS Benchmark Security Hardening",
                "Zero-Downtime Data Center Migration",
                "Docker / Kubernetes Node Supervision",
                "Priority Direct Phone & Hotline Access",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "srv-mgmt-enterprise-noc",
            name: "Enterprise 24/7 Dedicated NOC",
            price: 9999,
            period: "/month",
            billing: "Unlimited Server Nodes (+ 18% GST)",
            description: "Dedicated Systems Reliability Engineer pod with quarterly disaster recovery simulations and custom compliance audits.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Unlimited Servers & Cloud Accounts",
                "Dedicated Named DevOps Engineer",
                "Sub-5-Minute Incident Response SLA",
                "Quarterly Disaster Recovery Drills",
                "ISO 27001 & PCI-DSS Audit Readiness",
                "24/7 Emergency War Room Hotline",
            ],
            popular: false,
            allowCart: true,
        },
    ];

    const services = [
        {
            icon: Terminal,
            badge: "Linux SysAdmin",
            title: "Linux Server Administration",
            description: "Expert Level-3 administration covering Ubuntu, Debian, RHEL, Rocky Linux, and AlmaLinux with custom bash automation.",
            features: ["Kernel Parameter Tuning", "Systemd Service Architecture", "Custom Shell Automation Scripts", "Package Dependency Resolution"],
        },
        {
            icon: Layers,
            badge: "Windows Enterprise",
            title: "Windows Server Administration",
            description: "End-to-end Windows Server 2022/2019 management including Active Directory, IIS web clusters, MSSQL tuning, and PowerShell scripting.",
            features: ["Active Directory & Group Policy", "IIS Application Pools & SSL", "MSSQL Index & Buffer Tuning", "PowerShell Automation Workflows"],
        },
        {
            icon: Eye,
            badge: "Sub-Second Alerting",
            title: "24/7 Real-Time Telemetry",
            description: "Comprehensive Prometheus, Grafana, and Zabbix telemetry tracking CPU, RAM, disk I/O, network sockets, and HTTP endpoint health.",
            features: ["Sub-Second Latency Checks", "Automated SMS/WhatsApp Webhooks", "Custom Health Dashboards", "Log Aggregation & Analysis"],
        },
        {
            icon: Zap,
            badge: "High Throughput",
            title: "Performance & Database Tuning",
            description: "Deep bottlenecks elimination across Nginx, Redis caching tiers, PostgreSQL connection pools, and PHP OPcache optimization.",
            features: ["Slow Query Execution Profiling", "Redis / Memcached In-Memory Tiers", "Nginx FastCGI Microcaching", "Kernel TCP Stack Acceleration"],
        },
        {
            icon: ShieldCheck,
            badge: "CIS Level 2",
            title: "Server Hardening & Cyber Defense",
            description: "Ironclad security lockdown including CSF/IPTables firewall rules, Fail2ban brute-force mitigation, SSH key armor, and automated patch management.",
            features: ["Zero-Day Vulnerability Patching", "SSH Key Lockdown & Port Shift", "Automated Rootkit & Malware Scans", "Anti-DDoS Edge Filtering"],
        },
        {
            icon: RefreshCw,
            badge: "Zero Data Loss",
            title: "Zero-Downtime Server Migration",
            description: "Seamless hot data migration between AWS, GCP, Azure, DigitalOcean, Hetzner, or bare-metal servers without business interruption.",
            features: ["Live Database Replication Cutover", "Incremental Rsync File Sync", "Seamless DNS Propagation Shift", "Post-Migration Integrity Verification"],
        },
    ];

    const process = [
        {
            step: "01",
            title: "Infrastructure Audit & Threat Model",
            time: "Day 1",
            description: "We inspect your servers, open ports, resource usage, security vulnerabilities, and backup mechanisms to establish a baseline.",
        },
        {
            step: "02",
            title: "Hardening & Monitoring Deployment",
            time: "Day 2",
            description: "Install lightweight telemetry agents, configure automated firewall rules, lock down SSH, and connect 24/7 NOC alert webhooks.",
        },
        {
            step: "03",
            title: "Performance Tuning & Benchmark",
            time: "Day 3–4",
            description: "Optimize database buffer pools, web server thread limits, and caching policies to maximize transaction throughput.",
        },
        {
            step: "04",
            title: "24/7 Active NOC Operations",
            time: "Ongoing 24/7/365",
            description: "Continuous proactive monitoring, automated patch deployment, instant incident response, and weekly health audit reports.",
        },
    ];

    const faqs = [
        {
            q: "Which cloud providers and hosting environments do you manage?",
            a: "We manage any Linux or Windows server across all major cloud platforms including Amazon Web Services (AWS), Google Cloud Platform (GCP), Microsoft Azure, DigitalOcean, Linode/Akamai, Hetzner, OVHcloud, Contabo, as well as on-premise private bare-metal servers.",
        },
        {
            q: "How does your 24/7 incident response SLA work?",
            a: "Our NOC monitoring agents ping your services every 30 seconds. If an anomaly, high CPU spike, or downtime event is detected, an automated incident ticket is generated and our on-duty Systems Reliability Engineers respond immediately (<15 mins for Pro/Business, <5 mins for Enterprise) to triage and resolve the root cause.",
        },
        {
            q: "How do you securely access our servers?",
            a: "We adhere to zero-trust security standards. We connect via encrypted SSH keys restricted to our static NOC IP addresses or via private VPN/Bastion Jump hosts. We never use or store plaintext root passwords.",
        },
        {
            q: "Can you perform live database and website migrations without downtime?",
            a: "Yes. We set up real-time master-slave replication and rsync mirrors between your old and new servers. Once data is fully synchronized, we execute an instantaneous cutover so your end users experience zero disruption.",
        },
        {
            q: "Are Server Management fees eligible for GST input tax credit?",
            a: "Yes. All invoices are officially issued by Alprocoin India Pvt Ltd (GSTIN: 07AAICH8911J1ZA). You will receive a GST-compliant tax invoice allowing you to claim full 18% Input Tax Credit (ITC).",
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
                                <Radio size={13} className="text-cyan-400 animate-pulse" />
                                <span>24/7/365 Proactive NOC & DevOps Support</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Expert{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    Server Management
                                </span>{" "}
                                & 24/7 NOC Operations
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Focus on scaling your business while our certified Level-3 Systems Engineers handle server provisioning, security hardening, performance optimization, and instant 24/7 incident mitigation. Starting from{" "}
                                <strong className="text-white font-medium">₹999/month</strong>.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "Sub-15m Critical SLA", icon: Zap },
                                    { label: "CIS Benchmark Hardening", icon: ShieldCheck },
                                    { label: "Zero-Downtime Migration", icon: RefreshCw },
                                    { label: "24/7 Live SRE Hotline", icon: PhoneCall },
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
                                    View Management Plans
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    Instant NOC Consultation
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
                                        <span className="text-xs font-mono text-slate-400 ml-2">noc-monitor-grid.live</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        NOC ACTIVE 24/7
                                    </span>
                                </div>

                                {/* Operations Telemetry */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">CPU Load Average</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <Cpu size={15} /> 0.14 / 0.18 (Optimal)
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">RAM Consumption</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <HardDrive size={15} /> 3.2 GB / 32 GB
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Threats Neutralized</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <ShieldAlert size={15} /> 1,482 Dropped
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">HTTP Response Latency</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Zap size={15} /> 18ms (Edge Fast)
                                        </div>
                                    </div>
                                </div>

                                {/* Live Console Output */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <div className="text-slate-400">// Real-time SysAdmin Log Feed</div>
                                    <div className="text-emerald-400">[04:12:08] Auto-patch: OpenSSL update completed seamlessly</div>
                                    <div className="text-cyan-300">[04:15:32] Nginx microcache hit ratio: 98.4%</div>
                                    <div className="text-sky-300">[04:18:11] Automated daily encrypted snapshot backup stored</div>
                                    <div className="text-slate-400 pt-1 border-t border-[#1E2E48]/60 flex items-center gap-1.5">
                                        <CheckCircle2 size={12} className="text-emerald-400" />
                                        Cluster Health Status: 100% Operational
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

            {/* ═══════════════ PRICING & CART PLANS ═══════════════ */}
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Sparkles size={13} />
                            <span>Transparent Monthly Retainers</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Fully Managed Server{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Administration Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Flat Indian Rupee pricing. Instant checkout for monthly packages with 18% statutory GST tax invoice.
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
                                            <span className="text-[11px] font-normal text-slate-400 ml-1 font-mono">
                                                {plan.period}
                                            </span>
                                        </div>
                                        <div className="text-[10px] text-cyan-400 font-mono mt-0.5">{plan.billing}</div>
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
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        <span>Infrastructure management executed under SLA contract with Alprocoin India Pvt Ltd (CIN: U62020DC2026PTC474177).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ SERVICES / CAPABILITIES ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full-Stack Administration</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Comprehensive Server{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Management Services
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            From bare-metal setups to distributed cloud clusters, our sysadmins handle every layer of your infrastructure stack.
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
                            <span>NOC Onboarding</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 4-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Server Onboarding Pipeline
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A structured, risk-free methodology ensuring seamless handover and proactive 24/7/365 supervision.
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

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>NOC & SLA FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Answers regarding response times, zero-trust server access, live migrations, and GST billing.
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
                        <Server size={30} />
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
                        Let Certified Engineers Manage Your{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            Mission-Critical Servers
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Eliminate server downtime, reduce sysadmin overhead, and scale your cloud operations with confidence under a binding SLA backed by Alprocoin India Pvt Ltd.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href="#pricing"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Choose Your Plan
                            <ArrowRight size={16} />
                        </a>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 text-slate-100 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <MessageCircle size={16} className="text-emerald-400" />
                            WhatsApp NOC: +91 92571 12126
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

export default ServerManagement;