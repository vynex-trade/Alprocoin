import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  ShieldCheck,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  XCircle,
  ArrowRight,
  Sparkles,
  Building2,
  Scale,
  Receipt,
  Mail,
  Phone,
  RefreshCw,
  AlertCircle,
  Shield,
  Layers,
  HelpCircle
} from 'lucide-react';

interface PolicyCard {
  icon: React.ElementType;
  title: string;
  badge: string;
  description: string;
  details: string[];
  accentBorder: string;
  accentBg: string;
  accentText: string;
}

const policySections: PolicyCard[] = [
  {
    icon: ShieldCheck,
    title: "1. Eligibility for Refunds",
    badge: "Evaluation Criteria",
    description: "Refunds are evaluated strictly based on milestones defined in your signed Statement of Work (SOW). A refund may be considered if a service phase has not been initiated or materially fails agreed architectural specifications.",
    details: [
      "Initial Discovery & Architecture Phase: Non-refundable once architectural blueprints, database schemas, and wireframes are formally handed over.",
      "Active Development Sprints: Billable up to the approved sprint milestone. Prorated refunds apply only to uncommenced future sprints.",
      "Written Formal Notice: All refund requests must be formally submitted in writing with technical defect logs and SOW cross-references."
    ],
    accentBorder: "group-hover:border-emerald-500/50",
    accentBg: "bg-emerald-500/10 border-emerald-500/20",
    accentText: "text-emerald-400"
  },
  {
    icon: CreditCard,
    title: "2. Payment & Milestone Invoicing",
    badge: "Billing Terms",
    description: "All client engagements operate under structured milestone schedules, enterprise purchase orders, and mutually signed master service agreements (MSA).",
    details: [
      "Milestone Advances: Initial advance deposits secure dedicated developer bandwidth and compute sandboxes, and are non-refundable once development kick-off commences.",
      "Invoiced Deliverables: Payments made upon formal sign-off of staging milestones (UAT) are deemed accepted and non-refundable.",
      "Statutory Taxes & Gateway Fees: GST (18%) and third-party bank processing charges are non-refundable under Indian tax laws."
    ],
    accentBorder: "group-hover:border-cyan-500/50",
    accentBg: "bg-cyan-500/10 border-cyan-500/20",
    accentText: "text-cyan-400"
  },
  {
    icon: Clock3,
    title: "3. Cancellation Timeline & Grace Periods",
    badge: "Review Windows",
    description: "Notice periods determine the calculation of prorated adjustments and release of engineering allocations.",
    details: [
      "Pre-Kickoff Cancellation: Requests submitted within 48 hours of contract signing (prior to sprint planning) are eligible for a full refund minus administrative onboarding costs (5%).",
      "Mid-Project Termination: SOW termination requires a 14-day written notice. Work completed up to the date of notice remains fully payable.",
      "Force Majeure Events: Reviewed on an exceptional basis in accordance with Indian Contract Act, 1872 guidelines."
    ],
    accentBorder: "group-hover:border-blue-500/50",
    accentBg: "bg-blue-500/10 border-blue-500/20",
    accentText: "text-blue-400"
  },
  {
    icon: XCircle,
    title: "4. Non-Refundable Scenarios",
    badge: "Excluded Scenarios",
    description: "Specific operational and incurred infrastructure expenses cannot be refunded under any circumstances.",
    details: [
      "Dedicated Resource Hiring: Dedicated developer retainers billed on a monthly time-and-materials (T&M) basis.",
      "Third-Party Direct Costs: Cloud compute instances (AWS/GCP/Azure), dedicated VPS servers, LLM API tokens, paid third-party licenses, or domain registrations.",
      "Delays Caused by Client Inaction: Delays arising from failure to provide required API keys, staging access, content assets, or timely UAT feedback.",
      "Unilateral Chargebacks: Chargebacks initiated without following the mandatory dispute resolution roadmap below."
    ],
    accentBorder: "group-hover:border-rose-500/50",
    accentBg: "bg-rose-500/10 border-rose-500/20",
    accentText: "text-rose-400"
  },
];

