import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Scale,
  ShieldCheck,
  FileText,
  AlertCircle,
  Gavel,
  Lock,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const lastUpdated = "October 24, 2023";

  const sections = [
    { id: 'acceptance', title: '1. Acceptance of Terms', icon: ShieldCheck },
    { id: 'services', title: '2. Description of Services', icon: FileText },
    { id: 'payment', title: '3. Payments & Billing', icon: Scale },
    { id: 'conduct', title: '4. User Conduct', icon: Gavel },
    { id: 'ip', title: '5. Intellectual Property', icon: Lock },
    { id: 'liability', title: '6. Limitation of Liability', icon: AlertCircle },
    { id: 'governing', title: '7. Governing Law', icon: Scale },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#040814] text-slate-300 font-sans selection:bg-cyan-500/30">
      <Navbar />

      {/* Hero Section / Telemetry Header */}
      <div className="relative pt-24 pb-12 overflow-hidden border-b border-slate-800/50 bg-[#060D1A]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-cyan-400 font-mono text-sm mb-4"
              >
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
                LEGAL PROTOCOL v2.4 // Alprocoin
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold text-white mb-2"
              >
                Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Service</span>
              </motion.h1>
              <p className="text-slate-400 max-w-2xl">
                Please read these terms carefully before accessing our cloud infrastructure,
                software development services, or digital platforms.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0A1628] border border-slate-700/50 p-4 rounded-xl flex items-center gap-4 shadow-2xl"
            >
              <div className="p-3 bg-cyan-500/10 rounded-lg">
                <Clock className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Last Revision</div>
                <div className="text-white font-semibold">{lastUpdated}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sticky Sidebar Navigation */}
          <aside className="lg:w-1/4">
            <div className="sticky top-32 space-y-2">
              <div className="text-[10px] font-mono text-cyan-500/70 uppercase tracking-widest mb-4 px-4">Navigation Index</div>
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#0A1628] hover:text-cyan-400 transition-all border border-transparent hover:border-slate-800 group"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-slate-400 group-hover:text-cyan-400" />
                    <span className="text-sm font-medium">{item.title}</span>
                  </div>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}

              <div className="mt-8 p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl">
                <h4 className="text-white text-xs font-bold mb-2 flex items-center gap-2">
                  <ShieldCheck size={14} className="text-cyan-400" />
                  DATA PROTECTION
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Your privacy is governed by our Privacy Policy. Compliance with ISO 27001 & GDPR standards.
                </p>
                <a href="/privacy" className="inline-flex items-center gap-1 text-cyan-400 text-[11px] mt-2 hover:underline">
                  View Privacy Policy <ExternalLink size={10} />
                </a>
              </div>
            </div>
          </aside>

          {/* Legal Content */}
          <main className="lg:w-3/4 space-y-16">

            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">1. Acceptance of Terms</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed space-y-4">
                <p>
                  Welcome to <strong>Alprocoin India Pvt Ltd</strong>. By accessing our website, using our cloud computing resources, or engaging our software services, you signify that you have read, understood, and agree to be bound by these Terms & Conditions.
                </p>
                <p>
                  The legal entity behind these services is <strong>Alprocoin India Pvt Ltd</strong>, incorporated under the laws of India with CIN: <code>U62020DC2026PTC474177</code>.
                </p>
                <div className="bg-[#060D1A] border-l-4 border-cyan-500 p-4 italic text-sm">
                  "If you do not agree with any part of these terms, you must immediately cease all use of our services and infrastructure."
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section id="services" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6 text-white">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold tracking-tight text-white">2. Description of Services</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 space-y-4">
                <p>
                  Haryvion provides a suite of technology solutions including but not limited to:
                </p>
                <ul className="grid md:grid-cols-2 gap-4 list-none p-0">
                  {[
                    "Cloud Infrastructure (VPS, Dedicated Servers)",
                    "Custom Software & Mobile App Development",
                    "Blockchain & Fintech Engineering",
                    "Enterprise Resource Planning (ERP) Systems",
                    "Digital Marketing & Growth Strategy",
                    "Bulk SMS & IVR Communication Tools"
                  ].map((service, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-[#0A1628] p-3 rounded-lg border border-slate-800">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2"></div>
                      <span className="text-sm">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="payment" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">3. Payments & Billing</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 space-y-4">
                <p>
                  All services are billed in advance. For subscription-based services (Cloud Hosting), failure to pay within 5 days of the due date will result in service suspension.
                </p>
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060D1A]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0A1628] text-white font-mono text-[10px] uppercase">
                      <tr>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3">Billing Cycle</th>
                        <th className="px-6 py-3">GST (India)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      <tr>
                        <td className="px-6 py-4 font-medium text-slate-100">Cloud Services</td>
                        <td className="px-6 py-4">Monthly/Annual</td>
                        <td className="px-6 py-4 text-cyan-400">+18%</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-medium text-slate-100">Development Projects</td>
                        <td className="px-6 py-4">Milestone Based</td>
                        <td className="px-6 py-4 text-cyan-400">+18%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-400">
                  Note: Alprocoin GSTIN: 07AAICH8911J1ZA. Refunds are governed strictly by our <a href="/refund-policy" className="text-cyan-400 hover:underline">Refund Policy</a>.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section id="conduct" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">4. User Conduct</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <AlertCircle size={18} className="text-red-400" />
                    Prohibited Actions
                  </h4>
                  <ul className="text-xs space-y-2 text-slate-400 list-disc pl-4">
                    <li>Hosting malware or phishing content.</li>
                    <li>Sending unsolicited commercial email (SPAM).</li>
                    <li>Reverse engineering our proprietary software.</li>
                    <li>Attempting to breach our infrastructure security.</li>
                  </ul>
                </div>
                <div className="p-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-cyan-400" />
                    Responsibilities
                  </h4>
                  <ul className="text-xs space-y-2 text-slate-400 list-disc pl-4">
                    <li>Maintaining strong password credentials.</li>
                    <li>Legal compliance of data hosted on our servers.</li>
                    <li>Timely backup of local production data.</li>
                    <li>Updating contact information for billing alerts.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section id="ip" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">5. Intellectual Property</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400">
                <p>
                  All content, trademarks, logos, and service marks displayed on this website or within our software are the property of <strong>Alprocoin India Pvt Ltd</strong>. You are granted a limited, non-exclusive license to use the services you purchase, but you do not own the underlying source code or infrastructure architecture unless specifically stated in a separate Master Service Agreement (MSA).
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="liability" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">6. Limitation of Liability</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 space-y-4">
                <p>
                  To the maximum extent permitted by law, Haryvion shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services, including data loss or business interruption.
                </p>
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono uppercase tracking-tight text-slate-400">
                  OUR TOTAL LIABILITY IN ANY MATTER ARISING OUT OF OR RELATED TO THESE TERMS IS LIMITED TO THE AGGREGATE AMOUNT PAID BY YOU FOR THE RELEVANT SERVICE DURING THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO THE LIABILITY.
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="governing" className="scroll-mt-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-cyan-500"></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">7. Governing Law & Jurisdiction</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400">
                <p>
                  These terms shall be governed by and construed in accordance with the laws of the **Republic of India**. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts located in **New Delhi, India**.
                </p>
              </div>
            </section>

            {/* Contact Footer */}
            <section className="pt-12 border-t border-slate-800">
              <div className="bg-gradient-to-br from-[#0A1628] to-[#060D1A] p-8 rounded-3xl border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[80px]"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Legal Inquiry?</h3>
                    <p className="text-slate-400 text-sm max-w-md">
                      If you have questions regarding these terms, contact our legal compliance team.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <a
                      href="mailto:Alprocoin@gmail.com"
                      className="px-6 py-3 bg-cyan-500 text-[#040814] font-bold rounded-xl text-center hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                    >
                      Email Compliance
                    </a>
                    <a
                      href="/contact"
                      className="px-6 py-3 bg-transparent border border-slate-700 text-white font-bold rounded-xl text-center hover:bg-slate-800 transition-all"
                    >
                      Contact Support
                    </a>
                  </div>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;