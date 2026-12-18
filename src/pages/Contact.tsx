import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  Send,
  Star,
  Check,
  ChevronDown,
  HelpCircle,
  MapPin,
  Clock,
  Sparkles,
  Building2,
  ShieldCheck,
  ExternalLink,
  Headphones,
  Briefcase,
  Users,
} from "lucide-react";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".fade-in-element");
    elements.forEach((el, index) => {
      setTimeout(() => observer.observe(el), index * 50);
    });

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        timeline: "",
        description: "",
      });
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Direct line to our solutions team",
      value: "Alprocoin@gmail.com",
      action: "mailto:Alprocoin@gmail.com",
    },
    {
      icon: MessageCircle,
      title: "Strategy Consultation",
      description: "Book a direct architecture call",
      value: "+91 9257112126",
      action: "tel:+919257112126",
    },
    {
      icon: Phone,
      title: "Client Hotline",
      description: "Mon–Sat · 9:00 AM – 7:00 PM IST",
      value: "+91 7465877467",
      action: "tel:+917465877467",
    },
  ];

  const faqs = [
    {
      question: "What services does Alprocoin specialize in?",
      answer:
        "Alprocoin is an engineering-first partner delivering custom enterprise software, Autonomous AI Agents & Copilots, high-throughput Fintech & Payment Gateways (AEPS, BBPS, Payouts), Native & Cross-platform Mobile Apps, scalable Web applications, and Cloud DevOps infrastructure.",
    },
    {
      question: "How quickly can we expect a proposal and architectural estimate?",
      answer:
        "Once you submit your project brief, our technical leads evaluate your requirements and schedule an introductory discovery call within 24 hours. A complete technical scope, milestone timeline, and cost estimate is delivered within 1–2 business days.",
    },
    {
      question: "Do you build custom applications for both Android and iOS?",
      answer:
        "Yes. We develop cross-platform applications using Flutter and React Native, as well as native Swift and Kotlin apps. We manage the complete cycle: UI/UX prototyping, API orchestration, QA testing, and App Store / Google Play publishing.",
    },
    {
      question: "Will our company have full ownership of the source code & IP?",
      answer:
        "Yes, 100%. Upon milestone completion and handover, you receive full intellectual property ownership, source code repository rights, and deployment runbooks with zero vendor lock-in.",
    },
    {
      question: "Can we hire dedicated full-time developers for our team?",
      answer:
        "Yes! Through our 'Hire Resources' model, you can onboard vetted, dedicated AI engineers, React/Node full-stack developers, Flutter specialists, and UI/UX designers integrated directly into your sprint rituals.",
    },
    {
      question: "Do you provide post-launch SLA, security patching, and AMC?",
      answer:
        "Absolutely. We offer dedicated SLA maintenance packages covering 24/7 server telemetry monitoring, security patches, database backups, performance optimization, and continuous feature updates.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden"
      ref={sectionRef}
    >
      <Navbar />

      <main>
        {/* ======================================================
            HERO SECTION
        ====================================================== */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
          {/* Ambient Lighting & Glows */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

          {/* Grid Pattern */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Decorative Rings */}
          <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 text-center relative z-10">
            {/* Pill Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md">
              <Sparkles size={13} className="text-cyan-400" />
              Get In Touch With Haryvion
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                Extraordinary.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-12 font-normal">
              Tell us about your project — whether it's an enterprise AI copilot, high-scale fintech platform,
              mobile app, or custom software solution. Request a complimentary architecture consultation and tailored estimate.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto p-4 rounded-2xl border border-[#1E2E48] bg-[#060D1A]/80 backdrop-blur-xl shadow-2xl">
              <div className="p-3">
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text mb-0.5">
                  &lt; 2 Hours
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Response Time
                </div>
              </div>

              <div className="p-3 border-t sm:border-t-0 sm:border-x border-[#1E2E48]">
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text mb-0.5">
                  100% Free
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Architecture Review
                </div>
              </div>

              <div className="p-3">
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text mb-0.5">
                  24/7 SLA
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Dedicated Support
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            PROPOSAL FORM & DIRECT CHANNELS
        ====================================================== */}
        <section id="contact" className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#060D1A] border-y border-[#1E2E48]/80">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_.8fr] gap-12 lg:gap-16 items-start">

              {/* Left Column: Form */}
              <div className="rounded-2xl border border-[#1E2E48] bg-[#060D1A] p-6 sm:p-10 shadow-2xl">
                <div className="mb-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 rounded-full">
                    Start a Conversation
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-3">
                    Request a Custom Proposal
                  </h2>
                  <p className="text-slate-300 text-sm mt-1.5">
                    Share your requirements. Our engineering team will deliver a structured breakdown within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-xl bg-[#0A1628] border border-cyan-400/40 text-center">
                    <div className="w-14 h-14 bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Received!</h3>
                    <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                      Thank you for reaching out to Alprocoin. Our solutions architect will review your brief and contact you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold text-cyan-300 uppercase tracking-wider hover:underline"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Full Name <span className="text-cyan-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Work Email <span className="text-cyan-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Phone Number <span className="text-cyan-400">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Company / Organization
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                            placeholder="Company name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Service Needed <span className="text-cyan-400">*</span>
                          </label>
                          <div className="relative">
                            <select
                              name="projectType"
                              value={formData.projectType}
                              onChange={handleInputChange}
                              required
                              className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 pr-10 text-sm text-white outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all appearance-none cursor-pointer"
                            >
                              <option value="" className="bg-[#060D1A] text-slate-400">Select capability</option>
                              <option value="ai-development" className="bg-[#060D1A]">AI Agents & RAG Solutions</option>
                              <option value="fintech" className="bg-[#060D1A]">Fintech / AEPS & Banking Systems</option>
                              <option value="mobile-apps" className="bg-[#060D1A]">Mobile App (iOS & Android)</option>
                              <option value="web-development" className="bg-[#060D1A]">Web & SaaS Development</option>
                              <option value="custom-software" className="bg-[#060D1A]">Custom ERP / CRM Software</option>
                              <option value="blockchain" className="bg-[#060D1A]">Blockchain & Smart Contracts</option>
                              <option value="hire-developers" className="bg-[#060D1A]">Hire Dedicated Developers</option>
                              <option value="other" className="bg-[#060D1A]">Other Inquiry</option>
                            </select>
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              size={16}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                            Budget Range <span className="text-cyan-400">*</span>
                          </label>
                          <div className="relative">
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleInputChange}
                              required
                              className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 pr-10 text-sm text-white outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all appearance-none cursor-pointer"
                            >
                              <option value="" className="bg-[#060D1A] text-slate-400">Select budget estimate</option>
                              <option value="under-1l" className="bg-[#060D1A]">Under ₹1,00,000</option>
                              <option value="1l-3l" className="bg-[#060D1A]">₹1,00,000 – ₹3,00,000</option>
                              <option value="3l-7l" className="bg-[#060D1A]">₹3,00,000 – ₹7,00,000</option>
                              <option value="7l-plus" className="bg-[#060D1A]">₹7,00,000+</option>
                              <option value="discuss" className="bg-[#060D1A]">Prefer to discuss on call</option>
                            </select>
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              size={16}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                          Project Overview & Objectives <span className="text-cyan-400">*</span>
                        </label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          required
                          rows={4}
                          className="w-full bg-[#0A1628] border border-[#1E2E48] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all resize-none"
                          placeholder="Tell us about the features required, target platform, any existing system integrations..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-cyan-400 to-sky-500 hover:brightness-110 text-slate-950 font-bold py-4 rounded-xl text-sm transition-all shadow-[0_0_25px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 flex items-center justify-center gap-2 group disabled:opacity-50"
                      >
                        {isSubmitting ? "Processing..." : "Submit Project Brief"}
                        <Send size={16} className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </form>
                )}
              </div>

              {/* Right Column: Direct Cards & Value Props */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 rounded-full">
                    Direct Reach
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white mt-3">
                    Connect Directly
                  </h2>
                  <p className="text-slate-300 text-sm mt-1.5">
                    Speak with our leadership team for urgent technical requirements.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactMethods.map((method, index) => {
                    const IconComponent = method.icon;
                    return (
                      <a
                        key={index}
                        href={method.action}
                        className="group flex items-start gap-4 p-5 rounded-2xl border border-[#1E2E48] bg-[#060D1A] hover:border-cyan-400/50 hover:bg-[#0A1628] transition-all shadow-lg"
                      >
                        <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors shrink-0">
                          <IconComponent size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                            {method.title}
                          </h3>
                          <p className="text-xs text-slate-400 mb-1">
                            {method.description}
                          </p>
                          <p className="text-sm font-semibold text-cyan-300 font-mono">
                            {method.value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Why Choose Haryvion */}
                <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#060D1A] via-[#0A1D36] to-[#060D1A] p-6 sm:p-7 shadow-xl">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <ShieldCheck size={20} className="text-cyan-400" />
                    The Haryvion Commitment
                  </h3>
                  <div className="space-y-3 text-sm text-slate-300">
                    {[
                      "100% Source Code & Intellectual Property Ownership",
                      "Transparent Sprint Milestones & Fixed Quotes",
                      "Bank-Grade Security (AES-256, TLS 1.3 Encryption)",
                      "Agile Bi-Weekly Staging Releases",
                      "24/7 SLA Post-Launch Server Monitoring",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <Check size={16} className="text-cyan-400 shrink-0" />
                        <span className="text-xs sm:text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ======================================================
            OUR LOCATION / FIND US SECTION (Matches Screenshot)
        ====================================================== */}
        <section className="py-20 sm:py-28 bg-[#040814] relative">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                <MapPin size={13} className="text-cyan-400" />
                Find Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                Our Location
              </h2>
              <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
                Visit our registered office or get in touch with our functional departments across India.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Left Column: Interactive Map Frame */}
              <div className="lg:col-span-7 rounded-2xl border border-[#1E2E48] bg-[#060D1A] p-4 shadow-2xl overflow-hidden relative group">

                {/* Floating Office Badge inside Map */}
                <div className="absolute top-8 left-8 z-20 bg-[#060D1A]/95 backdrop-blur-xl border border-[#1E2E48] p-4 rounded-2xl shadow-2xl max-w-[280px]">
                  <div className="flex items-start gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Building2 size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Alprocoin</h4>
                      <p className="text-[10px] text-slate-400">Sadar Bazar, New Delhi, India</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold mb-3">
                    <span>4.9</span>
                    <div className="flex text-amber-400">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i}>{star}</span>
                      ))}
                    </div>
                    <span className="text-slate-400 text-[10px]">(Verified)</span>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Sadar+Bazar+New+Delhi+Delhi+110006"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 w-full justify-center bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold py-2 rounded-xl text-xs transition-colors"
                  >
                    <ExternalLink size={12} />
                    Open in Maps
                  </a>
                </div>

                {/* Google Map Embed with Dark Mode Filter */}
                <div className="w-full h-[420px] rounded-xl overflow-hidden relative">
                  <iframe
                    title="Alprocoin Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14004.975411796796!2d77.2090!3d28.6538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1796851d79%3A0xb35a39626359eb3b!2sSadar%20Bazar%2C%20Delhi%2C%20110006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{
                      border: 0,
                      filter: "invert(90%) hue-rotate(180deg) contrast(1.2)",
                    }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Right Column: Location & Contact Directory (Exact layout from Screenshot) */}
              <div className="lg:col-span-5 rounded-2xl border border-[#1E2E48] bg-[#060D1A] p-6 sm:p-8 shadow-2xl space-y-6">

                {/* Office Address */}
                <div className="flex items-start gap-4 pb-6 border-b border-[#1E2E48]/80">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Corporate Headquarters
                    </h4>
                    <p className="text-sm font-semibold text-white leading-relaxed">
                      Second Floor, 1295, PAN Mandi,
                      <br />
                      Sadar Nala Road, Sadar Bazar,
                      <br />
                      New Delhi, North Delhi, Delhi — 110006
                    </p>
                  </div>
                </div>

                {/* Phone Lines Directory */}
                <div className="space-y-4 pb-6 border-b border-[#1E2E48]/80">
                  {/* Sales */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Sales & Projects
                      </span>
                      <a
                        href="tel:+919257112126"
                        className="text-sm font-bold text-white hover:text-cyan-300 transition-colors font-mono"
                      >
                        +91 9257112126
                      </a>
                    </div>
                  </div>

                  {/* HR / Careers */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        HR & Careers
                      </span>
                      <a
                        href="tel:+919257112126"
                        className="text-sm font-bold text-white hover:text-cyan-300 transition-colors font-mono"
                      >
                        +91 9257112126
                      </a>
                    </div>
                  </div>

                  {/* 24/7 Operations */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Headphones size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        24/7 Technical Support
                      </span>
                      <a
                        href="tel:+919257112126"
                        className="text-sm font-bold text-white hover:text-cyan-300 transition-colors font-mono"
                      >
                        +91 9257112126
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Channels */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Primary Business Email
                      </span>
                      <a
                        href="mailto:Alprocoin@gmail.com"
                        className="text-sm font-bold text-cyan-300 hover:text-white transition-colors"
                      >
                        Alprocoin@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Grievance & Legal
                      </span>
                      <a
                        href="mailto:Alprocoin@gmail.com"
                        className="text-xs font-semibold text-slate-300 hover:text-cyan-300 transition-colors break-all"
                      >
                        Alprocoin@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ======================================================
            FAQ ACCORDION
        ====================================================== */}
        <section id="faq" className="py-20 sm:py-28 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] px-4 py-1.5 rounded-full mb-4">
                <HelpCircle size={13} />
                Got Questions?
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                      ? "border-cyan-400/50 bg-[#060D1A] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                      : "border-[#1E2E48] bg-[#0A1628]/80 hover:border-cyan-400/30"
                      }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-bold text-white text-sm sm:text-base">
                        {index + 1}. {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-slate-400 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-cyan-400" : ""
                          }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                    >
                      <p className="px-6 pb-6 text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            BOTTOM CTA
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 bg-[#040814]">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-r from-[#060D1A] via-[#0A1D36] to-[#08182E] px-8 py-14 sm:px-14 lg:px-16 shadow-[0_0_60px_rgba(56,189,248,0.15)] text-center">

            <div className="absolute top-0 left-0 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                Ready to Start Your Next Milestone?
              </h2>

              <p className="max-w-2xl mx-auto text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                Partner with Alprocoin for fintech platforms, enterprise AI copilots, mobile apps, and scalable digital infrastructure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105"
                >
                  Get Free Consultation
                  <ArrowRight size={17} />
                </a>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2.5 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white px-8 py-4 rounded-xl font-semibold transition-all hover:border-cyan-400/40"
                >
                  View Our Case Studies
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;