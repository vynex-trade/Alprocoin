import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

// ==========================================
// FOOTER LINK SECTIONS
// ==========================================
const aboutLinks = [
  { label: "Company Profile", to: "/about" },
  { label: "Our Portfolio", to: "/portfolio" },
  { label: "Our Approach", to: "/our-approach" },
  { label: "Certificates", to: "/certificates" },
  { label: "Careers", to: "/careers" },
  { label: "Company Culture", to: "/culture" },
  { label: "Contact Us", to: "/contact" },
  { label: "Press Releases", to: "/press-release" },
];

const serviceLinks = [
  { label: "Mobile App Dev", to: "/services/mobile-app-development" },
  { label: "Web Development", to: "/services/web-development" },
  { label: "Ecommerce Solutions", to: "/services/ecommerce" },
  { label: "Software Development", to: "/services/software-development" },
  { label: "Blockchain Dev", to: "/services/blockchain-development" },
  { label: "Digital Marketing", to: "/services/digital-marketing" },
  { label: "Cloud & Servers", to: "/services/cloud-compute" },
  { label: "Toll-Free & IVR", to: "/services/ivr" },
];

const fintechAndTechLinks = [
  { label: "Fintech Platform", to: "/fintech" },
  { label: "Fintech Dev Services", to: "/fintech-development" },
  { label: "Custom Software", to: "/custom-software" },
  { label: "React & Next.js", to: "/services/react-nextjs" },
  { label: "ERP & CRM Solutions", to: "/services/erp-crm-solutions" },
  { label: "VPS & Cloud Servers", to: "/services/vps-servers" },
  { label: "Server Management", to: "/services/server-management" },
  { label: "Haryvion Store", to: "/store" },
];

const legalLinks = [
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Returns Policy", to: "/returns" },
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

// ==========================================
// FOOTER COMPONENT
// ==========================================
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#060D1A] text-white border-t border-[#1E2E48]">

      {/* GLOW DECORATIONS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FE7E02]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      {/* BACKGROUND GRID */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-8">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1fr] gap-10 lg:gap-12 pb-14 border-b border-[#1E2E48]/80">

          {/* COL 1: BRAND INFO */}
          <div className="space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/Logo.png"
                alt="Alprocoin"
                className="h-20 w-auto object-contain brightness-110"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </Link>

            <p className="text-sm leading-relaxed text-slate-300 font-normal max-w-md">
              Delivering enterprise-grade fintech solutions, high-performance web applications,
              scalable cloud infrastructure, and custom AI software. We partner with business leaders
              to turn ideas into powerful digital experiences.
            </p>

            {/* CONTACT DETAILS */}
            <div className="space-y-3 pt-2">
              <a
                href="mailto:Alprocoin@gmail.com"
                className="flex items-center gap-3 text-xs font-semibold text-slate-300 hover:text-[#FE7E02] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] group-hover:border-[#FE7E02]/50 transition-colors">
                  <Mail size={14} />
                </div>
                <span>Alprocoin@gmail.com</span>
              </a>

              <a
                href="tel:+919257112126"
                className="flex items-center gap-3 text-xs font-semibold text-slate-300 hover:text-[#FE7E02] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] group-hover:border-[#FE7E02]/50 transition-colors">
                  <Phone size={14} />
                </div>
                <span>+91 9257112126</span>
              </a>

              <a
                href="https://maps.google.com/?q=PAN+Mandi+Sadar+Bazar+Delhi+110006"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-xs font-semibold text-slate-300 hover:text-[#FE7E02] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-[#FE7E02] shrink-0 mt-0.5 group-hover:border-[#FE7E02]/50 transition-colors">
                  <MapPin size={14} />
                </div>
                <span className="leading-relaxed">
                  Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi — 110006
                </span>
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex items-center gap-2 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-[#0A1628] border border-[#1E2E48] flex items-center justify-center text-slate-400 hover:text-[#FE7E02] hover:border-[#FE7E02]/50 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* COL 2: COMPANY */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE7E02]" />
              Company
            </h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs font-medium text-slate-300 hover:text-[#FE7E02] transition-colors duration-150 inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3: SERVICES */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE7E02]" />
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs font-medium text-slate-300 hover:text-[#FE7E02] transition-colors duration-150 inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: FINTECH & CLOUD */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE7E02]" />
              Tech & Solutions
            </h4>
            <ul className="space-y-2.5">
              {fintechAndTechLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs font-medium text-slate-300 hover:text-[#FE7E02] transition-colors duration-150 inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">

          {/* COPYRIGHT & REGISTRATION */}
          <div className="text-center md:text-left space-y-1">
            <p>
              © {currentYear}{" "}
              <span className="font-bold text-white">
                Alprocoin Private Limited
              </span>
              . All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-[11px] text-slate-400">
              <span>CIN: <strong className="text-slate-400 font-normal">U62020DC2026PTC474177</strong></span>
              <span>GST: <strong className="text-slate-400 font-normal">07AAICH8911J1ZA</strong></span>
            </div>
          </div>

          {/* LEGAL LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="hover:text-[#FE7E02] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;