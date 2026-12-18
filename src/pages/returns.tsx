import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  PackageOpen,
  ShieldCheck,
  Truck,
  CheckCircle2,
  PackageCheck,
  RefreshCcw,
  ArrowRight,
  Sparkles,
  Building2,
  Mail,
  Phone,
  AlertCircle,
  Scale,
  Layers,
  Cpu,
  RotateCcw,
  FileCheck2,
  Box
} from 'lucide-react';

interface ReturnCard {
  icon: React.ElementType;
  title: string;
  badge: string;
  description: string;
  details: string[];
  accentBorder: string;
  accentBg: string;
  accentText: string;
}

const returnSections: ReturnCard[] = [
  {
    icon: PackageOpen,
    title: "1. Hardware & Edge Device Eligibility",
    badge: "Hardware Scope",
    description: "Returns apply to physical items delivered as part of turnkey infrastructure deployments (e.g., IoT edge gateways, dedicated telemetric sensors, and server appliances).",
    details: [
      "Physical condition: Devices must be returned in their original packaging with serial numbers, factory accessories, power adapters, and proof of purchase intact.",
      "Custom & Fabricated Hardware: Custom-milled enclosures or pre-flashed client microcontrollers are non-returnable unless a hardware manufacturing defect is identified upon arrival.",
      "Return Window: RMA requests must be lodged within 7 calendar days of physical courier delivery or site installation."
    ],
    accentBorder: "group-hover:border-cyan-500/50",
    accentBg: "bg-cyan-500/10 border-cyan-500/20",
    accentText: "text-cyan-400"
  },
  {
    icon: ShieldCheck,
    title: "2. Damaged or Defective Deliveries (DOA)",
    badge: "Defect Warranty",
    description: "If an item arrives damaged in transit, physically defective, or materially non-compliant with the technical procurement annexure, we initiate rapid RMA remediation.",
    details: [
      "Dead on Arrival (DOA) Reporting: Document unboxing photos/video logs and courier consignment receipts within 48 hours of delivery.",
      "Rapid Diagnostic Audit: Our hardware engineers verify telemetric diagnostics remotely or schedule physical device collection within 3 business days.",
      "Replacement Protocol: An identical spec replacement unit is dispatched at zero additional freight cost upon defect verification."
    ],
    accentBorder: "group-hover:border-emerald-500/50",
    accentBg: "bg-emerald-500/10 border-emerald-500/20",
    accentText: "text-emerald-400"
  },
  {
    icon: Truck,
    title: "3. Logistics, Reverse Shipping & RMA",
    badge: "Fulfillment & Transit",
    description: "Authorized returns must be securely packed and dispatched in compliance with our Return Merchandise Authorization (RMA) instructions.",
    details: [
      "Company-Arranged Pickup: If the return is due to manufacturing error or transit damage, Haryvion arranges insured reverse courier pickup at our expense.",
      "Discretionary Return Logistics: Client-initiated hardware returns (where permitted by MSA) require client-funded, trackable reverse transit with full insurance.",
      "Mandatory RMA Docket: Every returned shipment must display the assigned RMA Number on the outer shipping label to ensure warehouse check-in."
    ],
    accentBorder: "group-hover:border-blue-500/50",
    accentBg: "bg-blue-500/10 border-blue-500/20",
    accentText: "text-blue-400"
  }
];

const steps = [
  {
    step: "01",
    title: "Initiate RMA Request",
    desc: "Contact Alprocoin@gmail.comwith your Purchase Order (PO) ID, hardware serial numbers, and a detailed diagnostic summary of the issue."
  },
  {
    step: "02",
    title: "Diagnostic & Visual Audit",
    desc: "Submit high-res unboxing photos, packaging condition logs, or diagnostic error outputs for our Systems Engineering team to review."
  },
  {
    step: "03",
    title: "RMA Docket & Reverse Pickup",
    desc: "Upon eligibility confirmation, an official RMA Docket and prepaid shipping label (for verified defects) will be issued within 24 hours."
  },
  {
    step: "04",
    title: "Inspection & Final Settlement",
    desc: "Once received and tested at our New Delhi engineering hub, we dispatch an expedited replacement unit or issue a GST credit note within 5 banking days."
  }
];

const digitalSoftwareTerms = [
  {
    title: "Digital Code & Source Repositories",
    desc: "Custom source code (Next.js, Flutter, Node.js, Python), APIs, and database migrations are delivered digitally and are non-returnable once pushed to client-controlled repositories."
  },
  {
    title: "30-Day Defect Remediation Warranty",
    desc: "All custom development deliverables include a 30-day post-launch bug warranty during which critical and major deviations from SOW specs are patched free of charge."
  },
  {
    title: "AI Model Artifacts & Fine-Tuning",
    desc: "Proprietary vector embeddings, LLM fine-tuning weights, and compute pipelines are verified against acceptance benchmarks prior to final handover."
  }
];