const refundSteps = [
  {
    step: "01",
    title: "Written Request & Invoice Docket",
    desc: "Send an official notice to Alprocoin@gmail.comciting your SOW Reference, Invoice ID, project name, and an itemized breakdown of unfulfilled deliverables."
  },
  {
    step: "02",
    title: "Technical Review & Git Audit",
    desc: "Our Solutions Lead and SRE team audit sprint commits, staging server builds, and UAT communication logs against the contractual deliverables within 5 business days."
  },
  {
    step: "03",
    title: "Remediation or Credit Assessment",
    desc: "Haryvion reserves a mandatory 14-day defect remediation window. If remediation is unfeasible, a prorated credit note or refund amount is formally communicated."
  },
  {
    step: "04",
    title: "Disbursement & Account Settlement",
    desc: "Approved refunds are credited to the original corporate bank account or payment gateway source within 7–10 banking days, accompanied by a revised GST credit memo."
  }
];

const returnSections = [
  {
    title: "Custom Software & Digital Source Code",
    description: "Digital engineering deliverables are subject to code remediation rather than standard commercial returns.",
    points: [
      "30-day post-deployment bug warranty included with all standard enterprise deployments.",
      "Critical severity defects identified during UAT are remediated at zero additional cost prior to final sign-off.",
      "Source code once transferred to client self-hosted repositories is non-returnable due to intellectual property transfer."
    ]
  },
  {
    title: "AI Models & Custom Neural Fine-Tuning",
    description: "Machine learning workflows and RAG pipeline engineering involves non-recoverable GPU compute cycles.",
    points: [
      "Custom vector embeddings, training compute time, and dataset curation costs are strictly non-refundable.",
      "Model evaluation benchmarks are verified against mutual accuracy thresholds agreed upon in the technical annexure.",
      "Model weights and artifacts are delivered with comprehensive inference documentation."
    ]
  },
  {
    title: "Hardware, Edge Gateways & IoT Devices",
    description: "For turnkey projects involving edge hardware, server racks, or IoT sensor deployments:",
    points: [
      "Defective hardware must be reported within 7 days of delivery with photographic and diagnostic telemetry.",
      "Hardware returns are subject to OEM warranty terms and replacement with equivalent diagnostic verification.",
      "Specially manufactured or custom-printed edge enclosures are non-returnable unless physically damaged in transit."
    ]
  }
];

const quickNotes = [
  "All refund and cancellation decisions are governed by the signed Master Services Agreement (MSA) and Statement of Work (SOW).",
  "If a client terminates a project midway due to internal strategic changes, Alprocoin retains funds for completed sprints and committed infrastructure.",
  "In accordance with Indian commercial arbitration norms, parties agree to attempt amicable resolution via our Grievance Desk prior to external legal proceedings.",
  "For retainer-based dedicated resource contracts, cancellation requires a 30-day advance notice to allow proper knowledge transfer and resource reallocation."
];

