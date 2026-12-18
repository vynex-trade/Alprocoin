import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import {
    ArrowRight,
    Check,
    Star,
    Users,
    Layers,
    Code2,
    Zap,
    ShieldCheck,
    Globe,
    Rocket,
    ShoppingCart,
    MessageCircle,
    PhoneCall,
    ChevronDown,
    CheckCircle2,
    Building2,
    Database,
    Boxes,
    FileSpreadsheet,
    FileCheck2,
    Cpu,
    BarChart3,
    Lock,
    Workflow,
    Sparkles,
    Server,
    Activity,
    Terminal,
    Receipt,
    UserCheck,
    Network
} from "lucide-react";

const ErpCrmSolutions = () => {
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
            category: "ERP & CRM Solutions",
        });
        setAddedItem(plan.id);
        setTimeout(() => {
            setAddedItem(null);
        }, 2500);
    };

    const plans = [
        {
            id: "basic-crm-core",
            name: "Basic CRM Starter Suite",
            price: 49999,
            period: "Turnkey Implementation",
            description: "Centralized customer database, lead pipelines, email automation, and sales performance dashboard.",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Lead Capture & Pipeline Scoring",
                "Unified Contact & Company 360° DB",
                "Automated Email & WhatsApp Alerts",
                "Sales KPI Reporting & Analytics",
                "Role-Based Access Control (RBAC)",
                "30 Days Post-Deployment SLA Support",
            ],
            popular: false,
            allowCart: true,
        },
        {
            id: "custom-enterprise-crm",
            name: "Custom Enterprise CRM",
            price: 99999,
            period: "Tailored Multi-Stage System",
            description: "Custom sales workflows, multi-channel inbound routing, customer journey maps, and VoIP integration.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Bespoke Multi-Team Deal Pipelines",
                "IVR & Call Recording Bridge Integration",
                "Two-Way WhatsApp Cloud API Sync",
                "Automated Lead Assignment Engine",
                "REST API Connectors (Zapier / Webhooks)",
                "90 Days Dedicated SLA & Training",
            ],
            popular: true,
            allowCart: false,
        },
        {
            id: "business-modular-erp",
            name: "Business Modular ERP Suite",
            price: 249999,
            period: "Full-Scale Operational ERP",
            description: "End-to-end operational software connecting inventory, supply chain, automated GST billing, and HRMS.",
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Multi-Warehouse Inventory & SKU Barcodes",
                "Statutory GST E-Invoicing & E-Way Bills",
                "HRMS, Biometric Logs & Automated Payroll",
                "Vendor Procurement & Purchase Orders",
                "Financial Balance Sheet & Ledger Sync",
                "6 Months 24/7 SLA & Legacy Migration",
            ],
            popular: false,
            allowCart: false,
        },
        {
            id: "enterprise-multi-branch-erp",
            name: "Multi-Branch Enterprise ERP Ecosystem",
            price: 499999,
            period: "Bespoke Conglomerate Scale",
            description: "High-throughput distributed ERP with real-time multi-branch synchronization, AI demand forecasting, and SAP/Tally bridges.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            specs: [
                "Multi-Entity & Multi-Currency Architecture",
                "AI-Powered Demand & Reorder Forecasting",
                "Tally Prime / SAP / Zoho Real-Time Bridges",
                "Zero-Trust Encryption & Field-Level Security",
                "Custom Mobile Field Worker Apps (iOS/Android)",
                "Dedicated Engineering Pod & 1 Year 24/7 SLA",
            ],
            popular: false,
            allowCart: false,
        },
    ];

    const services = [
        {
            icon: Users,
            badge: "Lead & Deal Flow",
            title: "Custom CRM Systems",
            description: "Custom sales pipelines, lead scoring algorithms, 360° customer relationship history, and automated omni-channel follow-ups.",
            features: ["Custom Deal Stages", "Lead Auto-Distribution", "Email & SMS Sequences", "Real-Time Win/Loss Metrics"],
        },
        {
            icon: Boxes,
            badge: "Supply Chain",
            title: "Modular ERP Inventory & Warehousing",
            description: "Real-time stock level synchronization across multiple warehouses with batch tracking, barcode scanning, and auto-reorder triggers.",
            features: ["Multi-Location Warehousing", "Barcode & QR Scanning", "Low Stock & Reorder Triggers", "Bill of Materials (BOM)"],
        },
        {
            icon: Receipt,
            badge: "Statutory Compliance",
            title: "Automated GST Invoicing & Accounting",
            description: "Eliminate manual bookkeeping with automated GST-compliant e-invoicing, E-Way bills, multi-party ledger tracking, and payment gateways.",
            features: ["Govt GST Portal Direct API", "E-Way Bill Generation", "Automated Recurring Billing", "Bank Reconciliation"],
        },
        {
            icon: UserCheck,
            badge: "Workforce Management",
            title: "HRMS & Automated Payroll Engine",
            description: "Comprehensive employee records, biometric attendance machine integration, leave management, automated PF/ESI/TDS calculations, and salary slip dispatch.",
            features: ["Biometric Device API Sync", "Automated Salary Slips", "Statutory PF / ESI / TDS", "Employee Self-Service App"],
        },
        {
            icon: Workflow,
            badge: "Process Automation",
            title: "Business Workflow Automation",
            description: "Replace error-prone manual spreadsheets with multi-tier approval chains, document generation, and digital signature workflows.",
            features: ["Multi-Level Approval Hierarchies", "Audit Trail & Version History", "Automated PDF Quotations", "Custom Status Automations"],
        },
        {
            icon: Network,
            badge: "API Bridge",
            title: "Omnichannel Integration Hub",
            description: "Seamless bi-directional synchronization with Tally Prime, Zoho Books, SAP, Shopify, Razorpay, WhatsApp Business, and private databases.",
            features: ["Tally Prime XML/ODBC Bridge", "E-Commerce Order Sync", "Payment Gateway Webhooks", "WhatsApp Cloud Bot API"],
        },
    ];

    const process = [
        {
            step: "01",
            title: "Workflow Mapping & Gap Audit",
            time: "Phase 1",
            description: "We audit your existing spreadsheet sheets, operational bottlenecks, departmental dependencies, and role access structures.",
        },
        {
            step: "02",
            title: "Data Modeling & Architecture",
            time: "Phase 2",
            description: "Design relational database schemas, multi-tier approval matrices, custom report dashboards, and role security boundaries.",
        },
        {
            step: "03",
            title: "Custom Build & Integrations",
            time: "Phase 3",
            description: "Modular development with live bi-weekly milestone demos, API bridge configurations, and biometric/WhatsApp integrations.",
        },
        {
            step: "04",
            title: "Data Migration & Go-Live",
            time: "Phase 4",
            description: "Secure legacy data scrubbing, staff training workshops, parallel run validation, and production cutover under full SLA guarantee.",
        },
    ];

    const faqs = [
        {
            q: "Why build a custom ERP/CRM instead of subscribing to Salesforce or SAP?",
            a: "Commercial off-the-shelf SaaS systems charge punishing recurring per-user monthly subscription fees ($50–$300/user/month), and force you to bend your established workflows to match their rigid software. With a custom ERP/CRM from Alprocoin India Pvt Ltd, you enjoy 100% intellectual property ownership, zero per-user recurring license fees, infinite customization, and direct integration with your existing Indian GST/banking infrastructure.",
        },
        {
            q: "How does the ERP handle Indian GST compliance and E-Way bills?",
            a: "Our ERP suites integrate directly with the GST System APIs (NIC / ASP-GSP gateways) to generate IRN e-invoices, QR codes, and E-Way bills directly from the billing screen in one click, eliminating duplicate data entry and reconciliation errors.",
        },
        {
            q: "Can our existing data from Excel spreadsheets or Tally be migrated?",
            a: "Yes. Our engineering team conducts end-to-end data sanitization, schema mapping, and automated script migrations from Excel, Tally Prime, Zoho, or legacy SQL databases so you start with 100% of your historical accounts, customer logs, and inventory data intact.",
        },
        {
            q: "Can field sales and warehouse operators use mobile apps?",
            a: "Yes. We build responsive cross-platform mobile companion apps (Android & iOS) enabling field executives to log leads, scan inventory barcodes, generate on-the-spot quotations, and capture customer digital signatures even in offline mode.",
        },
        {
            q: "What role-based access control (RBAC) and security safeguards are included?",
            a: "Every custom ERP/CRM is fortified with AES-256 database encryption, field-level access permissions, IP whitelisting, two-factor authentication (2FA), and complete immutable audit logs recording every edit, export, and delete action.",
        },
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200" ref={sectionRef}>
            <Navbar />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#060D1A] via-[#040814] to-[#040814]">
                {/* Ambient Glows */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-indigo-600/0 blur-[130px] pointer-events-none" />
                <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column */}
                        <div className="lg:col-span-7">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md">
                                <Building2 size={13} className="text-cyan-400 animate-pulse" />
                                <span>Enterprise Resource Planning & Custom CRM</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                                Automate Your{" "}
                                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                                    Business Operations
                                </span>{" "}
                                Without Spreadsheets
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
                                Eliminate operational fragmentation and recurring per-user SaaS license fees.{" "}
                                <strong className="text-white font-medium">Alprocoin India Pvt Ltd</strong> builds custom ERP & CRM solutions tailored to your exact manufacturing, retail, logistics, and corporate workflows.
                            </p>

                            {/* Badges / Tech Highlights */}
                            <div className="flex flex-wrap gap-2.5 mb-10">
                                {[
                                    { label: "Zero Per-User Licensing", icon: Lock },
                                    { label: "Automated GST & E-Way Bills", icon: Receipt },
                                    { label: "Biometric HRMS & Payroll", icon: UserCheck },
                                    { label: "Tally / Zoho / SAP Bridge", icon: Network },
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
                                    Explore ERP / CRM Plans
                                </a>
                                <a
                                    href="https://wa.me/919257112126"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] text-slate-100 hover:text-white hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <MessageCircle size={17} className="text-emerald-400" />
                                    Instant WhatsApp Consultation
                                </a>
                            </div>
                        </div>

                        {/* Right Telemetry / Live ERP Dashboard Graphic */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl bg-[#060D1A]/90 border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-xl">
                                {/* HUD Header */}
                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48] mb-5">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                        <span className="text-xs font-mono text-slate-400 ml-2">enterprise-erp-core.live</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        ALL MODULES SYNCED
                                    </span>
                                </div>

                                {/* Operations Telemetry */}
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">CRM Deal Pipeline</div>
                                        <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5">
                                            <BarChart3 size={15} /> ₹48.2L Active
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">GST Portal Sync</div>
                                        <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                                            <Receipt size={15} /> 100% Validated
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Inventory Nodes</div>
                                        <div className="text-base font-bold text-sky-300 flex items-center gap-1.5">
                                            <Boxes size={15} /> 8 Warehouses Live
                                        </div>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-[#040814] border border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-slate-400 mb-1">Security Standard</div>
                                        <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                                            <ShieldCheck size={15} /> AES-256 + RBAC
                                        </div>
                                    </div>
                                </div>

                                {/* ERP Activity Stream */}
                                <div className="p-4 rounded-xl bg-[#030610] border border-[#1E2E48] font-mono text-xs space-y-2 text-slate-300">
                                    <div className="flex items-center justify-between text-slate-400 border-b border-[#1E2E48]/60 pb-1.5">
                                        <span>TRANSACTION EVENT</span>
                                        <span>LATENCY</span>
                                    </div>
                                    <div className="flex items-center justify-between text-emerald-400">
                                        <span className="flex items-center gap-1.5"><CheckCircle2 size={12} /> GST E-Invoice #INV-2026-8911 generated</span>
                                        <span>24ms</span>
                                    </div>
                                    <div className="flex items-center justify-between text-cyan-300">
                                        <span className="flex items-center gap-1.5"><Users size={12} /> Lead auto-assigned: High Priority Deal</span>
                                        <span>12ms</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sky-300">
                                        <span className="flex items-center gap-1.5"><Boxes size={12} /> Stock replenished: SKU-9904 (Delhi WH)</span>
                                        <span>18ms</span>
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

            {/* ═══════════════ MODULES / WHAT WE BUILD ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]/60">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Layers size={13} />
                            <span>Full Modular Architecture</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Enterprise Software Modules{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                We Engineer
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Every business workflow is uniquely crafted. We deploy interoperable, plug-and-play ERP & CRM modules engineered around your operations.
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
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Workflow size={13} />
                            <span>Implementation Blueprint</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Our 4-Stage{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                ERP/CRM Rollout Process
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            A risk-free migration framework ensuring zero business interruption and complete operational continuity.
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

            {/* ═══════════════ PRICING & CART PLANS ═══════════════ */}
            <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] relative border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <Sparkles size={13} />
                            <span>Investment Packages</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                            Transparent ERP & CRM{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
                                Implementation Plans
                            </span>
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Direct checkout for starter CRM packages under ₹50,000. Comprehensive multi-module ERP platforms quoted bespoke with strict SLA commitments.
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
                                            <span className="text-[10px] font-normal text-slate-400 ml-1 font-mono">
                                                + 18% GST
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-cyan-400 font-mono mt-0.5">{plan.period}</div>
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
                                    {plan.allowCart ? (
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
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 bg-[#0A1628] hover:bg-[#0E2038] text-white border border-[#1E2E48] hover:border-cyan-500/50 transition-all duration-300"
                                        >
                                            <MessageCircle size={15} className="text-cyan-400" />
                                            Contact Enterprise Sales
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        <span>All corporate software agreements executed by Alprocoin India Pvt Ltd (CIN: U62020DC2026PTC474177).</span>
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] relative border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
                            <MessageCircle size={13} />
                            <span>Enterprise FAQ</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-400 text-sm">
                            Clear answers regarding ERP data migration, GST compliance, hosting security, and intellectual property.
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
                        <Rocket size={30} />
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
                        Ready to Build an ERP That Fits{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                            Your Actual Workflow?
                        </span>
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                        Partner with Alprocoin India Pvt Ltd for bespoke ERP and CRM engineering that eliminates spreadsheets, streamlines billing, and scales without per-seat licensing penalties.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Start Your Custom Build
                            <ArrowRight size={16} />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 text-slate-100 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <MessageCircle size={16} className="text-emerald-400" />
                            WhatsApp: +91 92571 12126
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

export default ErpCrmSolutions;