import React from 'react';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    Send,
    BarChart3,
    ShieldCheck,
    Zap,
    Code2,
    Globe2,
    Smartphone,
    CheckCircle2,
    ArrowRight,
    Database,
    Terminal
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BulkSMS = () => {
    const { addItem } = useCart();

    const features = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Ultra-Low Latency",
            desc: "Direct carrier connectivity ensuring 98% of messages are delivered within 5 seconds."
        },
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "DLT Compliance",
            desc: "Full assistance with TRAI DLT registration, header approval, and template whitelisting."
        },
        {
            icon: <Code2 className="w-6 h-6" />,
            title: "Robust API",
            desc: "RESTful APIs for seamless integration with your CRM, Website, or Mobile Application."
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: "Real-time Analytics",
            desc: "Detailed delivery reports (DLR), click-through rates, and bounce analysis dashboard."
        }
    ];

    const pricingPlans = [
        {
            name: "Starter Bundle",
            volume: "10,000 SMS",
            price: 2500,
            perSms: "0.25",
            features: ["Transactional/Promotional", "API Access", "Standard Support", "DLT Assistance", "Validity: 1 Year"],
            highlight: false
        },
        {
            name: "Growth Pack",
            volume: "50,000 SMS",
            price: 11500,
            perSms: "0.23",
            features: ["Priority Routing", "Full API Integration", "Custom Sender ID", "Advanced Analytics", "Validity: Unlimited"],
            highlight: true
        },
        {
            name: "Enterprise Bulk",
            volume: "1,00,000+ SMS",
            price: "Custom",
            perSms: "Negotiable",
            features: ["Dedicated Account Manager", "Custom Webhooks", "High Throughput (TPS)", "SLA Guarantee", "White-label Panel"],
            highlight: false
        }
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
                            >
                                <Smartphone className="w-4 h-4" />
                                Direct Carrier Connectivity
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
                            >
                                Reach Millions <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    Instantly.
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-xl max-w-xl mb-8 leading-relaxed"
                            >
                                Reliable bulk messaging for Transactional OTPs, Promotional Alerts, and Critical Notifications with 99.9% uptime.
                            </motion.p>

                            <div className="flex flex-wrap gap-4">
                                <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2">
                                    Start Sending Now <Send className="w-5 h-5" />
                                </button>
                                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all flex items-center gap-2">
                                    View API Docs
                                </button>
                            </div>
                        </div>

                        {/* Gateway Telemetry Mockup */}
                        <div className="lg:w-1/2 relative">
                            <div className="bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 shadow-2xl">
                                <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                                    <div className="flex items-center gap-2">
                                        <Terminal className="w-4 h-4 text-cyan-500" />
                                        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Gateway Monitor</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[10px] text-emerald-500 font-bold uppercase">System Active</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4">
                                        {[
                                            { label: 'Throughput', val: '450/sec' },
                                            { label: 'Delivered', val: '98.2%' },
                                            { label: 'Queue', val: 'Clean' }
                                        ].map((stat, i) => (
                                            <div key={i} className="bg-[#0A1628] p-3 rounded-lg border border-white/5">
                                                <div className="text-[10px] text-gray-500 uppercase">{stat.label}</div>
                                                <div className="text-sm font-mono text-cyan-400 font-bold">{stat.val}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="bg-[#040814] p-4 rounded-xl font-mono text-[11px] text-cyan-500/80 space-y-2 border border-white/5 overflow-hidden">
                                        <div className="flex gap-2">
                                            <span className="text-white/20">10:45:01</span>
                                            <span>POST /v1/sms/send HTTP/1.1</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="text-white/20">10:45:01</span>
                                            <span className="text-emerald-500">Status: 202 Accepted. ID: msg_88219</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="text-white/20">10:45:02</span>
                                            <span>Callback: Delivery Confirmed [Carrier: Jio]</span>
                                        </div>
                                        <div className="h-px bg-white/5 my-2" />
                                        <div className="flex gap-2">
                                            <span className="text-white/20">10:45:05</span>
                                            <span>Queueing bulk_batch_500k...</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-24 bg-[#060D1A]">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="p-8 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/50 transition-all group">
                                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-white">Flexible Messaging Tiers</h2>
                        <p className="text-gray-400">Scale your communication with volume-based cost efficiency.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col ${plan.highlight
                                        ? 'bg-[#0A1D36] border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.1)] scale-105 z-10'
                                        : 'bg-[#060D1A] border-white/5 hover:border-white/20'
                                    }`}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-full uppercase tracking-widest">
                                        Best Value
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                                <p className="text-cyan-400 font-mono text-sm mb-6">{plan.volume}</p>

                                <div className="mb-6">
                                    {typeof plan.price === 'number' ? (
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-bold">₹{plan.price.toLocaleString()}</span>
                                            <span className="text-gray-500 text-sm">/ pack</span>
                                        </div>
                                    ) : (
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                    )}
                                    <p className="text-xs text-gray-500 mt-2">Cost per SMS: ₹{plan.perSms}</p>
                                </div>

                                <div className="space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-start gap-3 text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                                            <span className="text-gray-400">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => {
                                        if (typeof plan.price === 'number') {
                                            addItem({
                                                id: `sms-${plan.volume.toLowerCase().replace(/\s+/g, '-')}`,
                                                name: `Bulk SMS: ${plan.volume}`,
                                                price: plan.price,
                                                category: 'Bulk SMS'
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
                                    {typeof plan.price === 'number' ? 'Purchase Credits' : 'Contact Sales'}
                                </button>

                                {typeof plan.price === 'number' && (
                                    <p className="text-[10px] text-gray-600 text-center mt-4 uppercase">
                                        Excludes 18% GST & DLT Fees
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* DLT Information Banner */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-8 lg:p-12">
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="lg:w-1/3">
                                <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-6">
                                    <Database className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">DLT Registration Assistance</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    Confused about TRAI's DLT guidelines? Our team helps you navigate Entity Registration, Header (Sender ID) approval, and Content Template whitelisting on portals like Vilpower, PingConnect, or BSNL.
                                </p>
                            </div>
                            <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
                                {[
                                    "Entity Registration Support",
                                    "Header/Sender ID Whitelisting",
                                    "Consent Template Approval",
                                    "Content Template Scoped Mapping",
                                    "Monthly Compliance Reports",
                                    "Operator Liaison"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 bg-[#0A1628] rounded-xl border border-white/5">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        <span className="text-gray-300 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BulkSMS;