const RefundPolicy: React.FC = () => {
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
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Commercial Terms & Transparency</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight max-w-4xl mx-auto"
          >
            Fair Refund &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              Cancellation Policy
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-6"
          >
            Clear, ethical, and milestone-backed commercial terms for enterprise software development, dedicated engineering pods, and AI implementations at Alprocoin India Pvt Ltd.
          </motion.p>

          <div className="inline-flex items-center space-x-3 text-xs font-mono text-slate-400 bg-[#060D1A] px-4 py-2 rounded-full border border-[#1E2E48]">
            <Scale className="w-3.5 h-3.5 text-cyan-400" />
            <span>Governing Jurisdiction: New Delhi, India</span>
            <span>•</span>
            <span>Version: 2024.2</span>
          </div>
        </section>

        {/* 3. High-Trust Metric Telemetry Badges */}
        <section className="relative z-10 container mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">SOW-Bound</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Milestone-Based Governance</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">30-Day Warranty</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Post-Launch Defect Warranty</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <Clock3 className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">5-Day Audit</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Review Resolution SLA</div>
            </div>
          </div>
        </section>

        {/* 4. Core Policy Sections (2x2 Grid) */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Policy Breakdown & Commercial Safeguards
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {policySections.map((section, idx) => {
                const IconComponent = section.icon;
                return (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className={`bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8 flex flex-col transition-all duration-300 ${section.accentBorder} group shadow-xl`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-xl ${section.accentBg} flex items-center justify-center`}>
                        <IconComponent className={`w-6 h-6 ${section.accentText}`} />
                      </div>
                      <span className="px-3 py-1 bg-[#0A1628] border border-[#1E2E48] text-slate-400 text-xs font-mono font-bold uppercase rounded-lg">
                        {section.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {section.title}
                    </h3>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                      {section.description}
                    </p>

                    <div className="space-y-3 mt-auto pt-4 border-t border-[#1E2E48]">
                      {section.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 4-Step Refund & Dispute Resolution Protocol */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">How to Initiate a Review or Refund</h3>
                <p className="text-xs text-slate-400 font-mono">Standardized 4-Step Resolution Pipeline</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {refundSteps.map((item) => (
                <div key={item.step} className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 relative group hover:border-cyan-500/40 transition-all">
                  <div className="text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest mb-2 flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[11px]">
                      {item.step}
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#1E2E48]">
              <div className="text-xs text-slate-400">
                Billing Desk SLA: <strong className="text-cyan-400 font-mono">Guaranteed acknowledgment within 24 hours</strong>
              </div>
              <Link
                to="/contact"
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center space-x-2"
              >
                <span>Contact Billing Support</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Returns & Deliverable Quality Guarantee */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                <Layers className="w-3.5 h-3.5" />
                <span>Scope & Deliverables</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Software & Service Return Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {returnSections.map((section, idx) => (
                <div
                  key={section.title}
                  className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-7 flex flex-col hover:border-cyan-500/40 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono font-bold text-xs mb-4">
                    0{idx + 1}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 leading-snug">{section.title}</h4>
                  <p className="text-slate-400 text-xs mb-5 leading-relaxed">{section.description}</p>

                  <div className="space-y-2.5 mt-auto pt-4 border-t border-[#1E2E48]">
                    {section.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start space-x-2 text-xs text-slate-400 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Important Notes & Legal Governance Ledger */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-5xl mx-auto bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8 sm:p-10 shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Critical Commercial Notes</h3>
            </div>

            <div className="space-y-3 mb-8">
              {quickNotes.map((note, nIdx) => (
                <div key={nIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                  <span>{note}</span>
                </div>
              ))}
            </div>

            {/* Corporate Identification Strip */}
            <div className="pt-6 border-t border-[#1E2E48] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-[#040814]/80 p-4 rounded-xl border border-[#1E2E48]">
                <div className="text-slate-400 uppercase tracking-widest mb-1">Entity Details</div>
                <div className="text-white font-bold">Alprocoin India Pvt Ltd</div>
                <div className="text-slate-400 text-[11px] mt-0.5">CIN: U62020DC2026PTC474177 | GST: 07AAICH8911J1ZA</div>
              </div>

              <div className="bg-[#040814]/80 p-4 rounded-xl border border-[#1E2E48]">
                <div className="text-slate-400 uppercase tracking-widest mb-1">Registered Address</div>
                <div className="text-slate-300 text-[11px] font-sans leading-relaxed">
                  Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, Delhi — 110006
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Escalation & Billing Contact Cards */}
        <section className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#060D1A] via-[#0A1628] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
              <Receipt className="w-3.5 h-3.5" />
              <span>Accounts & Billing Support</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Questions Regarding an Invoice or Milestone?
            </h2>

            <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Our enterprise finance team is available Monday through Friday (10:00 AM – 7:00 PM IST) to address account reconciliation and billing adjustments.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto text-left">
              {/* Primary Billing Contact */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Billing & Invoicing Desk</h4>
                <p className="text-slate-400 text-xs mb-3">Invoice inquiries, milestone reconciliation</p>
                <a
                  href="mailto:Alprocoin@gmail.com"
                  className="text-cyan-400 font-semibold hover:underline text-sm flex items-center"
                >
                  <span>Alprocoin@gmail.com</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Accounts & Escalation Support */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Sales & Escalation Hotline</h4>
                <p className="text-slate-400 text-xs mb-3">Direct phone support (IST Working Hours)</p>
                <a
                  href="tel:+919257112126"
                  className="text-cyan-400 font-semibold hover:underline text-sm flex items-center"
                >
                  <span>+91 92571 12126</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
};

export default RefundPolicy;