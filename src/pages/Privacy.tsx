import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Shield,
  Lock,
  Eye,
  Users,
  FileText,
  Mail,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Database,
  Cpu,
  Building2,
  KeyRound,
  Scale,
  Server,
  Clock,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface PrivacySection {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  badge: string;
  content: string;
  details: string[];
}

const privacySections: PrivacySection[] = [
  {
    id: "collection",
    icon: Eye,
    title: "1. Information We Collect",
    subtitle: "Enterprise data, telemetry, and project parameters",
    badge: "Data Ingestion",
    content: "Alprocoin India Pvt Ltd collects business, technical, and contact information strictly necessary to provide custom AI engineering, mobile/web app development, and cloud architecture services.",
    details: [
      "Authorized Enterprise Contacts: Name, corporate email, phone number, company designation, and billing details.",
      "Project & Architecture Telemetry: Code repositories, API endpoint specifications, workflow mockups, and database schemas shared under mutual NDA.",
      "Technical & Usage Telemetry: IP addresses, browser runtime specifications, and session identifiers collected via secure server logs.",
      "Communication Records: Formal change requests, sprint feedback, support tickets, and email correspondences.",
      "Payment & Compliance Data: GSTIN, PAN, invoicing records, and transactional validation metadata (we do not store raw credit card numbers)."
    ]
  },
  {
    id: "usage",
    icon: Cpu,
    title: "2. How We Process & Utilize Data",
    subtitle: "Purpose-bound engineering, testing, and SLA monitoring",
    badge: "Processing Scope",
    content: "All ingested data is processed under strict zero-leakage protocols. We use your technical and business information solely to architect, deploy, and maintain your digital solutions.",
    details: [
      "Engineering & Deployment: Architecting custom web, mobile, SaaS, and AI agent solutions as outlined in our Statement of Work (SOW).",
      "Model Isolation Guarantee: Enterprise client data and proprietary datasets are NEVER used to train shared public foundation models without explicit written consent.",
      "Infrastructure & Performance Monitoring: Real-time API telemetry, load-testing validation, and 99.98% uptime SLA compliance.",
      "Transactional Invoicing & Accounting: Generating compliant tax invoices pursuant to Indian GST laws and international export standards.",
      "Security Auditing & Threat Prevention: Continuous scanning of production endpoints against automated intrusion and unauthorized access."
    ]
  },
  {
    id: "security",
    icon: Lock,
    title: "3. Enterprise Data Security & Encryption",
    subtitle: "Defense-in-depth architecture with ISO-grade safeguards",
    badge: "Cryptographic Protection",
    content: "We implement military-grade encryption and isolated sandboxing environments across all stages of the software development lifecycle.",
    details: [
      "End-to-End Encryption: TLS 1.3 encryption in transit and AES-256 cryptographic encryption at rest for all stored databases and telemetry.",
      "Role-Based Access Control (RBAC): Principle of Least Privilege (PoLP) strictly enforced across all engineering pods via multi-factor authentication (MFA).",
      "Air-Gapped AI Sandboxes: Proprietary client datasets are fine-tuned in isolated, non-indexed virtual private cloud (VPC) subnets.",
      "24/7 Security Operations: Automated intrusion detection systems (IDS), web application firewalls (WAF), and periodic third-party penetration testing.",
      "Employee Confidentiality: All Haryvion engineers and consultants operate under binding, legally enforceable non-disclosure agreements (NDAs)."
    ]
  },
  {
    id: "sharing",
    icon: Users,
    title: "4. Information Sharing & Third Parties",
    subtitle: "Zero third-party monetization or unauthorized disclosure",
    badge: "Zero-Sale Policy",
    content: "Alprocoin has never sold, rented, or monetized customer or enterprise data to data brokers or advertisers. Disclosures are limited to mission-critical infrastructure vendors:",
    details: [
      "Verified Cloud Infrastructure Providers: AWS, Google Cloud Platform, Microsoft Azure, and Cloudflare operating under rigorous Business Associate / Data Processing Agreements (DPA).",
      "Payment Gateways: RBI-authorized payment aggregators (e.g., Razorpay, Stripe) for secure transactional settlements.",
      "Statutory & Legal Requirements: When mandated by judicial orders or governmental compliance authorities under the Information Technology Act, 2000.",
      "Corporate Restructuring: In the event of a merger, acquisition, or asset transfer, subject to the same protective privacy commitments."
    ]
  },
  {
    id: "retention",
    icon: Database,
    title: "5. Data Retention & Cryptographic Erasure",
    subtitle: "Defined lifecycle timelines and secure shredding",
    badge: "Retention Policy",
    content: "We retain enterprise telemetry and project assets only for the active lifecycle of the contractual engagement plus statutory audit periods under Indian corporate law.",
    details: [
      "Project Repositories & Build Artifacts: Retained for the contract duration and warranty period (typically 90–180 days post-handover) unless ongoing maintenance is contracted.",
      "Cryptographic Data Shredding: Upon formal contract termination, all staging databases and intermediate compute assets are wiped using DoD 5220.22-M sanitization standards.",
      "Financial Invoicing Data: Maintained for 8 financial years as mandated by the Ministry of Corporate Affairs (MCA) and GST regulations."
    ]
  },
  {
    id: "rights",
    icon: Scale,
    title: "6. Your Statutory Rights (DPDP Act 2023 & GDPR)",
    subtitle: "Full sovereign control over your personal & corporate data",
    badge: "Legal Prerogatives",
    content: "In compliance with the Indian Digital Personal Data Protection (DPDP) Act, 2023 and the General Data Protection Regulation (GDPR), you possess sovereign rights over your data:",
    details: [
      "Right to Access & Summary: Request a structured export of all personal and telemetry records associated with your account.",
      "Right to Rectification: Promptly correct inaccurate, obsolete, or incomplete corporate contact details.",
      "Right to Erasure (Right to be Forgotten): Request complete deletion of personal records where statutory retention mandates no longer apply.",
      "Right to Nominate: Appoint an authorized legal representative to exercise rights in the event of incapacity.",
      "Right to File Grievance: Submit formal complaints to our designated Data Protection Officer (DPO) with guaranteed response within 7 business days."
    ]
  }
];