const quickNotes = [
  "All physical hardware returns are subject to serial number verification against original dispatch dockets issued by Alprocoin.",
  "Digital source code and cloud infrastructure deployments follow our Master Service Agreement (MSA) and warranty terms rather than physical returns.",
  "To prevent transit damage during reverse logistics, clients must use anti-static bags and shock-absorbent outer packaging for all edge compute appliances.",
  "Any unauthorized return dispatched without a verified RMA Number will be refused at our central warehouse in New Delhi."
];

const ReturnsPage: React.FC = () => {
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
            <Box className="w-3.5 h-3.5" />
            <span>Hardware RMA & Quality Assurance</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight max-w-4xl mx-auto"
          >
            Enterprise Returns &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              Warranty Policy
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-6"
          >
            Transparent Return Merchandise Authorization (RMA) procedures and warranty guidelines for edge computing hardware, IoT sensor gateways, and turnkey enterprise deliverables.
          </motion.p>

          <div className="inline-flex items-center space-x-3 text-xs font-mono text-slate-400 bg-[#060D1A] px-4 py-2 rounded-full border border-[#1E2E48]">
            <Scale className="w-3.5 h-3.5 text-cyan-400" />
            <span>Facility Hub: New Delhi, India</span>
            <span>•</span>
            <span>Policy Ref: HARY-RMA-2024</span>
          </div>
        </section>

        {/* 3. High-Security Metric Telemetry Badges */}
        <section className="relative z-10 container mx-auto px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <PackageCheck className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">7-Day RMA</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Hardware Inspection Window</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">DOA Guarantee</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Zero-Cost Replacement for Transit Damage</div>
            </div>

            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <RefreshCcw className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-2xl font-extrabold text-white mb-1">30-Day Patch</div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Software Code Defect Warranty</div>
            </div>
          </div>
        </section>

        {/* 4. Core Return Sections (3-Column Grid) */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Physical Hardware Return Guidelines
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {returnSections.map((section, idx) => {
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

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors leading-snug">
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

        {/* 5. 4-Step RMA Stepper Protocol */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">How to Request an RMA Return</h3>
                <p className="text-xs text-slate-400 font-mono">Standardized Hardware Return Merchandise Pipeline</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {steps.map((item) => (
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
                RMA Helpdesk: <strong className="text-cyan-400 font-mono">Alprocoin@gmail.com</strong> (Ref: RMA-DESK)
              </div>
              <Link
                to="/contact"
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center space-x-2"
              >
                <span>Contact RMA Support</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Digital Services & Source Code Warranties */}
        <section className="relative z-10 container mx-auto px-6 mb-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                <Cpu className="w-3.5 h-3.5" />
                <span>Intangible Deliverables</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Digital Software & AI Pipeline Warranty
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {digitalSoftwareTerms.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-7 flex flex-col hover:border-cyan-500/40 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono font-bold text-xs mb-4">
                    0{idx + 1}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 leading-snug">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Important Notes & Corporate Governance */}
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
                <div className="text-slate-400 uppercase tracking-widest mb-1">RMA Central Hub Address</div>
                <div className="text-slate-300 text-[11px] font-sans leading-relaxed">
                  Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, Delhi — 110006
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact & Support Cards */}
        <section className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#060D1A] via-[#0A1628] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RMA & Hardware Support</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Need Assistance with an RMA or Hardware Defect?
            </h2>

            <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Our hardware engineering and support staff are available Monday through Friday (10:00 AM – 7:00 PM IST) to diagnose telemetry issues or authorize return dockets.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto text-left">
              {/* Primary RMA Email */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">RMA & Warranty Helpdesk</h4>
                <p className="text-slate-400 text-xs mb-3">Diagnostic logs & return authorizations</p>
                <a
                  href="mailto:Alprocoin@gmail.com"
                  className="text-cyan-400 font-semibold hover:underline text-sm flex items-center"
                >
                  <span>Alprocoin@gmail.com</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Support Phone Hotline */}
              <div className="bg-[#040814]/80 border border-[#1E2E48] rounded-2xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Hardware Support Hotline</h4>
                <p className="text-slate-400 text-xs mb-3">Direct phone assistance (IST Working Hours)</p>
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

export default ReturnsPage;