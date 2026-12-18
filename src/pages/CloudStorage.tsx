import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    Box,
    Folder,
    Database,
    Archive,
    Shield,
    Zap,
    Check,
    ArrowRight,
    ShoppingCart,
    CheckCircle2,
    Lock,
    Layers,
    HardDrive,
    Globe,
    FileCheck,
    RefreshCw,
    Server,
    Activity,
} from "lucide-react";

const CloudStorage = () => {
    const { addItem } = useCart();
    const [addedPlan, setAddedPlan] = useState<string | null>(null);

    const plans = [
        {
            id: "cloudstorage-s3-basic",
            name: "S3 Basic Object Tier",
            price: 199,
            period: "/month",
            badge: "Starter Tier",
            description: "S3-compatible object storage for website assets, static files, and media uploads.",
            specs: [
                "100 GB High-Speed NVMe Storage",
                "100% AWS S3 API Compatible",
                "1 TB Monthly Egress Bandwidth",
                "99.999999999% (11 9s) Durability",
                "Multi-Part Upload & Presigned URLs",
                "TLS 1.3 In-Flight Encryption",
                "Zero Egress Fees between Haryvion Nodes",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudstorage-s3-growth",
            name: "S3 Growth Storage",
            price: 599,
            period: "/month",
            badge: "Most Popular",
            description: "High-throughput object & file storage for active business applications and media streaming.",
            specs: [
                "500 GB High-Speed NVMe Storage",
                "100% AWS S3 & MinIO Compatible",
                "5 TB Monthly Global Egress",
                "Global Edge CDN Acceleration",
                "Object Lifecycle Rules & Expiration",
                "Object Versioning & Bucket Version Lock",
                "99.99% Availability Service SLA",
            ],
            popular: true,
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudstorage-business-multitier",
            name: "Business Multi-Tier",
            price: 1499,
            period: "/month",
            badge: "High Volume",
            description: "Unified Object + High-IOPS Block Storage volumes for database snapshots and container storage.",
            specs: [
                "2 TB Unified Storage (Object + Block)",
                "Attachable NVMe Block Volumes (10,000 IOPS)",
                "10 TB Monthly Global Egress",
                "POSIX Compliant Distributed File (NFS)",
                "Instant Point-in-Time Snapshots",
                "Server-Side Encryption with KMS (SSE-KMS)",
                "24/7 Priority Data Engineering Support",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: "cloudstorage-enterprise-archival",
            name: "Enterprise Compliance Tier",
            price: 3999,
            period: "/month",
            badge: "Petabyte Ready",
            description: "Petabyte-scale archival storage with immutable WORM lock for financial and legal records.",
            specs: [
                "10 TB Geo-Redundant S3 Storage",
                "Immutable WORM Bucket Lock (Compliance)",
                "Unlimited Inter-Cloud Transfer",
                "Cross-Region Erasure Coding (8+4)",
                "Custom Dedicated Bucket Endpoints",
                "Dedicated VPC Private Storage Peering",
                "RBI & SEBI Data Sovereignty Certified",
            ],
            popular: false,
            image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
        },
    ];

    const storageTypes = [
        {
            icon: Box,
            title: "S3-Compatible Object Storage",
            description: "Massively scalable object storage for documents, videos, backups, and machine learning datasets compatible with existing AWS S3 SDKs, rclone, and MinIO.",
            features: [
                "100% S3 API & Boto3 compatible",
                "11 9s (99.999999999%) data durability",
                "Multi-part parallel uploads",
                "Built-in Cloudflare & Fastly CDN peering",
            ],
        },
        {
            icon: Database,
            title: "High-IOPS NVMe Block Volumes",
            description: "Ultra-low latency SSD block storage volumes that attach directly to Haryvion Cloud VPS and Dedicated Servers with sub-millisecond seek times.",
            features: [
                "Up to 100,000 Read/Write IOPS per volume",
                "Hot-expandable without server restarts",
                "Crash-consistent instant snapshotting",
                "Hardware NVMe-oF network fabric",
            ],
        },
        {
            icon: Folder,
            title: "Distributed POSIX File Storage",
            description: "Shared network file systems (NFSv4 & SMB) accessible simultaneously across hundreds of compute instances and container pods.",
            features: [
                "Simultaneous multi-node Read/Write (RWX)",
                "Full POSIX filesystem compliance",
                "Automated directory quotas & permissions",
                "Optimized for media encoding & CI/CD",
            ],
        },
        {
            icon: Archive,
            title: "Immutable WORM & Backup Archival",
            description: "Long-term cold storage with Write-Once-Read-Many (WORM) governance locks to protect against ransomware and satisfy statutory compliance.",
            features: [
                "Tamper-proof object lock retention",
                "Automated tiering from Hot to Deep Cold",
                "Integrated deduplication & compression",
                "Cross-region disaster recovery replication",
            ],
        },
        {
            icon: Shield,
            title: "Private Dedicated Storage Clusters",
            description: "Isolated Ceph / ZFS storage clusters deployed on dedicated bare-metal hardware for enterprises with strict compliance boundaries.",
            features: [
                "100% isolated single-tenant disks",
                "Customer-managed AES-256 encryption keys",
                "Custom IOPS & bandwidth provisioning",
                "Direct dark-fiber SAN integration",
            ],
        },
        {
            icon: Zap,
            title: "Zero-Egress Data Interconnect",
            description: "Transfer unlimited data between your compute instances, databases, and object storage buckets within the Haryvion cloud with zero bandwidth fees.",
            features: [
                "₹0 internal data transfer tax",
                "Internal 40 Gbps storage backbone",
                "Global edge caching endpoints",
                "Predictable flat INR storage invoices",
            ],
        },
    ];

    const handleAddToCart = (plan: typeof plans[0]) => {
        addItem({
            id: plan.id,
            name: `${plan.name} (${plan.period})`,
            price: plan.price,
            category: "Cloud Storage",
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
                        ENTERPRISE CLOUD STORAGE • 99.999999999% (11 9s) DURABILITY
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                        S3-Compatible Object & <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FDBA45]">
                            High-IOPS Block Cloud Storage
                        </span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
                        Store petabyte-scale unstructured data, attach high-throughput NVMe block volumes, and automate immutable backup compliance across Tier-4 Indian datacenters with zero egress tax starting at just ₹199/month.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                        <a
                            href="#pricing"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
                        >
                            View Storage Pricing
                            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
                        >
                            Petabyte Enterprise Storage Quote
                        </Link>
                    </div>

                    {/* S3 & Storage Telemetry HUD */}
                    <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                                    S3 OBJECT STORAGE FABRIC • MULTI-AZ ERASURE CODED (8+4)
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                                <span>ENCRYPTION: <strong className="text-white">AES-256 SSE-S3 / SSE-KMS</strong></span>
                                <span>EGRESS TAX: <strong className="text-[#FE7E02]">₹0 (Free Internal)</strong></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">DURABILITY SLA</div>
                                <div className="text-lg font-bold text-white mt-1">11 Nines (99.999999999%)</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">Geo-Distributed Replicas</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">THROUGHPUT AGGREGATE</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">12.8 GB/s Read</div>
                                <div className="text-xs text-[#94A3B8] mt-0.5">NVMe Storage Tiering</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">API COMPATIBILITY</div>
                                <div className="text-lg font-bold text-white mt-1">100% S3 API</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">AWS SDK, MinIO & rclone</div>
                            </div>
                            <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                                <div className="text-xs text-[#94A3B8] font-mono">BLOCK IOPS BURST</div>
                                <div className="text-lg font-bold text-[#FE7E02] mt-1">100,000 IOPS</div>
                                <div className="text-xs text-[#FE7E02] mt-0.5">&lt;0.5ms Read Latency</div>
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
                            PREDICTABLE STORAGE PRICING
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Cloud Storage Plans in Indian Rupees
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Scalable S3-compatible object, block, and archival storage with transparent INR billing and zero egress penalties.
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
                                            + 18% GST • Additional Storage ₹4/GB
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8">
                                        <p className="text-xs font-mono text-[#FE7E02] uppercase tracking-wider font-semibold">
                                            Storage Features:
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
                                            <ShoppingCart className="w-4 h-4" /> Provision Storage
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Storage Architecture Types */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            STORAGE CLASSIFICATIONS
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Engineered for Every Workload & Compliance Requirement
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            From hot transactional NVMe block storage to geo-redundant S3 object archives.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {storageTypes.map((type, idx) => (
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
                        <Lock className="w-3.5 h-3.5" /> 100% DATA SOVEREIGNTY IN INDIA
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Protect & Scale Your Enterprise Data
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Talk with our data storage architects to calculate custom multi-terabyte volume discounts, hybrid S3 gateways, or S3 bucket replication across multiple datacenters.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Consult Storage Architect
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
                        >
                            WhatsApp Data Team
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

export default CloudStorage;