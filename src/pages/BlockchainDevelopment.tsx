import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldCheck,
    Cpu,
    Database,
    Layers,
    Zap,
    Lock,
    Globe,
    Code2,
    Coins,
    Link as LinkIcon,
    CheckCircle2,
    ArrowRight,
    MessageSquare,
    BarChart3,
    Server
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlockchainDevelopment = () => {
    const { addItem } = useCart();
    const [activeTab, setActiveTab] = useState('smart-contracts');

    const services = [
        {
            id: 'smart-contracts',
            title: 'Smart Contract Dev',
            icon: <Code2 className="w-5 h-5" />,
            description: 'Self-executing, automated contracts with zero-margin for error, audited for maximum security.',
            features: ['Solidity & Rust Expertise', 'Security Vulnerability Audits', 'Automated Gas Optimization']
        },
        {
            id: 'defi',
            title: 'DeFi Solutions',
            icon: <Coins className="w-5 h-5" />,
            description: 'Decentralized exchanges (DEX), lending protocols, and yield farming ecosystems.',
            features: ['Liquidity Pool Logic', 'Staking Mechanisms', 'Cross-chain Bridges']
        },
        {
            id: 'nft',
            title: 'NFT Marketplaces',
            icon: <Layers className="w-5 h-5" />,
            description: 'Custom minting engines and storefronts for digital assets, art, and gaming items.',
            features: ['ERC-721/1155 Standards', 'IPFS Metadata Storage', 'Royalty Management']
        },
        {
            id: 'private',
            title: 'Enterprise Chains',
            icon: <Lock className="w-5 h-5" />,
            description: 'Permissioned blockchain networks (Hyperledger/Corda) for supply chain and logistics.',
            features: ['Consensus Customization', 'Privacy-Preserving Transactions', 'Legacy System Integration']
        }
    ];

    const pricingPlans = [
        {
            name: "Security Audit",
            price: 24999,
            description: "Full vulnerability assessment of your existing smart contracts.",
            features: ["Static Analysis", "Manual Code Review", "Gas Optimization Report", "Vulnerability Fixes"],
            buttonText: "Purchase Audit",
            highlight: false
        },
        {
            name: "Standard DApp",
            price: 85000,
            description: "Custom decentralized application with frontend & wallet integration.",
            features: ["Smart Contract Dev", "Web3 Frontend Integration", "Wallet Connectivity", "Deployment on Polygon/BSC", "3 Months Support"],
            buttonText: "Get Started",
            highlight: true
        },
        {
            name: "Custom Ecosystem",
            price: "Custom",
            description: "L1/L2 solutions, custom tokens, or complex multi-chain ecosystems.",
            features: ["Custom Consensus Engine", "Multi-signature Governance", "Dedicated Dev Team", "Whitepaper Assistance", "24/7 Priority Support"],
            buttonText: "Contact Sales",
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
                        <div className="lg:w-1/2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
                            >
                                <ShieldCheck className="w-4 h-4" />
                                Next-Gen Decentralization
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
                            >
                                Immutable <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                    Infrastructure
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-xl max-w-xl mb-8 leading-relaxed"
                            >
                                Haryvion builds high-performance, secure decentralized applications (DApps) and private blockchain networks that redefine transparency and trust.
                            </motion.p>

                            <div className="flex flex-wrap gap-4">
                                <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2">
                                    Launch Your Project <ArrowRight className="w-5 h-5" />
                                </button>
                                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all flex items-center gap-2">
                                    View Whitepapers
                                </button>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="relative z-10 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 shadow-2xl overflow-hidden">
                                {/* Telemetry Dashboard Mockup */}
                                <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                                        <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                                    </div>
                                    <div className="text-[10px] font-mono text-cyan-500/50 uppercase tracking-widest">
                                        Network Status: Optimized
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-[#0A1628] p-4 rounded-xl border border-white/5">
                                        <div className="text-xs text-gray-500 mb-1">Current Block</div>
                                        <div className="text-xl font-mono text-cyan-400">#19,482,901</div>
                                    </div>
                                    <div className="bg-[#0A1628] p-4 rounded-xl border border-white/5">
                                        <div className="text-xs text-gray-500 mb-1">Gas Price</div>
                                        <div className="text-xl font-mono text-emerald-400">12 Gwei</div>
                                    </div>
                                </div>

                                <div className="space-y-3 font-mono text-[11px]">
                                    <div className="flex items-center gap-2 text-cyan-500/80">
                                        <span className="text-white/20">14:02:01</span>
                                        <span>{'>'} Processing Smart Contract: 0x71C...a29</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-emerald-500/80">
                                        <span className="text-white/20">14:02:03</span>
                                        <span>{'>'} Transaction Validated (Consensus: PoS)</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-blue-500/80">
                                        <span className="text-white/20">14:02:05</span>
                                        <span>{'>'} State Root Updated. Nonce: 4291</span>
                                    </div>
                                    <div className="h-20 flex items-end gap-1 px-2">
                                        {[40, 70, 45, 90, 65, 80, 55, 95, 30, 60, 85, 50, 75].map((h, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ height: 0 }}
                                                animate={{ height: `${h}%` }}
                                                transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
                                                className="flex-1 bg-cyan-500/20 rounded-t-sm"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full" />
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Services Interactive Section */}
            <section className="py-24 bg-[#060D1A]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Our Blockchain Spectrum</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            From cryptographic protocols to user-facing Web3 applications, we provide the full stack of blockchain services.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-6">
                        {services.map((service) => (
                            <motion.div
                                key={service.id}
                                whileHover={{ y: -5 }}
                                onClick={() => setActiveTab(service.id)}
                                className={`cursor-pointer p-6 rounded-2xl border transition-all ${activeTab === service.id
                                        ? 'bg-[#0A1D36] border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.15)]'
                                        : 'bg-[#060D1A] border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${activeTab === service.id ? 'bg-cyan-500 text-[#040814]' : 'bg-white/5 text-cyan-400'
                                    }`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-12 p-8 bg-[#060D1A] border border-[#1E2E48] rounded-3xl"
                        >
                            <div className="grid md:grid-cols-3 gap-8">
                                {services.find(s => s.id === activeTab)?.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center">
                                            <CheckCircle2 className="w-4 h-4 text-cyan-500" />
                                        </div>
                                        <span className="text-gray-300 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-20 border-y border-white/5 bg-[#040814]">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Ethereum', 'Solana', 'Polygon', 'Hyperledger', 'Binance Smart Chain', 'Rust', 'Solidity', 'Web3.js'].map((tech) => (
                            <span key={tech} className="text-xl font-mono tracking-tighter text-white hover:text-cyan-400 transition-colors cursor-default">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Transparent Investment</h2>
                        <p className="text-gray-400">Fixed-price modules for predictable blockchain launches.</p>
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
                                        Most Popular
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                <div className="mb-6">
                                    {typeof plan.price === 'number' ? (
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-bold">₹{plan.price.toLocaleString()}</span>
                                            <span className="text-gray-500 text-sm">/ project</span>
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
                                                id: `blockchain-${plan.name.toLowerCase().replace(/\s+/g, '-')}`,
                                                name: `Blockchain: ${plan.name}`,
                                                price: plan.price,
                                                category: 'Blockchain Development',
                                                description: plan.description,
                                                image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop'
                                            } as any);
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
                                        +18% GST applicable at checkout
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badge & WhatsApp */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                <MessageSquare className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2">Architecting a Decentralized App?</h3>
                                <p className="text-gray-400">Connect directly with our Blockchain Lead for a technical consultation.</p>
                            </div>
                        </div>
                        <a
                            href="https://wa.me/919257112126"
                            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-all flex items-center gap-2 whitespace-nowrap"
                        >
                            Consult via WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BlockchainDevelopment;