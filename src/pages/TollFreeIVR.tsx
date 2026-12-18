import React from 'react';
import { motion } from 'framer-motion';
import {
    PhoneIncoming,
    Headset,
    Mic2,
    BarChart3,
    ShieldCheck,
    Zap,
    Layers,
    Settings2,
    CheckCircle2,
    ArrowRight,
    PhoneCall,
    Volume2,
    Clock
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TollFreeIVR = () => {
    const { addItem } = useCart();

    const features = [
        {
            icon: <Layers className="w-6 h-6" />,
            title: "Multi-Level IVR",
            desc: "Create complex call flows with nested menus (e.g., Press 1 for Sales, 2 for Support)."
        },
        {
            icon: <Mic2 className="w-6 h-6" />,
            title: "Call Recording",
            desc: "Securely record and store every conversation for quality assurance and compliance."
        },
        {
            icon: <Settings2 className="w-6 h-6" />,
            title: "Smart Routing",
            desc: "Route calls based on time, geography, or agent availability to ensure zero missed leads."
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: "Live Dashboard",
            desc: "Monitor active calls, wait times, and agent performance in a real-time visual interface."
        }
    ];

    const pricingPlans = [
        {
            name: "Smart Virtual Number",
            price: 1499,
            description: "Ideal for startups needing a professional virtual presence.",
            features: ["1 Virtual Mobile Number", "Single-Level IVR", "Call Logs & Recording", "Email Notifications", "Standard Support"],
            buttonText: "Purchase Plan",
            highlight: false
        },
        {
            name: "Enterprise Toll-Free",
            price: 4999,
            description: "Standard 1800 series number with advanced routing.",
            features: ["1800 Toll-Free Number", "Multi-Level IVR Menu", "Unlimited Extensions", "CRM Integration", "Priority 24/7 Support"],
            buttonText: "Get Started",
            highlight: true
        },
        {
            name: "Contact Center Suite",
            price: "Custom",
            description: "Full-scale cloud telephony for high-volume support teams.",
            features: ["Predictive Dialer", "Agent Performance Analytics", "API for Custom Apps", "Dedicated Server", "Custom Voice Talent Support"],
            buttonText: "Talk to Expert",
            highlight: false
        }
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
                            >
                                <Headset className="w-4 h-4" />
                                Enterprise Cloud Telephony
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
                            >
                                Intelligent <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    Voice Systems
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-xl max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0"
                            >
                                Project a professional image with 1800 Toll-Free numbers and automated IVR menus that handle calls even when you aren't available.
                            </motion.p>

                            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                                <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2">
                                    Get Your Number <PhoneCall className="w-5 h-5" />
                                </button>
                                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all flex items-center gap-2">
                                    View Demo Panel
                                </button>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            {/* Call Telemetry Mockup */}
                            <div className="relative z-10 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 shadow-2xl">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                                            <PhoneIncoming className="w-5 h-5 text-cyan-500" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold">Incoming Call</div>
                                            <div className="text-[10px] text-gray-500 font-mono">+91 98XXX XXXXX</div>
                                        </div>
                                    </div>
                                    <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                                        Routing to Sales
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-[#0A1628] p-4 rounded-xl border border-white/5">
                                            <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase mb-2">
                                                <Clock className="w-3 h-3" /> Wait Time
                                            </div>
                                            <div className="text-xl font-mono text-cyan-400">00:12s</div>
                                        </div>
                                        <div className="bg-[#0A1628] p-4 rounded-xl border border-white/5">
                                            <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase mb-2">
                                                <Volume2 className="w-3 h-3" /> Signal
                                            </div>
                                            <div className="text-xl font-mono text-emerald-400">HD Voice</div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-[#040814] rounded-xl border border-white/5">
                                        <div className="text-[10px] text-gray-500 uppercase mb-3">IVR Flow Map</div>
                                        <div className="space-y-2">
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full w-2/3 bg-cyan-500" />
                                            </div>
                                            <div className="flex justify-between text-[9px] font-mono text-cyan-500/50">
                                                <span>GREETING</span>
                                                <span>MENU_LEVEL_1</span>
                                                <span>AGENT_RING</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 blur-[80px] rounded-full" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-24 bg-[#060D1A]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Why Haryvion Cloud Voice?</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Replace traditional hardware with a cloud-based communication suite that scales with your business.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="p-8 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Subscription Tiers</h2>
                        <p className="text-gray-400">Affordable monthly plans for premium telephony features.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative group p-8 rounded-3xl border transition-all duration-300 flex flex-col ${plan.highlight
                                        ? 'bg-[#0A1D36] border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.1)] scale-105 z-10'
                                        : 'bg-[#060D1A] border-white/5 hover:border-white/20'
                                    }`}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-full uppercase tracking-widest">
                                        Best for Business
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                <div className="mb-6">
                                    {typeof plan.price === 'number' ? (
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-bold">₹{plan.price.toLocaleString()}</span>
                                            <span className="text-gray-500 text-sm">/ month</span>
                                        </div>
                                    ) : (
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                    )}
                                    <p className="text-sm text-gray-500 mt-2">{plan.description}</p>
                                </div>

                                <div className="space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-start gap-3 text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                                            <span className="text-gray-400">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => {
                                        if (typeof plan.price === 'number') {
                                            addItem({
                                                id: `ivr-${plan.name.toLowerCase().replace(/\s+/g, '-')}`,
                                                name: `IVR: ${plan.name}`,
                                                price: plan.price,
                                                category: 'IVR'
                                            });
                                        } else {
                                            window.location.href = '/contact';
                                        }
                                    }}
                                    className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight
                                            ? 'bg-cyan-500 text-[#040814] hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                                            : 'bg-white/5 text-white hover:bg-white/10'
                                        }`}
                                >
                                    {plan.buttonText}
                                </button>

                                {typeof plan.price === 'number' && (
                                    <p className="text-[10px] text-gray-600 text-center mt-4 uppercase tracking-tighter">
                                        Setup Fee May Apply • +18% GST
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-white/5 rounded-3xl p-8 lg:p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4 text-white">Need a Custom Voice Solution?</h2>
                        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                            Our experts can build custom API-based voice workflows for high-volume call centers and enterprise automation.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="/contact"
                                className="px-8 py-4 bg-white text-[#040814] font-bold rounded-xl hover:bg-gray-200 transition-all"
                            >
                                Request a Quote
                            </a>
                            <a
                                href="tel:+919257112126"
                                className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-all flex items-center gap-2"
                            >
                                Call Sales: +91 92571 12126
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default TollFreeIVR;