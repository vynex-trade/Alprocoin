import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    Cloud,
    Globe,
    Database,
    Network,
    RefreshCw,
    Shield,
    Layers,
    Check,
    ArrowRight,
    ShoppingCart,
    CheckCircle2,
    Cpu,
    Zap,
    Activity,
    Server,
    Lock,
    Terminal,
} from "lucide-react";

const CloudCompute = () => {
    const { addItem } = useCart();
    const [addedPlan, setAddedPlan] = useState<string | null>(null);

    const plans = [
        {
            id: "cloudcompute-micro-instance",
            name: "Micro Cloud Instance",
            price: 299,
            period: "/month",
            badge: "Dev & Testing",
            description: "Lightweight KVM compute instance for micro-APIs, staging nodes, and low-traffic sites.",
            specs: [
                "1 vCPU (High-Frequency 3.4GHz+)",
                "1 GB DDR4 RAM",
                "25 GB Enterprise NVMe SSD",
                "500 GB Monthly Bandwidth @ 1 Gbps",
                "1 Dedicated IPv4 + Native /64 IPv6",
                "Instant Sub-Second API Provisioning",
                "Snapshot Backup & Custom ISO Support",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudcompute-standard-production",
            name: "Standard Production Node",
            price: 799,
            period: "/month",
            badge: "Most Popular",
            description: "Balanced compute instance optimized for production web apps, Docker, and eCommerce.",
            specs: [
                "2 vCPU Dedicated KVM Allocation",
                "4 GB High-Speed RAM",
                "50 GB Enterprise NVMe SSD Storage",
                "2 TB Monthly Bandwidth @ 1 Gbps",
                "Automated Weekly System Snapshots",
                "Virtual Private Cloud (VPC) Ready",
                "99.99% Hardware Uptime SLA",
            ],
            popular: true,
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudcompute-advanced-database",
            name: "Advanced Compute Node",
            price: 1799,
            period: "/month",
            badge: "High Performance",
            description: "High-memory compute instances for PostgreSQL, Redis caches, and heavy backend services.",
            specs: [
                "4 vCPU Multi-Threaded Core",
                "8 GB High-Speed RAM",
                "100 GB Enterprise NVMe Storage",
                "4 TB Monthly Bandwidth @ 1 Gbps",
                "Private VPC Subnet & Floating IP",
                "Prometheus & Grafana Metrics Agent",
                "24/7 Cloud Support Guarantee",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudcompute-scale-cluster",
            name: "Enterprise Scale Node",
            price: 3499,
            period: "/month",
            badge: "Auto-Scaling",
            description: "Heavy multi-core compute instance for Kubernetes clusters and high-traffic enterprise APIs.",
            specs: [
                "8 vCPU AMD EPYC Compute Core",
                "16 GB High-Speed RAM",
                "200 GB Enterprise NVMe Storage",
                "8 TB Monthly Bandwidth @ 1 Gbps",
                "Managed Cloud Load Balancer Included",
                "BGP Anycast Routing Support",
                "Direct L3 Cloud Architect Consultation",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
    ];

    const services = [
        {
            icon: Cloud,
            title: "Elastic Cloud Virtual Machines",
            description: "On-demand virtual compute instances powered by KVM virtualization with instant horizontal scaling, custom cloud-init scripts, and hourly or monthly INR billing.",
            features: [
                "Sub-3-second provisioning via REST API",
                "Non-disruptive live CPU/RAM hot-plugging",
                "Standardized Linux & Windows server images",
                "Zero long-term lock-in contracts",
            ],
        },
        {
            icon: Layers,
            title: "Managed Kubernetes (HKE)",
            description: "Fully automated, production-ready Kubernetes clusters with multi-master control planes, automated node repair, and native ingress load balancer integration.",
            features: [
                "Zero-fee managed control plane",
                "Automated node autoscaling groups",
                "Container CSI NVMe volume support",
                "Integrated Helm charts & Istio service mesh",
            ],
        },
        {
            icon: Database,
            title: "Managed Cloud Databases",
            description: "High-availability relational and NoSQL database instances for PostgreSQL, MySQL, MongoDB, and Redis with automatic failover and point-in-time recovery.",
            features: [
                "Multi-AZ synchronous replication",
                "Automated daily snapshot backups",
                "Sub-millisecond query latency",
                "End-to-end TLS 1.3 encryption at rest",
            ],
        },
        {
            icon: Network,
            title: "Software-Defined VPC & Gateways",
            description: "Isolated Virtual Private Clouds (VPC) with custom subnet routing, NAT gateways, WireGuard VPN tunnels, and private cross-region interconnects.",
            features: [
                "Micro-segmentation firewall rules",
                "Dedicated elastic floating IPv4 addresses",
                "Layer 4 / Layer 7 managed load balancers",
                "Internal 40 Gbps inter-VM backplane",
            ],
        },
        {
            icon: RefreshCw,
            title: "Auto-Scaling Traffic Clusters",
            description: "Intelligent horizontal pod and instance autoscaling that automatically provisions additional compute capacity during traffic surges without dropped packets.",
            features: [
                "Metric-driven scaling (CPU, RAM, RPS)",
                "Zero-downtime rolling deployments",
                "Health-check based auto-healing",
                "Predictive scaling algorithms",
            ],
        },
        {
            icon: Shield,
            title: "Single-Tenant Private Cloud",
            description: "Dedicated hypervisor hardware clusters customized for enterprise compliance, healthcare (HIPAA), and banking (RBI / PCI-DSS) data sovereignty.",
            features: [
                "100% single-tenant hardware isolation",
                "Custom hypervisor governance (OpenStack/Proxmox)",
                "Hardware Security Module (HSM) key storage",
                "Auditable compliance log telemetry",
            ],
        },
    ];

    const handleAddToCart = (plan: typeof plans[0]) => {
        addItem({
            id: plan.id,
            name: `${plan.name} (${plan.period})`,
            price: plan.price,
            category: "Cloud Compute",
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
                        ELASTIC CLOUD COMPUTE • SUB-SECOND INSTANT PROVISIONING
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                        Next-Gen Cloud Compute Instances <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FDBA45]">
                            Powered by KVM & AMD EPYC
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
                        Deploy high-frequency cloud virtual machines, auto-scaling Kubernetes nodes, and multi-region compute clusters with sub-second API provisioning, VPC isolation, and transparent hourly or monthly INR billing starting at just ₹299/month.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <a
                            href="#pricing"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
                        >
                            Explore Compute Instances
                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
                        >
                            Enterprise Migration & Hybrid Quote
                        </Link>
                    </div>

                    {/* Cloud Orchestrator Telemetry HUD */}
                    <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                                    CLOUD CONTROL PLANE • OPENSTACK KVM CLUSTER
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                                <span>API STATUS: <strong className="text-[#FE7E02]">200 OK (2.8s Spin-up)</strong></span>
                                <span>ZONE: <strong className="text-white">IN-DEL-01A (Delhi NCR)</strong></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">HYPERVISOR</div>
                                <div className="text-lg font-bold text-white mt-1">KVM Enterprise</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">Zero RAM Overcommit</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">LIVE MIGRATION</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">Active (Zero-Loss)</div>
                                <div className="text-xs text-[#94A3B8] mt-0.5">Memory Snapshot Sync</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">VPC BACKBONE</div>
                                <div className="text-lg font-bold text-white mt-1">40 Gbps Mesh</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">WireGuard Encrypted</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">UPTIME METRIC</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">99.995%</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">SLA Backed In-Contract</div>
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
                            PREDICTABLE CLOUD BILLING
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Cloud Compute Packages in Indian Rupees
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            No hidden dollar conversion fees or surprise network egress invoices. Simple, transparent cloud compute pricing.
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
                                            + 18% GST • Pay As You Grow
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        <p className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold">
                                            Instance Specs:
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
                                            <ShoppingCart className="w-4 h-4" /> Deploy Instance
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cloud Services Breakdown */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            CLOUD SERVICE MATRIX
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Complete Cloud Infrastructure Stack
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Everything you need to build, scale, and secure enterprise applications in the cloud.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <div
                                key={idx}
                                className="bg-[#060D1A] rounded-2xl p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 group hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                    <service.icon size={26} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{service.description}</p>
                                <div className="space-y-2.5 pt-4 border-t border-[#1E2E48]/60">
                                    {service.features.map((feature, fIndex) => (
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
                        <Lock className="w-3.5 h-3.5" /> ISO 27001 & SOC 2 COMPLIANT INDIAN CLOUD
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Migrate Your Infrastructure to Haryvion Cloud
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Our certified cloud engineers provide zero-downtime migration from AWS, Azure, Google Cloud, and on-premises VMware environments.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Request Free Cloud Migration Audit
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
                        >
                            Talk to Cloud Specialist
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

export default CloudCompute;