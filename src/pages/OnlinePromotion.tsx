import React from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    Target,
    Share2,
    Search,
    Zap,
    MousePointer2,
    BarChart3,
    Users,
    CheckCircle2,
    ArrowRight,
    MessageSquare,
    Globe,
    Rocket
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OnlinePromotion = () => {
    const { addItem } = useCart();

    const growthTactics = [
        {
            icon: <Search className="w-6 h-6" />,
            title: "Search Dominance",
            desc: "Aggressive SEO and SEM strategies to put your brand at the top of Google results for high-intent keywords."
        },
        {
            icon: <Share2 className="w-6 h-6" />,
            title: "Social Viral Loops",
            desc: "Data-driven social media campaigns designed to trigger engagement and organic sharing across platforms."
        },
        {
            icon: <Target className="w-6 h-6" />,
            title: "Precision PPC",
            desc: "Micro-targeted ad campaigns across Meta, Google, and LinkedIn with a focus on maximum ROAS (Return on Ad Spend)."
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Influencer Outreach",
            desc: "Connecting your brand with key industry voices to build authentic trust and reach new audiences."
        }
    ];

    const plans = [
        {
            name: "Visibility Kickstart",
            price: 14999,
            description: "Perfect for new brands looking to establish an initial online footprint.",
            features: ["Social Media Setup", "Basic SEO Audit", "₹2,000 Ad Credit Included", "Weekly Performance Reports", "2 Graphic Assets / Month"],
            highlight: false
        },
        {
            name: "Growth Engine",
            price: 34999,
            description: "Our most popular plan for businesses ready to scale conversions.",
            features: ["Advanced SEO Management", "PPC Campaign Handling", "Content Marketing Strategy", "Competitor Tracking", "10 High-Quality Creatives"],
            highlight: true
        },
        {
            name: "Market Dominator",
            price: "Custom",
            description: "Aggressive multi-channel promotion for enterprise-level market share.",
            features: ["Video Marketing (Reels/Ads)", "Influencer Management", "Conversion Rate Optimization", "Dedicated Growth Hacker", "24/7 Priority Dashboard"],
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
                                <Rocket className="w-4 h-4" />
                                Hyper-Growth Marketing
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
                            >
                                Velocity Meets <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    Visibility.
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-xl max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0"
                            >
                                Haryvion transforms quiet brands into digital powerhouses through scientific promotion, data-driven targeting, and creative excellence.
                            </motion.p>

                            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                                <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2">
                                    Launch Your Brand <TrendingUp className="w-5 h-5" />
                                </button>
                                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
                                    View Success Stories
                                </button>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            {/* Growth Telemetry Dashboard */}
                            <div className="relative z-10 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 shadow-2xl">
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                                    <div className="text-xs font-mono text-cyan-500 uppercase tracking-widest font-bold">Campaign: Live Performance</div>
                                    <div className="flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-500" />
                                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="p-4 bg-[#0A1628] rounded-xl border border-white/5">
                                        <div className="text-[10px] text-gray-500 uppercase mb-1">Engagements</div>
                                        <div className="text-2xl font-bold text-cyan-400">+124.8%</div>
                                    </div>
                                    <div className="p-4 bg-[#0A1628] rounded-xl border border-white/5">
                                        <div className="text-[10px] text-gray-500 uppercase mb-1">Conversion</div>
                                        <div className="text-2xl font-bold text-emerald-400">4.12%</div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-xs text-gray-400">
                                        <span>Impression Velocity</span>
                                        <span className="text-cyan-500">8.2k / hr</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "85%" }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                                        />
                                    </div>
                                    <div className="pt-4 flex justify-around">
                                        <Globe className="w-5 h-5 text-gray-600" />
                                        <BarChart3 className="w-5 h-5 text-cyan-500" />
                                        <MousePointer2 className="w-5 h-5 text-gray-600" />
                                        <Zap className="w-5 h-5 text-gray-600" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Glow */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 blur-[80px] rounded-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotion Tactics Grid */}
            <section className="py-24 bg-[#060D1A]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Strategic Promotion</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            We don't just "advertise"—we engineer interest and capture intent using the industry's most advanced tools.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {growthTactics.map((tactic, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="p-8 bg-[#060D1A] border border-[#1E2E48] rounded-2xl hover:border-cyan-500/50 transition-all group"
                            >
                                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                                    {tactic.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{tactic.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {tactic.desc}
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
                        <h2 className="text-4xl font-bold mb-4 font-sans">Growth Retainers</h2>
                        <p className="text-gray-400 italic font-serif opacity-80 decoration-cyan-500/50">Invest in your brand's digital legacy.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative group p-8 rounded-3xl border transition-all duration-300 flex flex-col ${plan.highlight
                                        ? 'bg-[#0A1D36] border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.1)] scale-105 z-10'
                                        : 'bg-[#060D1A] border-white/5 hover:border-white/20'
                                    }`}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-full uppercase tracking-widest">
                                        Best Value
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{plan.name}</h3>
                                <div className="mb-6">
                                    {typeof plan.price === 'number' ? (
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-bold">₹{plan.price.toLocaleString()}</span>
                                            <span className="text-gray-500 text-sm">/ month</span>
                                        </div>
                                    ) : (
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                    )}
                                    <p className="text-sm text-gray-500 mt-2 min-h-[40px]">{plan.description}</p>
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
                                                id: `promo-${plan.name.toLowerCase().replace(/\s+/g, '-')}`,
                                                name: `Promotion: ${plan.name}`,
                                                price: plan.price,
                                                category: 'promotion'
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
                                    {typeof plan.price === 'number' ? 'Secure Your Slot' : 'Contact Growth Lead'}
                                </button>

                                {typeof plan.price === 'number' && (
                                    <p className="text-[10px] text-gray-600 text-center mt-4 uppercase font-mono">
                                        Billing Cycle: 30 Days • +18% GST
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WhatsApp CTA */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-br from-cyan-900/20 via-[#060D1A] to-blue-900/20 border border-cyan-500/20 rounded-3xl p-8 lg:p-12">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-2xl bg-[#040814] border border-cyan-500/30 flex items-center justify-center">
                                    <Target className="w-10 h-10 text-cyan-500" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold mb-2">Want to Go Viral?</h3>
                                    <p className="text-gray-400 text-lg">We help businesses achieve sustained growth, not just one-time peaks.</p>
                                </div>
                            </div>
                            <a
                                href="https://wa.me/919257112126"
                                className="px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3"
                            >
                                <MessageSquare className="w-6 h-6" />
                                Chat with a Growth Hacker
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default OnlinePromotion;