const Privacy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("collection");

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        {/* Background Ambient Glow */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] rounded-full" />
          <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-blue-600/5 blur-[160px] rounded-full" />
        </div>

        {/* 2. Hero Section */}
        <section className="relative z-10 container mx-auto px-6 mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>DPDP Act 2023 & GDPR Compliant</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight max-w-4xl mx-auto"
          >
            Privacy Policy &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              Data Governance
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-6"
          >
            Transparent data handling, air-gapped AI isolation, and enterprise-grade confidentiality policies for clients of Alprocoin India Pvt Ltd.
          </motion.p>

          <div className="inline-flex items-center space-x-3 text-xs font-mono text-slate-400 bg-[#060D1A] px-4 py-2 rounded-full border border-[#1E2E48]">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Effective Date: November 2024</span>
            <span>•</span>
            <span>Version: 2.4 (Enterprise Edition)</span>
          </div>
        </section>

        {/* 3. High-Security Telemetry Metric Badges */}
        <section className="relative z-10 container mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">AES-256 / TLS 1.3</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">End-to-End Cryptography</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <Scale className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">DPDP & GDPR</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Statutory Alignment</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">0% Third-Party Sale</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Absolute Data Sovereignty</div>
            </div>
          </div>
        </section>

        {/* 4. Detailed Policy Sections */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-5xl mx-auto space-y-12">
            {privacySections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8 sm:p-10 hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
                >
                  {/* Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#1E2E48]">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {section.title}
                        </h2>
                        <p className="text-xs text-slate-400 font-mono">{section.subtitle}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-[#0A1628] border border-[#1E2E48] text-cyan-400 text-xs font-mono font-bold uppercase rounded-lg">
                      {section.badge}
                    </span>
                  </div>

                  {/* Summary Paragraph */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                    {section.content}
                  </p>

                  {/* Detailed Bullet Points */}
                  <div className="space-y-3">
                    {section.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start space-x-3 text-sm text-slate-400 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 5. Corporate Legal Identity Table */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <Building2 className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-white tracking-tight">Corporate Identity & Legal Entity</h3>
            </div>

            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              This Privacy Policy is issued by <strong>Alprocoin India Pvt Ltd</strong> as a data fiduciary and processor under Indian Law:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
              <div className="bg-[#040814]/80 p-5 rounded-2xl border border-[#1E2E48]">
                <div className="text-slate-400 uppercase tracking-widest mb-1">Corporate Identification Number (CIN)</div>
                <div className="text-white font-bold text-sm">U62020DC2026PTC474177</div>
              </div>

              <div className="bg-[#040814]/80 p-5 rounded-2xl border border-[#1E2E48]">
                <div className="text-slate-400 uppercase tracking-widest mb-1">Goods & Services Tax Identification (GSTIN)</div>
                <div className="text-cyan-400 font-bold text-sm">07AAICH8911J1ZA</div>
              </div>

              <div className="bg-[#040814]/80 p-5 rounded-2xl border border-[#1E2E48] md:col-span-2">
                <div className="text-slate-400 uppercase tracking-widest mb-1">Registered & Corporate Office</div>
                <div className="text-slate-100 text-sm font-sans mt-0.5 leading-relaxed">
                  Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, North Delhi, Delhi — 110006, India
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Grievance Officer & DPO Contact Section */}
        <section className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#060D1A] via-[#0A1628] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
              <Mail className="w-3.5 h-3.5" />
              <span>Grievance Redressal</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Have Questions or Privacy Concerns?
            </h2>

            <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-base leading-relaxed">
              Pursuant to Rule 5(9) of the IT Rules, 2011 and Section 12 of the DPDP Act 2023, our dedicated Data Protection & Compliance Officer will resolve requests within 7 business days.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto text-left">
              {/* Primary Contact Card */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Official Privacy Desk</h4>
                <p className="text-slate-400 text-xs mb-4">Direct inquiries and data export requests</p>
                <a
                  href="mailto:Alprocoin@gmail.com"
                  className="text-cyan-400 font-semibold hover:underline text-sm flex items-center"
                >
                  <span>Alprocoin@gmail.com</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Data Protection Officer Card */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Grievance Officer</h4>
                <p className="text-slate-400 text-xs mb-4">Statutory legal escalation channel</p>
                <a
                  href="mailto:Alprocoin@gmail.com"
                  className="text-cyan-400 font-semibold hover:underline text-sm flex items-center"
                >
                  <span>Alprocoin@gmail.com</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
};

export default Privacy;