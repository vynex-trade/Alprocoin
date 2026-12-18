import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import {
  Check,
  ShoppingCart,
  ShieldCheck,
  Headphones,
  Server,
  Wrench,
  ArrowRight,
  Search,
  Sparkles,
  Zap,
  Globe,
  Layers,
  Database,
  Lock,
  Cpu,
  Receipt
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  period?: string;
  category: "AMC" | "Hosting" | "Cloud" | "Infrastructure" | "Development" | "Support" | "Setup";
  description: string;
  image: string;
  icon: React.ElementType;
  badge?: string;
}

const products: Product[] = [
  {
    id: "domain-setup",
    name: "Domain & DNS Setup",
    price: 199,
    category: "Setup",
    description: "Professional DNS records routing, Cloudflare CDN proxy, and SPF/DKIM/DMARC email security records setup.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    icon: Wrench,
    badge: "Instant Setup"
  },
  {
    id: "website-amc-basic",
    name: "Website AMC — Basic",
    price: 499,
    period: "/month",
    category: "AMC",
    description: "Weekly backups, uptime ping monitors, SSL renewals, core framework security patches, and routine bug fixes.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    icon: ShieldCheck,
  },
  {
    id: "hosting-starter",
    name: "Starter NVMe Web Hosting",
    price: 149,
    period: "/month",
    category: "Hosting",
    description: "10 GB High-Speed NVMe SSD, free cPanel license, HTTP/3 support, automated daily backups, and unlimited bandwidth.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop",
    icon: Server,
    badge: "NVMe Speed"
  },
  {
    id: "backup-amc",
    name: "Backup & Disaster Recovery AMC",
    price: 999,
    period: "/month",
    category: "AMC",
    description: "Off-site encrypted S3 cloud snapshots, 15-minute RPO/RTO disaster recovery drills, and automated integrity validation.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    icon: Database,
  },
  {
    id: "security-amc",
    name: "Website Security & WAF AMC",
    price: 1499,
    period: "/month",
    category: "AMC",
    description: "Real-time Web Application Firewall (WAF), daily malware scanning, OWASP top 10 hardening, and automated DDoS mitigation.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    icon: Lock,
    badge: "WAF Shield"
  },
  {
    id: "server-management",
    name: "Server Management AMC",
    price: 2499,
    period: "/month",
    category: "AMC",
    description: "Linux/Windows kernel updates, NGINX/Apache tuning, memory leak monitoring, firewall rules, and 24/7 incident SLA.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    icon: Wrench,
  },
  {
    id: "cloud-starter",
    name: "Cloud Compute Starter (VPS)",
    price: 299,
    period: "/month",
    category: "Cloud",
    description: "1 vCPU, 2GB ECC RAM, 40GB NVMe, dedicated IPv4 address, and 1Gbps unmetered network port on Delhi/Mumbai Edge.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    icon: Cpu,
  },
  {
    id: "support-priority",
    name: "Priority Technical Support SLA",
    price: 4999,
    category: "Support",
    description: "Direct WhatsApp hotline access to senior DevOps engineers, guaranteed 15-minute response SLA, and urgent incident triage.",
    image: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=800&auto=format&fit=crop",
    icon: Headphones,
    badge: "15m SLA"
  },
  {
    id: "business-website",
    name: "Business Website Package",
    price: 14999,
    category: "Development",
    description: "5-page bespoke mobile-first responsive web presence, contact form integrations, local SEO schema, and Google Analytics 4.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    icon: Globe,
  },
  {
    id: "corporate-website",
    name: "Corporate Enterprise Website",
    price: 34999,
    category: "Development",
    description: "Multi-page corporate platform with custom headless CMS, dynamic career/press portals, localization, and high-speed SSR.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    icon: ArrowRight,
    badge: "Full CMS"
  },
  {
    id: "ecommerce-starter",
    name: "E-Commerce QuickLaunch",
    price: 29999,
    category: "Development",
    description: "Next.js / WooCommerce online storefront, UPI & Payment Gateway integration, inventory catalog, and automated invoice PDF generator.",
    image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?q=80&w=800&auto=format&fit=crop",
    icon: ShoppingCart,
  },
  {
    id: "react-nextjs",
    name: "React / Next.js 15 SSR Package",
    price: 24999,
    category: "Development",
    description: "Production-ready Single Page Application or Server-Side Rendered web app built with React 19, TypeScript, and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    icon: ArrowRight,
    badge: "Next.js 15"
  },
  {
    id: "dedicated-entry",
    name: "Bare-Metal Dedicated Server — Entry",
    price: 8999,
    period: "/month",
    category: "Infrastructure",
    description: "Intel Xeon 8-Core / 16-Thread, 32GB DDR4 RAM, 2x 512GB NVMe RAID-1, IPMI Remote Access, and 10TB Tier-1 Bandwidth.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    icon: Server,
  },
  {
    id: "managed-infrastructure",
    name: "Managed Cloud Infrastructure AMC",
    price: 9999,
    period: "/month",
    category: "AMC",
    description: "Complete Kubernetes / AWS / GCP infrastructure oversight, CI/CD pipeline maintenance, auto-scaling, and cost optimization.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    icon: ShieldCheck,
  },
  {
    id: "premium-web",
    name: "Premium Web Application (Max Tier)",
    price: 49999,
    category: "Development",
    description: "Full-stack SaaS web application architecture up to the ₹50,000 statutory checkout limit with database schema, auth, and dashboards.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    icon: Layers,
    badge: "Maximum Tier"
  },
];

