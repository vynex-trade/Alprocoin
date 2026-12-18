import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Star,
    Zap,
    ShieldCheck,
    Cpu,
    HardDrive,
    Terminal,
    Layers,
    Activity,
    Globe,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Server,
    Lock,
    Gauge,
    Radio,
    Network,
    RefreshCw,
    Rocket,
    Boxes,
    FileCode2,
    ShieldAlert
} from "lucide-react";

const VPSServers = () => {
    const { addItem } = useCart();
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [addedItem, setAddedItem] = useState<string | null>(null);
    const [selectedOS, setSelectedOS] = useState<string>("ubuntu");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAddToCart = (plan: { id: string; name: string; price: number; image: string }) => {
        addItem({
            id: plan.id,
            name: plan.name,
            price: plan.price,
            category: "VPS Hosting",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "vps-starter-kvm",
            name: "Starter NVMe Cloud VPS",
            price: 499,
            period: "/month",
            billing: "Billed Monthly (+ 18% GST)",
            description: "Ideal for personal projects, microservices, bot workers, and development testing.",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
            specs: [
                "1 vCPU (AMD EPYC™ 3.4GHz+)",
                "2 GB DDR4 ECC RAM",
                "40 GB NVMe PCIe Gen4 Storage",
                "1 TB Monthly Bandwidth @ 1 Gbps",
                "1 Dedicated IPv4 + /64 IPv6 Subnet",
                "Automated Daily Snapshot Backups",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "vps-business-kvm",
            name: "Business NVMe Cloud VPS",
            price: 999,
            period: "/month",
            billing: "Billed Monthly (+ 18% GST)",
            description: "Engineered for high-traffic WordPress, WooCommerce, and mid-sized API backends.",
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80",
            specs: [
                "2 vCPUs (Dedicated Compute)",
                "4 GB DDR4 ECC RAM",
                "80 GB NVMe PCIe Gen4 Storage",
                "2 TB Monthly Bandwidth @ 1 Gbps",
                "1 Dedicated IPv4 + /64 IPv6",
                "Layer 3/4 Anti-DDoS Scrubbing (1Tbps)",
            ],
            popular: true,
            allowCart: true,
        },
        {
            id: "vps-professional-kvm",
            name: "Professional High-Compute VPS",
            price: 1999,
            period: "/month",
            billing: "Billed Monthly (+ 18% GST)",
            description: "High concurrency and low-latency throughput for PostgreSQL, Redis, and fintech APIs.",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
            specs: [
                "4 vCPUs (AMD EPYC™ Dedicated)",
                "8 GB DDR4 ECC RAM",
                "160 GB Enterprise NVMe SSD",
                "4 TB Monthly Bandwidth @ 1 Gbps",
                "2 Dedicated Static IPv4 Addresses",
                "99.99% Uptime Hardware SLA",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "vps-enterprise-kvm",
            name: "Enterprise Multi-Core VPS",
            price: 3999,
            period: "/month",
            billing: "Billed Monthly (+ 18% GST)",
            description: "Maximum dedicated compute power for high-frequency trading, AI inference, and ERP nodes.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            specs: [
                "8 vCPUs (Dedicated Turbo Core)",
                "16 GB DDR4 ECC RAM",
                "320 GB Enterprise NVMe SSD",
                "8 TB Monthly Bandwidth @ 10 Gbps",
                "4 Dedicated Static IPv4 Addresses",
                "24/7 Priority NOC Engineer Hotline",
            ],
            popular: false,
            allowCart: true,
        },
    ];

    const vpsTypes = [
        {
            icon: Terminal,
            badge: "KVM Virtualization",
            title: "Linux Cloud VPS",
            description: "Full root access with your choice of Ubuntu 24.04, Debian 12, Rocky Linux, or AlmaLinux with SSH key security.",
            features: ["Ubuntu 24.04 LTS / Debian 12", "Full Root / Sudo Access", "Custom Kernel & Wireguard VPN", "Instant Automated OS Reload"],
        },
        {
            icon: Layers,
            badge: "Hyper-V / KVM",
            title: "Windows Server VPS",
            description: "Licensed Windows Server 2022/2019 editions optimized for ASP.NET core, IIS, MSSQL databases, and remote desktop (RDP).",
            features: ["Windows Server 2022 Datacenter", "1 Gbps Direct RDP Access", "Active Directory & IIS Pre-tuned", "Full Admin Remote Rights"],
        },
        {
            icon: ShieldCheck,
            badge: "24/7 Managed NOC",
            title: "Fully Managed VPS",
            description: "Zero-stress server administration. Our certified Linux sysadmins handle security hardening, kernel updates, and daily offsite backups.",
            features: ["24/7/365 Proactive Monitoring", "Zero-Day Kernel Security Patches", "cPanel / Plesk Configuration", "Database Tuning & Optimization"],
        },
        {
            icon: Zap,
            badge: "Sub-1ms Storage IOPS",
            title: "PCIe Gen4 NVMe VPS",
            description: "Backed by enterprise Micron/Samsung NVMe Gen4 arrays delivering up to 750,000 IOPS for extreme disk-bound applications.",
            features: ["Pure PCIe Gen4 Solid State", "750k+ Random Read IOPS", "Zero Storage Bottlenecks", "Hardware RAID 10 Redundancy"],
        },
        {
            icon: Network,
            badge: "Global Edge",
            title: "BGP Low-Latency Routing",
            description: "Multi-homed Tier-1 carrier uplinks (Tata, Airtel, Jio, Hurricane Electric) with sub-15ms pan-India routing.",
            features: ["Dual-Stack IPv4 & IPv6", "Direct NIXI Peering In India", "Sub-15ms Latency to Metros", "1 Tbps+ DDoS Mitigation"],
        },
        {
            icon: Cpu,
            badge: "Tailored Specs",
            title: "Custom High-RAM / High-CPU",
            description: "Need 64 GB RAM or 32 dedicated vCPU cores? We provision custom hardware nodes matching your exact compute workloads.",
            features: ["Custom Core-to-RAM Ratio", "Attached Block Storage Volumes", "Private VLAN Subnets", "Dedicated IPMI / KVM Access"],
        },
    ];

    const benefits = [
        {
            icon: Zap,
            title: "Instant 55s Provisioning",
            description: "Automated hypervisor provisioning spins up your chosen Linux or Windows instance with dedicated IP in under a minute.",
        },
        {
            icon: ShieldCheck,
            title: "1 Tbps+ DDoS Mitigation",
            description: "Automatic Layer 3, 4 & 7 attack mitigation scrubs malicious volumetric floods before they reach your server.",
        },
        {
            icon: Activity,
            title: "99.99% Hardware Uptime SLA",
            description: "Dual redundant power supplies (N+1), enterprise diesel generators, and live KVM failover clusters.",
        },
        {
            icon: Globe,
            title: "Tier-4 Indian Datacenters",
            description: "Hosted in sovereign Tier-4 compliant datacenter facilities located in Delhi NCR and Mumbai for strict regulatory compliance.",
        },
    ];

    const faqs = [
        {
            q: "Where are Haryvion's VPS servers physically located?",
            a: "Our primary hardware clusters are hosted in Tier-4 enterprise datacenter facilities in Delhi NCR (Noida) and Mumbai, India, with direct peering via NIXI (National Internet Exchange of India). This guarantees sub-15ms latency across all major Indian telecom networks (Airtel, Jio, Tata, Vodafone).",
        },
        {
            q: "Do I get full root access and dedicated static IP addresses?",
            a: "Yes. Every Linux VPS includes unrestricted root SSH access, and every Windows VPS includes Administrator RDP credentials. Each instance is provisioned with a clean, dedicated static public IPv4 address and a /64 IPv6 subnet.",
        },
        {
            q: "Can I upgrade my CPU, RAM, or NVMe storage without data loss?",
            a: "Yes. Our cloud hypervisor allows seamless in-place resource scaling. You can upgrade from 2 GB RAM to 8 GB or add NVMe block storage volumes directly from your control panel with a single 30-second restart without losing your OS configuration or data.",
        },
        {
            q: "What DDoS protection is included by default?",
            a: "All VPS plans include automated 1 Tbps+ Layer 3/4/7 DDoS mitigation. Malicious SYN floods, UDP amplification, and HTTP brute-force volumetric attacks are filtered inline by our automated scrubbers at the edge before reaching your virtual interface.",
        },
        {
            q: "Can I host GST-compliant and financial data on these servers?",
            a: "Yes. As a registered entity under the Ministry of Corporate Affairs (CIN: U62020DC2026PTC474177), Alprocoin India Pvt Ltd ensures all infrastructure complies with Indian Data Sovereignty laws, RBI localized data storage guidelines, and ISO 27001 data isolation standards.",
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
                                <Server size={13} className="text-cyan-400 animate-pulse" />
                                <span>Tier-4 Enterprise Cloud Infrastructure</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Ultra-Fast{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    NVMe Cloud VPS
                                </span>{" "}
                                with Dedicated Compute
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Deploy high-concurrency Linux & Windows Virtual Private Servers powered by AMD EPYC™ processors and PCIe Gen4 NVMe storage. Starting at just{" "}
                                <strong className="text-white font-medium">₹499/month</strong> with instant automated provisioning.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "PCIe Gen4 NVMe (750k IOPS)", icon: HardDrive },
                                    { label: "1 Tbps+ DDoS Scrubbing", icon: ShieldCheck },
                                    { label: "Sub-15ms Pan-India Latency", icon: Zap },
                                    { label: "100% KVM Root Access", icon: Terminal },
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

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 items-center">
                                <a
                                    href="#pricing"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <Rocket size={17} />
                                    Deploy VPS in 55s
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    WhatsApp NOC Engineer
                                </a>
                            </div>
                        </div>

                        {/* Right Live Hypervisor Telemetry Graphic */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl bg-[#060D1A]/90 border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-xl">
                                {/* HUD Header */}
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                        <span className="text-xs font-mono text-slate-400 ml-2">node-delhi-01.haryvion.cloud</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        HARDWARE 100% HEALTHY
                                    </span>
                                </div>

                                {/* Telemetry Metrics */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Disk I/O Speed</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <HardDrive size={15} /> 5,420 MB/s Gen4
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">DDoS Mitigation</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <ShieldCheck size={15} /> 1.2 Tbps Armed
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">NIXI Delhi Latency</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Activity size={15} /> 1.8 ms (Local)
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Hypervisor SLA</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <Gauge size={15} /> 99.99% Guaranteed
                                        </div>
                                    </div>
                                </div>

                                {/* Live Console Output */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-1.5 text-slate-300">
                                    <div className="text-slate-400">root@vps-delhi:~# fio --name=nvme-bench --ioengine=libaio</div>
                                    <div className="text-cyan-300">READ: bw=5,420MiB/s (5,683MB/s), io=160GiB (172GB)</div>
                                    <div className="text-emerald-400">IOPS: 752,410 | Latency: 0.12ms | KVM: Active</div>
                                    <div className="text-slate-400 flex items-center gap-2 pt-1 border-t border-[#1E2E48]/60">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                        Status: All 64 Cores Ready for Instant Allocation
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
                            <Zap size={13} />
                            <span>Transparent Pricing in INR</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            High-Compute NVMe{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                VPS Server Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            All plans include free SSL, dedicated static IPv4, automated anti-DDoS scrubbing, and instant online cart checkout with 18% statutory GST invoice.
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
                                                <ShoppingCart size={15} /> Deploy Now — Add to Cart
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        <span>Infrastructure provisioned and billed under Alprocoin India Pvt Ltd (GSTIN: 07AAICH8911J1ZA).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ VPS ARCHITECTURES ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Boxes size={13} />
                            <span>Engineered Workloads</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Specialized Virtual Server{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Configurations
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Whether you need pure unmanaged KVM hypervisors or enterprise-managed database nodes, our infrastructure is engineered for resilience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {vpsTypes.map((vps, index) => {
                            const Icon = vps.icon;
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
                                                {vps.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                            {vps.title}
                                        </h3>
                                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                                            {vps.description}
                                        </p>
                                    </div>

                                    <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]">
                                        {vps.features.map((feat, fIndex) => (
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

            {/* ═══════════════ BENEFITS GRID ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-6 text-center hover:border-cyan-500/40 hover:bg-[#0A1628] transition-all duration-300"
                                >
                                    <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-cyan-400">
                                        <Icon size={26} />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{benefit.description}</p>
                                </div>
                            );
                        })}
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
                            Answers regarding Indian data centers, DDoS mitigation, scaling, and root access.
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
                        Launch Your High-Performance{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            NVMe VPS Server Today
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Get instant access to Tier-4 compute infrastructure with sub-15ms pan-India routing, unmetered DDoS protection, and 24/7 certified sysadmin support.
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

export default VPSServers;