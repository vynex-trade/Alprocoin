import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Server,
  Shield,
  Cloud,
  Rocket,
  Cpu,
  Code2,
  Terminal,
  Check,
  ArrowRight,
  Lock,
  Activity,
  Layers,
  Globe,
  Award,
  Sparkles,
  CheckCircle2,
  Heart,
  Zap,
  Target,
  Users,
  Compass,
  Database,
  Smartphone,
  Network,
} from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Arjun Mehta",
      role: "Founder & Chief Technology Officer",
      expertise: "Cloud Architecture, Bare-Metal & Distributed Systems",
      experience: "10+ Years",
      projectsDelivered: "80+",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      bio: "Ex-enterprise infrastructure lead with deep mastery over hypervisors, KVM orchestration, Tier-4 datacenter clustering, and high-concurrency payment routing engines.",
      specialties: [
        "Cloud Architecture (AWS / KVM)",
        "Bare-Metal Server Arrays",
        "PCI-DSS Level 1 Infrastructure",
        "Distributed Fault-Tolerance",
      ],
      icon: Server,
      badge: "Architecture Lead",
      badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
    },
    {
      name: "Priya Sharma",
      role: "Head of Product & Full-Stack Engineering",
      expertise: "React, Next.js 15, Node.js & Distributed APIs",
      experience: "8+ Years",
      projectsDelivered: "55+",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      bio: "Full-stack specialist pioneering Next.js App Router architectures, multi-tenant ERP platforms, and micro-frontend portals for leading Indian enterprises and startups.",
      specialties: [
        "Next.js 15 & React 19 RSC",
        "High-Throughput Node.js Microservices",
        "Enterprise ERP / CRM Design",
        "Stateful WebSocket Protocols",
      ],
      icon: Code2,
      badge: "Frontend & API Lead",
      badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
    },
    {
      name: "Rahul Verma",
      role: "Lead DevOps & 24/7 NOC Administrator",
      expertise: "Linux Kernel, Kubernetes, CI/CD & Auto-Scaling",
      experience: "7+ Years",
      projectsDelivered: "60+",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      bio: "Linux sysadmin and container orchestrator managing zero-downtime rolling deployments, automated Prometheus telemetry, and multi-region disaster recovery replication.",
      specialties: [
        "Kubernetes & Docker Swarm",
        "RHEL / Ubuntu Hardened Kernels",
        "Prometheus & Grafana Telemetry",
        "Automated CI/CD GitOps",
      ],
      icon: Terminal,
      badge: "Infrastructure & DevOps",
      badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
    },
    {
      name: "Ananya Patel",
      role: "Lead Mobile App Architect",
      expertise: "iOS, Android, React Native & Flutter Engine",
      experience: "6+ Years",
      projectsDelivered: "40+",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      bio: "Mobile systems specialist with a proven record of shipping 60fps biometric-enabled fintech apps, real-time logistics trackers, and offline-first enterprise field tools.",
      specialties: [
        "React Native & Flutter TurboModules",
        "Native Swift & Kotlin Modules",
        "Biometric 2FA & Secure Enclave",
        "App Store / Play Store Optimization",
      ],
      icon: Smartphone,
      badge: "Mobile Ecosystem",
      badgeColor: "text-[#6366F1] bg-[#6366F1]/10 border-[#6366F1]/30",
    },
    {
      name: "Vikram Singh",
      role: "Cybersecurity & BGP Network Architect",
      expertise: "Zero-Trust Firewalls, DDoS Mitigation & SOC",
      experience: "8+ Years",
      projectsDelivered: "50+",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      bio: "Security-first network engineer managing BGP Anycast routing, 1.2+ Tbps inline automated DDoS scrubbing, and strict ISO/IEC 27001 ISMS governance.",
      specialties: [
        "1.2 Tbps DDoS Scrubbing",
        "BGP Routing & Custom ASN Peering",
        "CIS Benchmark OS Hardening",
        "Penetration Testing & SOC 2",
      ],
      icon: Shield,
      badge: "Cybersecurity & NOC",
      badgeColor: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30",
    },
    {
      name: "Sneha Reddy",
      role: "Database & Cloud Storage Architect",
      expertise: "PostgreSQL, MongoDB, Redis & S3 Object Fabric",
      experience: "6+ Years",
      projectsDelivered: "45+",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
      bio: "Data layer architect specializing in high-throughput query optimization, sharded MongoDB clusters, sub-millisecond Redis caches, and Ceph-distributed storage arrays.",
      specialties: [
        "PostgreSQL Connection Pooling & Indexing",
        "Sharded NoSQL Architecture",
        "S3 Erasure Coded (8+4) Storage",
        "Point-in-Time Database Recovery",
      ],
      icon: Database,
      badge: "Data & Storage Lead",
      badgeColor: "text-[#EC4899] bg-[#EC4899]/10 border-[#EC4899]/30",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "First-Principles Client Empathy",
      description:
        "We dive deep into your commercial model, traffic patterns, and operational bottlenecks before drafting architecture diagrams or provisioning servers.",
    },
    {
      icon: Zap,
      title: "Zero-Downtime Obsession",
      description:
        "Fast delivery without technical debt. Every pipeline release is backed by automated smoke tests, health probes, and instant automated rollback safeguards.",
    },
    {
      icon: Target,
      title: "Business-Driven ROI Focus",
      description:
        "We build practical digital systems that reduce cloud wastage, eliminate manual overhead, and drive measurable revenue expansion for your enterprise.",
    },
  ];

  const highlights = [
    { value: "1,000+", label: "Managed Cloud & Bare-Metal Nodes", sub: "Across Indian Datacenters" },
    { value: "300+", label: "Production Platforms Shipped", sub: "Fintech, Web & Cloud" },
    { value: "50+ Yrs", label: "Combined Engineering Experience", sub: "Tier-1 Tech Backgrounds" },
    { value: "24/7/365", label: "Active NOC & SysAdmin Watch", sub: "< 15 Min SLA Response" },
  ];

  return (
    <div className="min-h-screen bg-[#040814] text-[#1E2E48] selection:bg-[#FE7E02] selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#1E2E48]">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#0284C7]/20 to-[#FE7E02]/15 blur-[120px] pointer-events-none rounded-full" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-[#FE7E02]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#060D1A] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-inner shadow-cyan-500/10">
            <span className="w-2 h-2 rounded-full bg-[#FE7E02] animate-pulse" />
            ENGINEERING LEADERSHIP • SENIOR ARCHITECTS & CLOUD ENGINEERS
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
            Meet the Engineers Behind <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FE7E02]">
              Your Sovereign Digital Growth
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
            A multidisciplinary engineering squad of Indian software architects, cloud hypervisor specialists, and cybersecurity leads dedicated to building fault-tolerant infrastructure and high-velocity web platforms.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#team-grid"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
            >
              Explore Core Architects
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
            >
              Join Our Engineering Squad
            </Link>
          </div>

          {/* Real-Time Engineering Team Telemetry HUD */}
          <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                  CORE TEAM TELEMETRY • HARYVION TECH INDIA
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                <span>SPECIALIZATION: <strong className="text-white">Cloud / Web / Fintech</strong></span>
                <span>AVAILABILITY: <strong className="text-[#FE7E02]">24/7/365 Active NOC</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">DEPLOYMENT SPEED</div>
                <div className="text-lg font-bold text-white mt-1">&lt; 14 Days</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">Rapid MVP Delivery</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">CODE QUALITY SLA</div>
                <div className="text-lg font-bold text-[#FE7E02] mt-1">100% Tested</div>
                <div className="text-xs text-[#94A3B8] mt-0.5">Automated CI/CD Gates</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">DATACENTER UPTIME</div>
                <div className="text-lg font-bold text-white mt-1">99.995%</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">Tier-4 Infrastructure</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">ACTIVE DOMAINS</div>
                <div className="text-lg font-bold text-[#FE7E02] mt-1">15+ States</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">Pan-India Deployment</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Team Grid */}
      <section id="team-grid" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A]/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              OUR LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
              The Engineering Core
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              Each team member brings deep technical mastery, hands-on production experience, and a relentless commitment to engineering excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => {
              const Icon = member.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl"
                >
                  <div>
                    {/* Header: Avatar + Badge */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="relative">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-[#1E2E48] group-hover:border-[#FE7E02] transition-all shadow-md"
                        />
                        <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02]">
                          <Icon size={14} />
                        </div>
                      </div>
                      <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${member.badgeColor}`}>
                        {member.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#FE7E02] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-mono text-[#FE7E02] font-semibold mb-2">{member.role}</p>
                    <p className="text-xs text-[#94A3B8] mb-6">{member.expertise}</p>

                    {/* Metric Pills */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="p-3 rounded-xl bg-[#0A1628] border border-[#1E2E48] text-center">
                        <div className="text-base font-bold text-white font-mono">{member.experience}</div>
                        <div className="text-[10px] text-[#94A3B8] font-mono uppercase mt-0.5">Experience</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#0A1628] border border-[#1E2E48] text-center">
                        <div className="text-base font-bold text-[#FE7E02] font-mono">{member.projectsDelivered}</div>
                        <div className="text-[10px] text-[#94A3B8] font-mono uppercase mt-0.5">Projects Built</div>
                      </div>
                    </div>

                    <p className="text-xs text-[#1E2E48] leading-relaxed mb-6">{member.bio}</p>
                  </div>

                  {/* Specialties List */}
                  <div className="pt-4 border-t border-[#1E2E48]">
                    <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-2.5 font-semibold">
                      Technical Specialties:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {member.specialties.map((spec, sIndex) => (
                        <span
                          key={sIndex}
                          className="px-2.5 py-1 rounded-lg bg-[#0A1628] border border-[#1E2E48] text-[11px] font-mono text-[#1E2E48]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Principles & Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              HOW WE OPERATE
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
              Our Core Engineering Values
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              We operate as a technical partner, not a generic outsourcing vendor. Here is what anchors our daily work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/40 transition-all text-left flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{v.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infrastructure & Highlights Counter Strip */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#060D1A] border border-[#1E2E48] text-center"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FE7E02]">
                  {h.value}
                </div>
                <div className="text-sm font-bold text-white mt-2">{h.label}</div>
                <div className="text-xs text-[#94A3B8] font-mono mt-0.5">{h.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48] relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
            <Rocket className="w-3.5 h-3.5" /> WE ARE EXPANDING OUR CORE PODS
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
            Want to Collaborate or Join Our Engineering Squad?
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
            Whether you need a dedicated cloud & software team for your platform or are looking to build high-impact systems with us, our engineering doors are always open.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
            >
              Explore Open Engineering Roles
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
            >
              Initiate Project Discussion
            </Link>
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

export default Team;