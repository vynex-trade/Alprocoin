import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    Server,
    Cpu,
    Database,
    Zap,
    Shield,
    Award,
    Check,
    ArrowRight,
    ShoppingCart,
    CheckCircle2,
    HardDrive,
    Activity,
    Layers,
    Network,
    Lock,
    Flame,
    Globe,
    Gauge,
    Terminal,
    HelpCircle,
} from "lucide-react";

const DedicatedServers = () => {
    const { addItem } = useCart();
    const [addedPlan, setAddedPlan] = useState<string | null>(null);

    const plans = [
        {
            id: "dedicated-essential-xeon",
            name: "Essential Bare-Metal",
            price: 8999,
            period: "/month",
            badge: "Standard Entry",
            description: "Dedicated single-tenant server for web portals & production microservices.",
            specs: [
                "Intel Xeon E-2388G (8C / 16T @ 4.6GHz)",
                "32 GB DDR4 ECC Registered RAM",
                "2x 1TB NVMe PCIe Gen4 SSD (RAID-1)",
                "10 TB Monthly Bandwidth @ 1 Gbps",
                "Dedicated Out-of-Band IPMI / iDRAC",
                "1 Usable Static IPv4 + /64 IPv6",
                "1.2 Tbps DDoS Automated Scrubbing",
                "Tier-4 Delhi/NCR Datacenter Hosting",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "dedicated-performance-scalable",
            name: "Performance Bare-Metal",
            price: 14999,
            period: "/month",
            badge: "Most Popular",
            description: "High-throughput dual-socket ready bare-metal for databases & enterprise apps.",
            specs: [
                "Intel Xeon Silver 4314 (16C / 32T @ 3.4GHz)",
                "64 GB DDR4 ECC Registered RAM",
                "2x 2TB Enterprise NVMe SSD (Hardware RAID)",
                "20 TB Monthly Bandwidth @ 1 Gbps",
                "Hardware KVM-over-IP Remote Console",
                "2 Usable Static IPv4 + /64 IPv6",
                "NIXI & Extreme-IX Direct Peering",
                "99.99% Hardware Replacement SLA",
            ],
            popular: true,
            image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "dedicated-power-epyc",
            name: "Power EPYC Compute",
            price: 24999,
            period: "/month",
            badge: "High Performance",
            description: "Extreme multi-core AMD EPYC bare-metal for hypervisors, AI & big data processing.",
            specs: [
                "AMD EPYC 7543 (32C / 64T @ 3.7GHz Turbo)",
                "128 GB DDR4 ECC Registered RAM (8-Channel)",
                "4x 1.92TB Enterprise NVMe (RAID-10)",
                "30 TB Bandwidth @ 10 Gbps SFP+ Burst",
                "Redundant Dual Titanium Power Supplies",
                "4 Usable Static IPv4 + BGP Anycast Support",
                "Automated Daily Hardware Diagnostics",
                "24/7/365 Priority Tier-3 L3 NOC Support",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "dedicated-enterprise-dual-epyc",
            name: "Mission-Critical Enterprise",
            price: 49999,
            period: "/month",
            badge: "Flagship Bare Metal",
            description: "Maximum hardware density with PCIe Gen5 NVMe for financial & telecom backbones.",
            specs: [
                "Dual AMD EPYC 9354 (64C / 128T @ 3.8GHz)",
                "256 GB DDR5-4800 ECC Registered RAM",
                "4x 3.84TB PCIe Gen5 NVMe U.2 Enterprise",
                "Unmetered Bandwidth @ 10 Gbps Dedicated Uplink",
                "Hardware Security Module (HSM) Support",
                "Dedicated VLAN / Private Fiber Interconnect",
                "Custom BIOS & Microcode Tuning",
                "15-Minute Guaranteed Hardware Replacement",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
        },
    ];

    const serverTypes = [
        {
            icon: Server,
            title: "Raw Bare-Metal Hardware",
            description: "Zero hypervisor overhead, direct kernel execution, and 100% dedicated L1/L2/L3 CPU cache allocation for latency-sensitive applications.",
            features: [
                "Single-tenant physical isolation",
                "Direct bare-metal kernel access",
                "Custom OS (Ubuntu, RHEL, Proxmox, VMware ESXi)",
                "Root level IPMI / iDRAC 9 remote BIOS",
            ],
        },
        {
            icon: Cpu,
            title: "High-Core AMD EPYC / Intel Xeon",
            description: "Massive parallel computation with up to 128 physical cores, AVX-512 extensions, and deterministic clock performance.",
            features: [
                "AMD EPYC 9004 & Intel Xeon Scalable Gen 4",
                "High memory bandwidth (12-Channel DDR5)",
                "Optimal for Docker/Kubernetes container nodes",
                "Deterministic single-thread frequency",
            ],
        },
        {
            icon: Database,
            title: "Ultra-Fast NVMe Storage Clusters",
            description: "Enterprise U.2 / U.3 PCIe Gen4 & Gen5 NVMe solid-state storage delivering over 3.5 Million IOPS for transactional databases.",
            features: [
                "Hardware LSI MegaRAID with BBU cache",
                "Sustained 7,000 MB/s sequential write",
                "High endurance DWPD drive ratings",
                "Zero-throttle thermal cooling design",
            ],
        },
        {
            icon: Zap,
            title: "NVIDIA GPU Accelerator Nodes",
            description: "Specialized bare-metal workstations fitted with NVIDIA A100, H100, and L40S Tensor Core GPUs for deep learning and LLM fine-tuning.",
            features: [
                "Direct PCIe Gen5 x16 GPU lanes",
                "NVIDIA CUDA, cuDNN & TensorRT pre-configured",
                "PyTorch / TensorFlow hardware acceleration",
                "High-bitrate 8K video rendering & encoding",
            ],
        },
        {
            icon: Network,
            title: "Carrier-Neutral 10 Gbps BGP Uplink",
            description: "Direct Tier-1 carrier transit and peering across NIXI Delhi, NIXI Mumbai, Extreme-IX, and Tata Communications backbones.",
            features: [
                "Sub-2ms roundtrip latency across North India",
                "BGP routing & custom ASN announcement",
                "Multi-homed redundant fiber paths",
                "Free incoming bandwidth across all plans",
            ],
        },
        {
            icon: Shield,
            title: "24/7 Managed SysAdmin & NOC",
            description: "Optional complete lifecycle management including automated kernel security patching, firewall rules, and uptime monitoring.",
            features: [
                "Proactive 60-second ping telemetry monitoring",
                "CIS Benchmark OS security hardening",
                "Automated off-site snapshot backups",
                "Direct emergency engineer phone hotline",
            ],
        },
    ];

    const handleAddToCart = (plan: typeof plans[0]) => {
        addItem({
            id: plan.id,
            name: `${plan.name} (${plan.period})`,
            price: plan.price,
            category: "Dedicated Bare-Metal Servers",
        });
        setAddedPlan(plan.id);
        setTimeout(() => setAddedPlan(null), 2500);
    };

    return (
        <div className="min-h-screen bg-[#040814] text-[#1E2E48] selection:bg-[#FE7E02] selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1E2E48]">
                {/* Ambient Glows */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#0284C7]/20 to-[#FE7E02]/15 blur-[120px] pointer-events-none rounded-full" />
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#6366F1]/10 blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-inner shadow-cyan-500/10">
                        <span className="w-2 h-2 rounded-full bg-[#FE7E02] animate-pulse" />
                        TIER-4 BARE METAL INFRASTRUCTURE • 100% UNVIRTUALIZED DEDICATED HARDWARE
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                        Bare-Metal Dedicated Servers <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FDBA45]">
                            With Single-Tenant Hardware Isolation
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
                        Deploy high-frequency Intel Xeon Scalable & AMD EPYC bare-metal compute instances in Tier-4 datacenters across Delhi/NCR and Mumbai. Enjoy zero hypervisor penalty, full IPMI out-of-band console access, and redundant 10 Gbps uplinks with transparent Indian Rupee billing.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <a
                            href="#pricing"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
                        >
                            Configure Bare-Metal Plan
                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
                        >
                            Enterprise Custom Hardware Quote
                        </Link>
                    </div>

                    {/* Real-time Bare Metal Telemetry HUD */}
                    <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                                    LIVE BARE-METAL TELEMETRY • DELHI-NCR ZONE 1
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                                <span>IPMI: <strong className="text-white">v2.0 / HTML5 KVM</strong></span>
                                <span>CHASSIS: <strong className="text-white">Supermicro 1U SuperServer</strong></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">CPU SPEC</div>
                                <div className="text-lg font-bold text-white mt-1">AMD EPYC 9354</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">32C / 64T @ 3.80GHz</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">MEMORY SUBSYSTEM</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">256 GB DDR5</div>
                                <div className="text-xs text-[#94A3B8] mt-0.5">4800MHz ECC Reg 12-Ch</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">STORAGE IOPS</div>
                                <div className="text-lg font-bold text-white mt-1">3.8M IOPS</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">PCIe Gen5 NVMe RAID-10</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">NETWORK LATENCY</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">1.8 ms</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">NIXI Delhi Direct Peering</div>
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
                            TRANSPARENT INR PRICING
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Production-Grade Bare-Metal Configurations
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Every server includes dedicated unshared hardware, high-capacity NVMe arrays, full hardware root access, and 24/7 datacenter physical security.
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
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                                    </div>
                                    <p className="text-xs text-[#94A3B8] mb-6 min-h-[36px]">{plan.description}</p>

                                    <div className="mb-6 p-4 rounded-xl bg-[#0A1628] border border-[#1E2E48]">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                                                ₹{plan.price.toLocaleString("en-IN")}
                                            </span>
                                            <span className="text-xs text-[#94A3B8] font-mono">{plan.period}</span>
                                        </div>
                                        <div className="text-[11px] text-[#FE7E02] font-mono mt-1">
                                            + 18% GST • Monthly Billing
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        <p className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold">
                                            Hardware Specs:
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
                                            <ShoppingCart className="w-4 h-4" /> Provision Server
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-left">
                            <h4 className="text-base font-bold text-white">Need a Multi-Rack or Terabit Custom Configuration?</h4>
                            <p className="text-xs text-[#94A3B8] mt-1">
                                We design custom clustered bare-metal servers, private fiber cross-connects, and BGP AS announcement setups.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex items-center px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] whitespace-nowrap transition-all"
                        >
                            Contact Architect Hotline
                            <ArrowRight className="w-3.5 h-3.5 ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Hardware Architectural Features */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            ENTERPRISE CAPABILITIES
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Engineered for Zero Failure Tolerances
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Our hardware stack is assembled using Tier-1 server components from Supermicro, Dell EMC, Intel, and AMD.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {serverTypes.map((type, idx) => (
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

            {/* Datacenter Specifications Table */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            INFRASTRUCTURE METRICS
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-2 mb-4">
                            Datacenter Compliance & Network SLA
                        </h2>
                        <p className="text-[#94A3B8] text-sm sm:text-base">
                            Alprocoin India Pvt Ltd maintains ISO 27001, SOC 2 Type II, and PCI-DSS certified datacenter facilities.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48]">
                            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Globe className="text-[#FE7E02] w-5 h-5" /> Facility & Power Guarantees
                            </h4>
                            <ul className="space-y-3 text-xs sm:text-sm text-[#1E2E48]">
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">Datacenter Tier Rating:</span>
                                    <span className="font-mono font-bold text-white">Tier-4 (99.995% Uptime SLA)</span>
                                </li>
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">Power Redundancy:</span>
                                    <span className="font-mono text-white">2N UPS + Dual On-site Diesel Generators</span>
                                </li>
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">Cooling System:</span>
                                    <span className="font-mono text-white">N+1 Precision CRAC with Cold Aisle Containment</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-[#94A3B8]">Physical Security:</span>
                                    <span className="font-mono text-white">24/7 Armed Guard, Biometric Iris & Man-Traps</span>
                                </li>
                            </ul>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48]">
                            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Activity className="text-[#FE7E02] w-5 h-5" /> Network & DDoS Shield
                            </h4>
                            <ul className="space-y-3 text-xs sm:text-sm text-[#1E2E48]">
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">DDoS Mitigation Capacity:</span>
                                    <span className="font-mono font-bold text-[#FE7E02]">1.2+ Tbps Automated Inline Scrubbing</span>
                                </li>
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">Transit Upstreams:</span>
                                    <span className="font-mono text-white">Tata Comm, Airtel, Jio, Vodafone-Idea</span>
                                </li>
                                <li className="flex justify-between pb-2 border-b border-[#1E2E48]">
                                    <span className="text-[#94A3B8]">Direct Internet Exchanges:</span>
                                    <span className="font-mono text-white">NIXI Delhi, Extreme-IX, DE-CIX India</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-[#94A3B8]">IPv6 Allocation:</span>
                                    <span className="font-mono text-white">Native /64 Subnet Included on all nodes</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statutory & Call to Action Banner */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48] relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
                        <Lock className="w-3.5 h-3.5" /> STATUTORY COMPLIANT ENTERPRISE CLOUD HOSTING
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Ready to Provision Your Bare-Metal Cluster?
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Contact our senior infrastructure architects to configure customized hardware specifications, private rack cages, or 100 Gbps dedicated dark fiber interconnections.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Consult Dedicated Server Engineer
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

export default DedicatedServers;