import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Lightbulb,
  Handshake,
  TrendingUp,
  Scale,
  Trophy,
  Heart,
  Banknote,
  HeartPulse,
  GraduationCap,
  Laptop,
  Sun,
  Utensils,
  Cake,
  Dumbbell,
  UserPlus,
  Rocket,
  Crown,
  Image as ImageIcon,
  Sparkles,
  Users,
  CheckCircle2,
  ArrowRight,
  PartyPopper,
  ShieldCheck,
  Building2,
  Smile,
  Compass,
  Gift,
  Zap,
  Globe,
  Coffee,
  Code2,
  Lock,
} from "lucide-react";

const Culture = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      title: "Annual Foundation & Engineering Milestone",
      subtitle: "Celebrating Tech Excellence & Team Growth",
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=600&fit=crop",
      badge: "🎉 Foundation Day",
      badgeColor: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30",
    },
    {
      title: "Annual Tech Retreat & Team Offsite",
      subtitle: "Strategic Roadmapping & Outdoor Bonding",
      category: "Outing",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
      badge: "🌲 Engineering Offsite",
      badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
    },
    {
      title: "Diwali & Cultural Festival Gala",
      subtitle: "Festive Traditions, Rangoli & Celebrations",
      category: "Festival",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop",
      badge: "🪔 Festive Celebrations",
      badgeColor: "text-[#FE7E02] bg-[#FE7E02]/10 border-[#FE7E02]/30",
    },
    {
      title: "Sprint Hackathons & Birthday Bashes",
      subtitle: "Rapid Prototyping & Monthly Team Festivities",
      category: "Celebration",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop",
      badge: "🎂 Team Festivities",
      badgeColor: "text-[#EC4899] bg-[#EC4899]/10 border-[#EC4899]/30",
    },
    {
      title: "Innovation Day & Tech Showcases",
      subtitle: "Open-Source Demos & Architecture Jams",
      category: "Special Day",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop",
      badge: "💡 Innovation Jam",
      badgeColor: "text-[#6366F1] bg-[#6366F1]/10 border-[#6366F1]/30",
    },
  ];

  const differentiators = [
    {
      icon: Lightbulb,
      title: "First-Principles Innovation",
      description:
        "We reject dogma and encourage radical problem-solving. Engineers are given direct ownership to prototype bold ideas and challenge existing architecture.",
    },
    {
      icon: Handshake,
      title: "High-Trust Collaboration",
      description:
        "Zero office politics. We foster radical transparency, open pull-request feedback, and cross-functional synergy between designers, developers, and architects.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Upskilling & Certifications",
      description:
        "We invest directly in your growth with sponsored AWS, Kubernetes, and security certifications, plus dedicated weekly learning sprints.",
    },
    {
      icon: Scale,
      title: "True Async Work-Life Balance",
      description:
        "We judge output over hours logged. Flexible hybrid schedules and async communication allow engineers to enter deep focus states without burnout.",
    },
    {
      icon: Trophy,
      title: "Meritocratic Rewards & Equity",
      description:
        "High-impact contributions are recognized swiftly with performance bonuses, expedited title promotions, and engineering spot awards.",
    },
    {
      icon: Heart,
      title: "Inclusive & Empowering Space",
      description:
        "We celebrate diverse perspectives. Every engineer, regardless of seniority, has an equal voice in architectural decision-making and product direction.",
    },
  ];

  const benefits = [
    {
      icon: Banknote,
      title: "Competitive Compensation",
      description: "Top-tier benchmarked market salaries with bi-annual performance appraisals.",
    },
    {
      icon: HeartPulse,
      title: "Comprehensive Health Cover",
      description: "100% cashless medical & accidental insurance for you and your direct dependents.",
    },
    {
      icon: GraduationCap,
      title: "Annual Learning Stipend",
      description: "₹50,000+ yearly budget for technical books, online courses, and global conferences.",
    },
    {
      icon: Laptop,
      title: "Premium Hardware Setup",
      description: "Latest Apple MacBook Pro (M3) or high-spec Linux developer workstations.",
    },
    {
      icon: Sun,
      title: "Generous Leave Policy",
      description: "24 paid vacation days, flexible wellness leaves, and mandatory birthday time off.",
    },
    {
      icon: Utensils,
      title: "Catered Meals & Pantry",
      description: "Complimentary nutritious lunches, premium espresso, and healthy artisanal snacks.",
    },
    {
      icon: Cake,
      title: "Milestone Celebrations",
      description: "Regular team game nights, hackathon dinners, and grand anniversary celebrations.",
    },
    {
      icon: Dumbbell,
      title: "Fitness & Wellness Perks",
      description: "Monthly gym/sports membership reimbursements and mental wellness counseling.",
    },
  ];

  const journeySteps = [
    {
      step: "01",
      icon: UserPlus,
      title: "Immersive Onboarding (Day 1 - 30)",
      description:
        "Receive your hardware setup, meet your dedicated senior mentor, explore our architecture codebase, and ship your first production pull request within two weeks.",
    },
    {
      step: "02",
      icon: Rocket,
      title: "Core Ownership (Month 2 - 3)",
      description:
        "Take charge of feature epics, participate in system design reviews, and collaborate closely with product leads on mission-critical client deployments.",
    },
    {
      step: "03",
      icon: TrendingUp,
      title: "Growth & Specialization (Month 4 - 12)",
      description:
        "Deepen your expertise across cloud-native microservices, fintech integrations, or AI workflows with sponsored certifications and bi-annual promotions.",
    },
    {
      step: "04",
      icon: Crown,
      title: "Technical Leadership (Year 2+)",
      description:
        "Lead engineering pods, architect multi-tenant platforms, mentor incoming developers, and represent Haryvion at industry tech summits.",
    },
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
            PEOPLE FIRST • ENGINEERING EXCELLENCE & BELONGING
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
            Where Passionate Engineers <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FE7E02] via-[#FE7E02] to-[#FE7E02]">
              Build The Future of Technology
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#94A3B8] max-w-4xl mx-auto leading-relaxed mb-12">
            At Alprocoin India Pvt Ltd, we cultivate a high-trust, asynchronous engineering culture that celebrates bold ideas, technical craftsmanship, and mutual respect. Explore life behind our code.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              to="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20 group"
            >
              Explore Open Engineering Roles
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#gallery"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/60 hover:text-white transition-all"
            >
              View Life at Haryvion Gallery
            </a>
          </div>

          {/* Culture Telemetry HUD */}
          <div className="mt-16 max-w-5xl mx-auto bg-[#060D1A]/90 backdrop-blur-md rounded-2xl border border-[#1E2E48] p-6 text-left shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2E48]">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FE7E02] animate-ping" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#FE7E02] font-bold">
                  PEOPLE & WORKPLACE TELEMETRY • HARYVION HQ
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-[#94A3B8]">
                <span>LOCATION: <strong className="text-white">Sadar Bazar, New Delhi (HQ)</strong></span>
                <span>MODEL: <strong className="text-[#FE7E02]">Flexible Hybrid Ready</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-center sm:text-left">
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">RETENTION RATE</div>
                <div className="text-lg font-bold text-white mt-1">94.8%</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">High Stability Index</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">DIVERSITY RATIO</div>
                <div className="text-lg font-bold text-[#FE7E02] mt-1">Equal Pay (1:1)</div>
                <div className="text-xs text-[#94A3B8] mt-0.5">Zero Gender Pay Gap</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">LEARNING BUDGET</div>
                <div className="text-lg font-bold text-white mt-1">₹50,000 / Yr</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">Per Full-Time Engineer</div>
              </div>
              <div className="p-3 bg-[#0A1628] rounded-xl border border-[#1E2E48]">
                <div className="text-xs text-[#94A3B8] font-mono">TEAM VIBE RATING</div>
                <div className="text-lg font-bold text-[#FE7E02] mt-1">4.9 / 5.0</div>
                <div className="text-xs text-[#FE7E02] mt-0.5">Internal Anonymous Survey</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A]/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              MOMENTS & MEMORIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
              Life at Alprocoin
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              A visual chronicle of our team offsites, annual foundation celebrations, hackathon sprints, and cultural festivities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(item.image)}
                className="group rounded-2xl bg-[#060D1A] border border-[#1E2E48] overflow-hidden hover:border-[#FE7E02]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-[#0A1628]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border backdrop-blur-md ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-[#040814]/80 text-white font-mono text-xs border border-[#FE7E02]/40 shadow-lg">
                      Click to Expand Photo
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#FE7E02] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] font-mono">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-pointer animate-fade-in"
        >
          <div className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden border border-[#1E2E48] shadow-2xl bg-[#060D1A]">
            <img src={selectedImage} alt="Expanded preview" className="w-full h-full object-contain" />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-[#0A1628]/80 hover:bg-[#1E2E48] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm border border-[#1E2E48] backdrop-blur-sm transition-all"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Core Culture Differentiators */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              OUR GUIDING PRINCIPLES
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
              What Defines Our Engineering DNA
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              We design our organizational habits around high autonomy, continuous code craftsmanship, and genuine psychological safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((diff, idx) => {
              const Icon = diff.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#060D1A] p-8 border border-[#1E2E48] hover:border-[#FE7E02]/50 transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-6 group-hover:scale-110 group-hover:border-[#FE7E02] transition-all">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{diff.title}</h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{diff.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comprehensive Perks & Benefits */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              HOLISTIC WELLBEING
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-6">
              More Than Just A Workplace
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              Industry-leading benefits tailored to support your physical health, financial peace, and intellectual expansion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#060D1A] border border-[#1E2E48] hover:border-[#FE7E02]/40 transition-all flex flex-col justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] mb-4">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1.5">{b.title}</h4>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{b.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Progression Roadmap */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1E2E48]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold">
              TRANSPARENT GROWTH TRACK
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 mb-4">
              Your Career Journey at Haryvion
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Clear expectations, continuous mentorship, and predictable advancement milestones from Day 1 to Technical Leadership.
            </p>
          </div>

          <div className="space-y-6">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-[#060D1A] border border-[#1E2E48] flex items-start gap-5 hover:border-[#FE7E02]/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] flex-shrink-0 font-mono font-bold text-sm">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                      <Icon className="text-[#FE7E02] w-4 h-4" />
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Photo Banner */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] border-t border-b border-[#1E2E48] text-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-[#FE7E02] font-mono text-xs tracking-wider uppercase font-semibold mb-3 inline-block">
            UNIFIED MISSION
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-4">
            One Team. One Vision. <span className="text-[#FE7E02]">Alprocoin.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Empowering passionate engineers, designers, and cloud architects to build ground-breaking digital systems for India and the world.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-[#060D1A] to-[#040814]">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1628] border border-[#1E2E48] text-[#FE7E02] text-xs font-mono font-bold uppercase mb-6">
            <Rocket className="w-3.5 h-3.5" /> WE ARE HIRING SENIOR & MID-LEVEL TALENT
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6">
            Ready To Write Your Success Story With Us?
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] mb-10 leading-relaxed max-w-2xl mx-auto">
            Check out our active job openings across full-stack engineering, cloud infrastructure, AI systems, and UI/UX design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#FE7E02] hover:from-[#0369A1] hover:to-[#0891B2] transition-all shadow-lg shadow-cyan-500/20"
            >
              View Open Positions
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/917465877467"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-[#1E2E48] bg-[#0A1628] border border-[#1E2E48] hover:border-[#FE7E02] hover:text-white transition-all"
            >
              Contact HR Hotline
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

export default Culture;