const categories = ["All", "AMC", "Hosting", "Cloud", "Infrastructure", "Development", "Support", "Setup"] as const;

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function Store() {
  const { addItem, itemCount: totalItems, subtotal: totalPrice } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedItemMap, setAddedItemMap] = useState<Record<string, boolean>>({});

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
    });

    setAddedItemMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemMap((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
      <Navbar />

      <main className="relative pt-36 pb-24 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #FE7E02 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Official Digital Marketplace • INR Pricing
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white mb-4"
            >
              Services &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                Cloud Provisioning
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed font-light"
            >
              Instant provisioning, managed DevOps retainers, and turnkey engineering packages. Select a service tier to add to your order.
            </motion.p>
          </div>

          {/* Floating Cart Indicator (if cart has items) */}
          {totalItems > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-[#060D1A] to-blue-950/60 border border-cyan-500/40 backdrop-blur-md flex items-center justify-between shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {totalItems} {totalItems === 1 ? "Item" : "Items"} in Cart
                  </div>
                  <div className="text-xs text-slate-400">Subtotal: {formatINR(totalPrice)} (+ 18% GST)</div>
                </div>
              </div>
              <Link
                to="/cart"
                className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-2"
              >
                View Cart &amp; Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}

          {/* Search & Category Filter Controls */}
          <div className="space-y-4 mb-10">
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search AMC, VPS, Hosting, Next.js, or Domain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#060D1A] border border-[#1E2E48] focus:border-cyan-500 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-white bg-[#0A1628] px-2 py-0.5 rounded"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${isActive
                      ? "bg-cyan-500 text-[#040814] shadow-[0_0_20px_rgba(6,182,212,0.3)] font-bold"
                      : "bg-[#060D1A] text-slate-300 border border-[#1E2E48] hover:border-cyan-500/40 hover:text-white"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8">
              <Server className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No matching products or services found</h3>
              <p className="text-slate-400 text-sm mb-6">Try searching with a different keyword or resetting your category filter.</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-6 py-2.5 bg-cyan-500 text-[#040814] font-bold text-xs rounded-xl"
              >
                Reset Catalog Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const IconComponent = product.icon;
                const isJustAdded = addedItemMap[product.id];

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group relative shadow-lg"
                  >
                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 right-4 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                        {product.badge}
                      </div>
                    )}

                    <div>
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>

                      <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 mb-1">
                        {product.category}
                      </div>

                      <h2 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1 mb-2">
                        {product.name}
                      </h2>

                      <p className="text-slate-400 text-xs leading-relaxed font-light min-h-[54px] line-clamp-3">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/5 mt-5">
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-2xl font-extrabold font-mono text-white">
                          {formatINR(product.price)}
                        </span>
                        {product.period && (
                          <span className="text-xs text-slate-400 font-mono">{product.period}</span>
                        )}
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`w-full py-3 rounded-xl font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 ${isJustAdded
                          ? "bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                          : "bg-[#0A1628] hover:bg-cyan-500 text-white hover:text-[#040814] border border-[#1E2E48] hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                          }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4" /> Added to Cart!
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" /> Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
              </div>
          )}

          {/* Statutory Notice & Checkout Banner */}
          <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] border border-[#1E2E48] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 blur-[80px] pointer-events-none" />

            <div className="relative z-10 text-left max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] uppercase tracking-wider mb-2">
                <Receipt className="w-3.5 h-3.5" /> GST Invoicing • Alprocoin India Pvt Ltd
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Need Custom Scope or Enterprise Quoting?
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                For complex deployments exceeding ₹50,000 or custom enterprise master services agreements (MSA), consult directly with our technical sales division.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <Link
                to="/cart"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-xs transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
              >
                Proceed to Cart <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] hover:border-cyan-500/40 text-white font-semibold text-xs transition-all flex items-center justify-center"
              >
                Request Enterprise Quote
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}