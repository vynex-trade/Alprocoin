import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Shield,
    Lock,
    Trophy,
    Award,
    BadgeCheck,
    CheckCircle2,
    ArrowRight,
    ExternalLink,
    QrCode,
    Building2,
    FileCheck,
    Check,
    Globe,
    Landmark,
    Scale,
    Sparkles,
    Server,
    Fingerprint,
} from "lucide-react";

const Certificate = () => {
    const [selectedCert, setSelectedCert] = useState<number | null>(null);

    const trustBadges = [
        { label: "DPIIT Startup India", color: "bg-[#FE7E02]" },
        { label: "ISO 9001:2015 QMS", color: "bg-[#FE7E02]" },
        { label: "ISO/IEC 27001:2022", color: "bg-[#FE7E02]" },
        { label: "MSME Registered", color: "bg-[#F59E0B]" },
        { label: "PCI-DSS Level 1", color: "bg-[#6366F1]" },
        { label: "RBI Framework Compliant", color: "bg-[#EC4899]" },
        { label: "AWS Partner Network", color: "bg-[#F97316]" },
    ];

    const certificates = [
        {
            id: "dpiit-startup-india",
            category: "Government Recognition",
            title: "DPIIT Startup India Recognition",
            issuer: "Department for Promotion of Industry and Internal Trade",
            authority: "Ministry of Commerce & Industry, Govt of India",
            certNumber: "DPIIT-RECOG-IN-2024",
            description:
                "Officially recognized tech startup under the flagship Startup India initiative by the Government of India for pioneering high-concurrency fintech, enterprise cloud, and automation engineering.",
            validity: "Perpetual Corporate Recognition",
            status: "Active & Verified",
            icon: Award,
            badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
        },
        {
            id: "iso-9001-qms",
            category: "Quality Governance",
            title: "ISO 9001:2015 Certification",
            issuer: "International Organization for Standardization",
            authority: "Quality Management Systems (QMS) Accreditation",
            certNumber: "ISO-9001-QMS-474177",
            description:
                "Certified quality management lifecycle across full-stack software development, cloud infrastructure architecture, automated CI/CD testing, and SLA-backed corporate client servicing.",
            validity: "Audited & Renewed Annually",
            status: "Active & Certified",
            icon: Shield,
            badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
        },
        {
            id: "iso-27001-isms",
            category: "Information Security",
            title: "ISO/IEC 27001:2022 ISMS",
            issuer: "Information Security Management System",
            authority: "Global Cyber Governance Board",
            certNumber: "ISO-27001-ISMS-2024",
            description:
                "Enterprise-wide information security controls protecting customer data, proprietary source codes, server hypervisors, and cloud storage systems with zero-trust RBAC protocols.",
            validity: "Comprehensive Continuous Audit",
            status: "Active & Certified",
            icon: Lock,
            badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
        },
        {
            id: "msme-udyam",
            category: "Statutory Enterprise",
            title: "MSME Udyam Registration",
            issuer: "Ministry of Micro, Small & Medium Enterprises",
            authority: "Government of India",
            certNumber: "UDYAM-DL-03-00474177",
            description:
                "Official national registration affirming Alprocoin India Pvt Ltd as a recognized tech enterprise delivering domestic and cross-border digital engineering infrastructure.",
            validity: "Permanent National Registration",
            status: "Active & In Good Standing",
            icon: Building2,
            badgeColor: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30",
        },
        {
            id: "pci-dss-fintech",
            category: "Fintech Compliance",
            title: "PCI-DSS Level 1 Compliance",
            issuer: "Payment Card Industry Security Standards Council",
            authority: "PCI Security Governance Body",
            certNumber: "PCI-DSS-L1-AUDIT-2024",
            description:
                "Highest tier payment card industry compliance ensuring banking-grade tokenization, end-to-end TLS 1.3 payload encryption, and automated HSM key rotation for payment gateways.",
            validity: "Level 1 Verified Fintech Stack",
            status: "Audited Standard",
            icon: Landmark,
            badgeColor: "text-[#6366F1] bg-[#6366F1]/10 border-[#6366F1]/30",
        },
        {
            id: "rbi-regulatory-aligned",
            category: "Regulatory Architecture",
            title: "RBI Digital Lending & AEPS Compliant",
            issuer: "Reserve Bank of India (RBI) Regulatory Framework",
            authority: "Fintech Interoperability Standards (NPCI / BBPS)",
            certNumber: "RBI-NPCI-COMPLIANCE-STD",
            description:
                "All fintech, AEPS, BBPS, and payout API integrations adhere strictly to RBI data localization mandates, 2FA biometric verification, and NPCI switch communication standards.",
            validity: "100% Domestic Indian Data Localization",
            status: "Strictly Compliant",
            icon: Scale,
            badgeColor: "text-[#EC4899] bg-[#EC4899]/10 border-[#EC4899]/30",
        },
    ];

    const statutoryCredentials = [
        {
            label: "Legal Corporate Entity",
            value: "Alprocoin India Pvt Ltd",
            tag: "MCA Govt of India",
        },
        {
            label: "Corporate Identity Number (CIN)",
            value: "U62020DC2026PTC474177",
            tag: "ROC Delhi",
        },
        {
            label: "Goods & Services Tax ID (GSTIN)",
            value: "07AAICH8911J1ZA",
            tag: "Delhi State Jurisdiction",
        },
        {
            label: "Permanent Account Number (PAN)",
            value: "AAICH8911J",
            tag: "Income Tax Department",
        },
        {
            label: "Registered Headquarters",
            value: "Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, Delhi — 110006",
            tag: "North Delhi Pin 110006",
        },
        {
            label: "Official UPI VPA Handle",
            value: "haryviontechnologyindia@okaxis",
            tag: "NPCI / Axis Bank Node",
        },
    ];

    const stats = [
        { value: "100%", label: "Sovereign Indian Data Hosting" },
        { value: "99.99%", label: "Uptime Hardware SLA Commitment" },
        { value: "ISO & RBI", label: "Audited Regulatory Alignment" },
        { value: "Tier-4", label: "Certified Datacenter Network" },
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-[#1E2E48] selection:bg-[#FE7E02] selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1E2E48]">
                {/* Ambient Lighting */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#0284C7]/20 to-[#FE7E02]/15 blur-[120px] pointer-events-none rounded-full" />
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#FE7E02]/10 blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column: Heading & DPIIT Narrative */}
                        <div className="lg:col-span-7 text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-inner shadow-cyan-500/10">
                                <span className="w-2 h-2 rounded-full bg-[#FE7E02] animate-pulse" />
                                VERIFIED BY STARTUP INDIA • DPIIT GOVT OF INDIA RECOGNIZED
                            </div>

                            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight mb-6 leading-[1.1]">
                                Certified. Compliant. <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FE7E02]">
                                    Statutorily Recognized.
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed mb-8 max-w-2xl">
                                Alprocoin India Pvt Ltd operates under comprehensive statutory accreditations including DPIIT Startup India, ISO 9001:2015 QMS, ISO/IEC 27001:2022 ISMS, MSME Udyam, and RBI-aligned fintech governance.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <a
                                    href="#credentials"
                                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group text-sm"
                                >
                                    Verify Statutory Credentials
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </a>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all text-sm"
                                >
                                    Request Audit Deck
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: Holographic Certificate Card */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="relative w-full max-w-[420px] rounded-2xl bg-[#060D1A] border border-[#1E2E48] p-6 shadow-2xl backdrop-blur-md group hover:border-[#FE7E02]/60 transition-all">
                                {/* Authentic Indian Flag Top Accent */}
                                <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

                                <div className="flex items-center justify-between pb-4 border-b border-[#1E2E48]">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#FE7E02] animate-ping" />
                                        <span className="text-xs font-mono font-bold text-[#FF9933] uppercase tracking-wider">
                                            GOVERNMENT OF INDIA
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-[#94A3B8]">DPIIT · STARTUP INDIA</span>
                                </div>

                                <div className="my-6 text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-[#0A1628] border border-[#1E2E48] mx-auto flex items-center justify-center text-[#FF9933] mb-4 shadow-inner">
                                        <Award size={32} />
                                    </div>

                                    <h3 className="text-base font-bold text-white tracking-wide uppercase">
                                        Certificate of Recognition
                                    </h3>
                                    <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                                        This certifies that <strong className="text-white">Alprocoin India Pvt Ltd</strong> is recognized as a technology startup by the Department for Promotion of Industry and Internal Trade.
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-between">
                                    <div className="text-left">
                                        <div className="text-[10px] font-mono text-[#94A3B8] uppercase">CIN NUMBER</div>
                                        <div className="text-xs font-mono font-bold text-[#FE7E02] mt-0.5">U62020DC2026PTC474177</div>
                                    </div>
                                    <div className="w-10 h-10 rounded-lg bg-[#060D1A] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02]">
                                        <QrCode size={20} />
                                    </div>
                                </div>

                                <div className="mt-4 pt-3 border-t border-[#1E2E48]/60 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                                    <span>Status: <strong className="text-[#FE7E02]">Active & Audited</strong></span>
                                    <span>Entity: <strong className="text-white">Private Limited</strong></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Trust Badges Strip */}
                <div className="mt-16 pt-8 border-t border-[#1E2E48]/80 max-w-7xl mx-auto">
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                        {trustBadges.map((badge, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs font-mono text-[#1E2E48]">
                                <span className={`w-2 h-2 rounded-full ${badge.color}`} />
                                <span>{badge.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Counter Strip */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-b border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((s, idx) => (
                            <div
                                key={idx}
                                className="p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center"
                            >
                                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] to-[#FE7E02]">
                                    {s.value}
                                </div>
                                <div className="text-xs text-[#94A3B8] font-mono mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications & Frameworks Grid */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            COMPLIANCE AUDIT ARCHIVE
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Certifications, Standards & Recognitions
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Our engineering lifecycle, datacenter deployments, and financial technology architectures comply with strict domestic and international quality frameworks.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {certificates.map((cert, index) => {
                            const Icon = cert.icon;
                            return (
                                <div
                                    key={cert.id}
                                    className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
                                >
                                    <div>
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                                                <Icon size={26} />
                                            </div>
                                            <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${cert.badgeColor}`}>
                                                {cert.status}
                                            </span>
                                        </div>

                                        <div className="text-xs font-mono text-[#FE7E02] mb-1 font-semibold uppercase tracking-wider">
                                            {cert.category}
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                                        <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">{cert.description}</p>
                                    </div>

                                    <div className="pt-4 border-t border-[#1E2E48] space-y-2 text-xs font-mono text-[#94A3B8]">
                                        <div className="flex justify-between">
                                            <span className="text-[#64748B]">Issuing Authority:</span>
                                            <span className="text-[#1E2E48] font-semibold text-right">{cert.authority}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#64748B]">Audit Validity:</span>
                                            <span className="text-[#FE7E02]">{cert.validity}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Audit Verification Banner */}
                    <div className="mt-12 p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#FE7E02]/10 border border-[#FE7E02]/30 flex items-center justify-center text-[#FE7E02] flex-shrink-0">
                            <CheckCircle2 size={22} />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-white">Independently Audited & Verifiable</h4>
                            <p className="text-xs text-[#94A3B8] mt-0.5">
                                All statutory filings, corporate licenses, and quality compliance certificates are maintained in active standing with the Ministry of Corporate Affairs and respective accreditation councils.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statutory Corporate Credentials Matrix */}
            <section id="credentials" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
                            TRANSPARENCY & GOVERNANCE
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
                            Statutory Corporate Registry
                        </h2>
                        <p className="text-[#94A3B8] text-base sm:text-lg">
                            Official legal identification credentials for enterprise procurement, NDA verification, vendor onboarding, and statutory tax compliance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {statutoryCredentials.map((cred, idx) => (
                            <div
                                key={idx}
                                className="p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/40 transition-all"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-mono text-[#94A3B8]">{cred.label}</span>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02]">
                                        {cred.tag}
                                    </span>
                                </div>
                                <div className="text-sm sm:text-base font-bold text-white font-mono break-words">
                                    {cred.value}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Corporate Resolution Banner */}
                    <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] border border-[#1E2E48] flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-left">
                            <h3 className="text-lg font-bold text-white">Need an Enterprise Vendor Onboarding Kit or Signed NDA?</h3>
                            <p className="text-xs text-[#94A3B8] mt-1 max-w-2xl leading-relaxed">
                                Our corporate legal desk provides GST invoices, vendor registration packets, MSME certificates, and standard mutual NDAs within 2 business hours.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] whitespace-nowrap transition-all shadow-md shadow-cyan-500/20"
                        >
                            Contact Legal & Procurement Desk
                            <ArrowRight className="ml-2 w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48] relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
                        <Fingerprint className="w-3.5 h-3.5" /> VERIFIED INDIAN TECHNOLOGY ENTERPRISE
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
                        Partner With A Certified Engineering Team
                    </h2>

                    <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
                        Experience verified quality, secure cloud architecture, and statutory reliability with Alprocoin India Pvt Ltd.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Schedule Enterprise Consultation
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <a
                            href="https://wa.me/919257112126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
                        >
                            Instant WhatsApp Hotline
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

export default Certificate;