import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Smartphone,
  Globe2,
  ShieldCheck,
  Target,
  Eye,
  Users,
  MapPin,
  Phone,
  Mail,
  Building2,
  Sparkles,
  ArrowUpRight,
  Bot,
  Layers3,
  Award,
  Zap,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const services = [
    {
      icon: Bot,
      title: "AI & Autonomous Systems",
      description:
        "Custom AI agents, LLM copilots, RAG architectures, and workflow automation tailored to internal enterprise data.",
      tag: "Next-Gen AI",
    },
    {
      icon: Globe2,
      title: "Web & SaaS Development",
      description:
        "Modern, responsive, and scalable cloud-native web portals and multi-tenant SaaS platforms built for high performance.",
      tag: "Cloud Native",
    },
    {
      icon: Smartphone,
      title: "Mobile App Engineering",
      description:
        "Native and cross-platform (Flutter / React Native) mobile apps focused on fluid UX, speed, and offline capability.",
      tag: "iOS & Android",
    },
    {
      icon: ShieldCheck,
      title: "Fintech & Security Gateways",
      description:
        "High-throughput transaction ledgers, AEPS/BBPS platforms, digital wallets, and PCI-DSS compliant payout architectures.",
      tag: "Secure Ledgers",
    },
  ];

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      {/* =========================================================
          NAVBAR
      ========================================================== */}
      <Navbar />

      <main>
        {/* =========================================================
            HERO SECTION
        ========================================================== */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          {/* Ambient Lighting & Glows */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_15%_75%,rgba(99,102,241,0.18),transparent_45%)]" />

          {/* Tech Grid Pattern */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1E2E4815_1px,transparent_1px),linear-gradient(to_bottom,#1E2E4815_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

          {/* Decorative Rings */}
          <div className="absolute right-[-10rem] top-20 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-400/10 pointer-events-none" />

          <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative">
            <div className="max-w-4xl mx-auto text-center">

              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.2em] text-cyan-300 backdrop-blur-md">
                <Sparkles size={13} className="text-cyan-400" />
                About Alprocoin
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                Building Digital Systems That{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                  Power The Future.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="max-w-3xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                Alprocoin is an engineering-driven software company delivering
                mission-critical digital solutions across Enterprise Software, Artificial Intelligence,
                Fintech architectures, Mobile ecosystems, and Cloud infrastructure.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            ABOUT COMPANY & STORY
        ========================================================== */}
        <section className="py-20 lg:py-28 bg-[#060D1A] border-y border-[#1E2E48]/80" id="about">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

              {/* Left Content */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                    <CheckCircle2 size={13} />
                    Who We Are
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#1E2E48] bg-[#0A1628] text-slate-300 text-xs font-semibold">
                    Engineering Excellence
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-white leading-tight mb-6">
                  Your Trusted Technology &{" "}
                  <span className="text-transparent bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text">
                    Product Development
                  </span>{" "}
                  Partner.
                </h2>

                <div className="space-y-4 text-slate-300 text-[15px] sm:text-base leading-relaxed">
                  <p>
                    Alprocoin is dedicated to architecting reliable, highly scalable,
                    and modern digital solutions for ambitious enterprises, high-growth startups,
                    and financial institutions.
                  </p>
                  <p>
                    We bridge the gap between high-level business vision and robust code execution.
                    Whether developing multi-agent AI ecosystems, fintech distribution pipelines,
                    or high-concurrency mobile apps, our focus remains on performance, clean architecture,
                    and security.
                  </p>
                  <p className="text-slate-400">
                    Our team merges deep software design principles with agile delivery cycles to ensure
                    your products are easy to scale, maintain, and adapt as market needs evolve.
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                  <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-4.5 transition-all hover:border-cyan-400/40">
                    <div className="text-cyan-400 mb-2">
                      <Clock size={22} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white">5+</div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                      Years Experience
                    </div>
                  </div>

                  <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-4.5 transition-all hover:border-cyan-400/40">
                    <div className="text-cyan-400 mb-2">
                      <CheckCircle2 size={22} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white">250+</div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                      Projects Delivered
                    </div>
                  </div>

                  <div className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-4.5 col-span-2 sm:col-span-1 transition-all hover:border-cyan-400/40">
                    <div className="text-cyan-400 mb-2">
                      <Award size={22} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white">99.9%</div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                      Client Satisfaction
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-sky-500 hover:brightness-110 text-slate-950 px-7 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_25px_rgba(56,189,248,0.35)]"
                  >
                    Let's Work Together
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 border border-[#1E2E48] bg-[#0A1628] hover:bg-[#0E1D33] text-white px-7 py-3.5 rounded-xl font-semibold transition-all hover:border-cyan-400/40"
                  >
                    View Our Portfolio
                    <ArrowUpRight size={16} className="text-slate-400" />
                  </Link>
                </div>
              </div>

              {/* Right Image Card */}
              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-indigo-500/20 blur-2xl pointer-events-none" />

                <div className="relative rounded-3xl overflow-hidden border border-[#1E2E48] shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                    alt="Alprocoin Team"
                    className="w-full h-[450px] sm:h-[500px] object-cover brightness-90 hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-transparent opacity-80" />
                </div>

                {/* Floating Glass Badge */}
                <div className="absolute -bottom-6 left-6 right-6 sm:left-6 sm:right-auto bg-[#060D1A]/90 backdrop-blur-xl border border-[#1E2E48] rounded-2xl shadow-2xl p-5 max-w-[280px]">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                      <Building2 size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">
                        Alprocoin
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Innovating from India · Global Reach
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================
            MISSION & VISION
        ========================================================== */}
        <section className="py-20 lg:py-28 bg-[#040814]">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">

            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                <Target size={13} />
                Our Core Purpose
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Our Mission & Vision
              </h2>
              <p className="text-slate-300 mt-3 text-base leading-relaxed">
                We engineer systems that unlock measurable operational efficiency and build memorable customer digital experiences.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

              {/* Mission */}
              <div className="bg-[#060D1A] rounded-2xl p-8 sm:p-9 border border-[#1E2E48] shadow-lg transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center mb-6 text-cyan-300">
                  <Target size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Our Mission
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  To empower global businesses through secure, scalable, and intelligent software
                  solutions that eliminate friction, simplify complex workflows, and unlock exponential
                  digital growth.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-[#060D1A] rounded-2xl p-8 sm:p-9 border border-[#1E2E48] shadow-lg transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center mb-6 text-indigo-300">
                  <Eye size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Our Vision
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  To become an internationally recognized leader in digital transformation and AI integration,
                  famed for engineering precision, absolute data security, and long-term client trust.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================
            WHAT WE DO (OUR DOMAINS)
        ========================================================== */}
        <section className="py-20 lg:py-28 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">

            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-4">
                <Code2 size={13} />
                Our Core Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                What We Do
              </h2>
              <p className="text-slate-300 mt-3 text-base leading-relaxed">
                Comprehensive technology capabilities aligned with every phase of your software lifecycle.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="group p-7 rounded-2xl border border-[#1E2E48] bg-[#0A1628]/80 hover:border-cyan-400/50 hover:bg-[#060D1A] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                          <Icon size={24} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 rounded-full">
                          {service.tag}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-sm text-slate-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <Link
                      to="/services"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 group-hover:text-white transition-colors"
                    >
                      Explore Service <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            WHY HARYVION (PILLARS)
        ========================================================== */}
        <section className="py-20 lg:py-28 bg-[#040814] relative overflow-hidden">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-5">
                  <Users size={13} />
                  Why Choose Us
                </span>

                <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-6">
                  Engineered Around Your Real Business Objectives.
                </h2>

                <p className="text-slate-300 leading-relaxed mb-8 text-base">
                  We don't just write code; we design architectures that save operational costs,
                  eliminate downtime, and scale effortlessly under heavy workloads.
                </p>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-8 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                >
                  Contact Our Engineering Team
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* 6 Feature Pillars */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Modern Frameworks & AI",
                  "Modular & Scalable Microservices",
                  "Business-First Architecture",
                  "24/7 SLA & Maintenance",
                  "Strict OWASP Security & Encryption",
                  "Agile Sprints & Full Transparency",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-[#060D1A] border border-[#1E2E48] rounded-xl p-4.5 transition hover:border-cyan-400/40"
                  >
                    <CheckCircle2 size={18} className="text-cyan-400 shrink-0" />
                    <span className="text-sm font-medium text-slate-100">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            REGISTERED COMPANY DETAILS (COMPLIANCE CARD)
        ========================================================== */}
        <section className="py-20 lg:py-24 bg-[#060D1A] border-t border-[#1E2E48]/80">
          <div className="container mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">

              <div className="text-center mb-12">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-[.2em] mb-3">
                  <Building2 size={13} />
                  Corporate Credentials
                </span>

                <h2 className="text-3xl sm:text-4xl font-black text-white">
                  Registered Company Details
                </h2>
                <p className="text-slate-400 text-sm mt-2">
                  Official registration, compliance, and corporate contact records.
                </p>
              </div>

              {/* Terminal-like Details Card */}
              <div className="bg-[#060D1A] rounded-2xl shadow-2xl border border-[#1E2E48] overflow-hidden">

                {/* CIN */}
                <div className="grid sm:grid-cols-3 gap-3 p-5 sm:p-6 border-b border-[#1E2E48]/80 items-center">
                  <div className="font-bold text-white text-sm">
                    Corporate Identity (CIN)
                  </div>
                  <div className="sm:col-span-2 font-mono text-cyan-300 text-sm">
                    U62020DC2026PTC474177
                  </div>
                </div>

                {/* GST */}
                <div className="grid sm:grid-cols-3 gap-3 p-5 sm:p-6 border-b border-[#1E2E48]/80 items-center">
                  <div className="font-bold text-white text-sm">
                    GST Identification Number
                  </div>
                  <div className="sm:col-span-2 font-mono text-cyan-300 text-sm">
                    07AAICH8911J1ZA
                  </div>
                </div>

                {/* Address */}
                <div className="grid sm:grid-cols-3 gap-3 p-5 sm:p-6 border-b border-[#1E2E48]/80">
                  <div className="font-bold text-white text-sm flex items-start gap-2">
                    <MapPin size={17} className="text-cyan-400 mt-0.5 shrink-0" />
                    Registered Office
                  </div>
                  <div className="sm:col-span-2 text-slate-300 text-sm leading-relaxed">
                    Second Floor, 1295, PAN Mandi,
                    <br />
                    Sadar Nala Road, Sadar Bazar,
                    <br />
                    New Delhi, North Delhi, Delhi — 110006
                  </div>
                </div>

                {/* Contact */}
                <div className="grid sm:grid-cols-3 gap-3 p-5 sm:p-6 border-b border-[#1E2E48]/80 items-center">
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <Phone size={17} className="text-cyan-400 shrink-0" />
                    Contact & Support
                  </div>
                  <a
                    href="tel:+917465877467"
                    className="sm:col-span-2 text-cyan-300 hover:text-white transition-colors text-sm font-semibold"
                  >
                    +91 7465877467
                  </a>
                </div>

                {/* Grievance */}
                <div className="grid sm:grid-cols-3 gap-3 p-5 sm:p-6 items-center">
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <Mail size={17} className="text-cyan-400 shrink-0" />
                    Grievance Officer
                  </div>
                  <a
                    href="mailto:Alprocoin@gmail.com"
                    className="sm:col-span-2 text-cyan-300 hover:text-white transition-colors text-sm break-all font-semibold"
                  >
                    Alprocoin@gmail.com
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* =========================================================
            BOTTOM CTA
        ========================================================== */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 bg-[#040814]">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-400/30 bg-gradient-to-r from-[#060D1A] via-[#0A1D36] to-[#08182E] px-8 py-14 sm:px-14 lg:px-16 shadow-[0_0_60px_rgba(56,189,248,0.15)] text-center">

            <div className="absolute top-0 left-0 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-3xl mx-auto">
              <div className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
                Partner With Us
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                Ready to Build Something Remarkable?
              </h2>

              <p className="max-w-2xl mx-auto text-slate-300 leading-relaxed mb-8 text-sm sm:text-base">
                Let's discuss your project specifications and explore how Alprocoin
                can accelerate your engineering milestones.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105"
              >
                Schedule a Consultation
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER
      ========================================================== */}
      <Footer />
    </div>
  );
};

export default About;