import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Newspaper,
    Download,
    Share2,
    Calendar,
    Search,
    ArrowRight,
    ExternalLink,
    FileText,
    Image as ImageIcon,
    Check,
    X,
    Clock,
    Sparkles,
    Building2,
    Tag,
    ShieldCheck
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface PressItem {
    id: number;
    date: string;
    category: 'Corporate' | 'Innovation' | 'Partnership' | 'Awards' | 'Product';
    title: string;
    excerpt: string;
    content: string;
    image: string;
    readTime: string;
    author: string;
    featured?: boolean;
}

const releases: PressItem[] = [
    {
        id: 1,
        date: 'Oct 24, 2024',
        category: 'Corporate',
        title: 'Alprocoin Unveils Next-Gen AI Ecosystem for Global Fintech',
        excerpt: 'Haryvion announces the launch of its integrated AI-driven financial ecosystem, aiming to bridge the gap between traditional banking and decentralized digital assets with real-time risk intelligence.',
        content: `NEW DELHI, INDIA — Alprocoin India Pvt Ltd, a premier enterprise software and AI engineering powerhouse, today announced the global deployment of its proprietary AI Ecosystem for Fintech institutions.

Designed from the ground up at the company's New Delhi Innovation Hub, the ecosystem integrates autonomous agentic workflows, deterministic regulatory compliance pipelines, and sub-millisecond fraud detection engines.

"Financial organizations can no longer afford fragmented digital infrastructure," said the Chief Technology Officer at Haryvion. "Our new ecosystem combines multi-agent orchestration with enterprise-grade data security, unlocking unprecedented operational velocity for our banking and Web3 partners."

Key Highlights of the Release:
• Autonomous Agentic Copilots for Tier-1 Customer Support & Dispute Resolution.
• Real-time automated transaction verification engine with 99.98% anomaly capture rate.
• Zero-knowledge compliance auditing pipeline complying with RBI and global standards.`,
        image: 'https://images.unsplash.com/photo-1551288049-bbbda546697a?auto=format&fit=crop&q=80',
        readTime: '4 min read',
        author: 'Haryvion Corporate Communications',
        featured: true
    },
    {
        id: 2,
        date: 'Sep 12, 2024',
        category: 'Innovation',
        title: 'New Delhi Innovation Lab Expansion Announced',
        excerpt: 'Scaling our operations to double our engineering capacity in the North Delhi hub to meet rising international demand for generative AI solutions and LLM fine-tuning pipelines.',
        content: `NEW DELHI — In response to a 240% year-over-year surge in enterprise AI adoption, Alprocoin has initiated a major infrastructure expansion at its primary R&D headquarters in Sadar Bazar, New Delhi.

The new 10,000 sq. ft. dedicated compute facility is engineered to house high-throughput local AI model evaluation racks, secure client telemetry sandboxes, and dedicated cross-functional scrum pods.

The expansion will create over 60 high-impact engineering roles across full-stack engineering, distributed systems, machine learning operations (MLOps), and UI/UX architecture.`,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
        readTime: '3 min read',
        author: 'Editorial Desk'
    },
    {
        id: 3,
        date: 'Aug 05, 2024',
        category: 'Partnership',
        title: 'Haryvion Partners with Leading Agri-Tech Firms',
        excerpt: 'Implementing blockchain-based supply chain transparency and AI predictive crop telemetry for agricultural exporters across India and Southeast Asia.',
        content: `NEW DELHI & BANGKOK — Alprocoin has finalized strategic development alliances with four leading agricultural export consortiums to digitize end-to-end farm-to-freight logistics.

By deploying decentralized ledger technology coupled with IoT edge telemetry, farmers and global distributors can verify organic provenance, temperature control logs, and automated smart-contract payouts in real time.`,
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80',
        readTime: '3 min read',
        author: 'Industry Alliances Team'
    },
    {
        id: 4,
        date: 'July 18, 2024',
        category: 'Awards',
        title: 'Recognized as Top 10 Emerging Tech Companies in Delhi NCR',
        excerpt: 'Alprocoin receives excellence award for its innovative approach to custom software development, high-throughput cloud architecture, and AI integration.',
        content: `NEW DELHI — The North India Technology Leadership Forum has honored Alprocoin with the "Emerging Enterprise Tech Leader 2024" award.

The recognition highlights Haryvion's consistent record of delivering mission-critical web applications, high-concurrency fintech backends, and rapid on-demand SaaS platforms with 99.99% uptime metrics.`,
        image: 'https://images.unsplash.com/photo-1579548122020-b35230dc0d01?auto=format&fit=crop&q=80',
        readTime: '2 min read',
        author: 'Public Relations'
    },
    {
        id: 5,
        date: 'June 02, 2024',
        category: 'Product',
        title: 'Launch of Enterprise Generative AI Copilot Suite for Logistics',
        excerpt: 'Customizable RAG-powered assistants deployed across multinational transport networks, reducing dispatch overhead by 42%.',
        content: `NEW DELHI — Alprocoin today introduced its turnkey Logistics Copilot Suite, an intelligent Retrieval-Augmented Generation (RAG) platform that automates complex route optimization, bill-of-lading parsing, and driver communication.`,
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80',
        readTime: '3 min read',
        author: 'AI Product Division'
    },
    {
        id: 6,
        date: 'Apr 14, 2024',
        category: 'Corporate',
        title: 'Haryvion Crosses 150+ Enterprise Digital Deployments Milestone',
        excerpt: 'Celebrating exponential growth across North America, Europe, and the Middle East with a zero-escalation delivery track record.',
        content: `NEW DELHI — Alprocoin announced the successful delivery of its 150th enterprise client engagement. The landmark highlights Haryvion's maturation into a global technology vendor capable of engineering resilient, scalable software systems.`,
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80',
        readTime: '2 min read',
        author: 'Corporate Communications'
    }
];

const categories = ['All', 'Corporate', 'Innovation', 'Partnership', 'Awards', 'Product'] as const;

const PressRelease: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedArticle, setSelectedArticle] = useState<PressItem | null>(null);
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

    const featuredNews = releases.find(r => r.featured);

    const filteredNews = releases.filter(item => {
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleShare = (id: number, title: string, e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(window.location.href);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2500);
    };

    const handleDownload = (filename: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setDownloadSuccess(filename);
        setTimeout(() => setDownloadSuccess(null), 3000);
    };

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
            {/* 1. Header / Navbar */}
            <Navbar />

            <main className="flex-grow pt-28 pb-20">
                {/* Background glow orbs */}
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                    <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] rounded-full" />
                    <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-blue-600/5 blur-[160px] rounded-full" />
                </div>

                {/* 2. Hero Section */}
                <section className="relative z-10 container mx-auto px-6 mb-16">
                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
                        >
                            <Newspaper className="w-3.5 h-3.5" />
                            <span>Haryvion Newsroom & Media Wire</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight"
                        >
                            Latest Updates from the <br className="hidden sm:inline" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                                Core of Innovation
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed"
                        >
                            Official announcements, company milestones, research breakthroughs, and media coverage from Alprocoin India Pvt Ltd.
                        </motion.p>
                    </div>
                </section>

                {/* 3. Featured Release Card */}
                {featuredNews && (
                    <section className="relative z-10 container mx-auto px-6 mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            onClick={() => setSelectedArticle(featuredNews)}
                            className="group relative grid lg:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden border border-[#1E2E48] bg-[#060D1A] hover:border-cyan-500/50 transition-all duration-500 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)] cursor-pointer"
                        >
                            {/* Image side */}
                            <div className="relative h-72 sm:h-96 lg:h-full overflow-hidden bg-[#0A1628]">
                                <img
                                    src={featuredNews.image}
                                    alt={featuredNews.title}
                                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-transparent lg:hidden" />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#060D1A] hidden lg:block" />
                            </div>

                            {/* Text Content side */}
                            <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                                <div className="flex items-center space-x-3 mb-6">
                                    <span className="px-3 py-1 bg-cyan-500 text-[#040814] text-xs font-bold rounded-md uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                                        FEATURED
                                    </span>
                                    <span className="text-slate-400 text-xs font-mono flex items-center">
                                        <Calendar className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                                        {featuredNews.date}
                                    </span>
                                    <span className="text-slate-400 text-xs">•</span>
                                    <span className="text-slate-400 text-xs font-mono flex items-center">
                                        <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                                        {featuredNews.readTime}
                                    </span>
                                </div>

                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">
                                    {featuredNews.title}
                                </h2>

                                <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed line-clamp-3">
                                    {featuredNews.excerpt}
                                </p>

                                <div className="flex items-center justify-between pt-4 border-t border-[#1E2E48]/80 mt-auto">
                                    <button className="flex items-center text-cyan-400 font-bold hover:text-cyan-300 transition-colors group/btn">
                                        <span>Read Full Release</span>
                                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                                    </button>

                                    <button
                                        onClick={(e) => handleShare(featuredNews.id, featuredNews.title, e)}
                                        className="p-2.5 rounded-lg bg-[#0A1628] border border-[#1E2E48] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                                        title="Share this release"
                                    >
                                        {copiedId === featuredNews.id ? (
                                            <Check className="w-4 h-4 text-emerald-400" />
                                        ) : (
                                            <Share2 className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* 4. Filter & Search Controls */}
                <section className="relative z-10 container mx-auto px-6 mb-12">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#1E2E48]">
                        {/* Title & Categories */}
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Press Archive</h3>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${selectedCategory === cat
                                                ? 'bg-cyan-500 text-[#040814] font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                                                : 'bg-[#060D1A] text-slate-400 border border-[#1E2E48] hover:border-cyan-500/40 hover:text-slate-100'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Search Input */}
                        <div className="relative w-full lg:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search announcements..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-[#060D1A] border border-[#1E2E48] rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {/* 5. Press Archive Grid */}
                <section className="relative z-10 container mx-auto px-6 mb-32">
                    {filteredNews.length === 0 ? (
                        <div className="text-center py-20 bg-[#060D1A]/50 border border-[#1E2E48] rounded-2xl">
                            <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-white mb-2">No announcements found</h4>
                            <p className="text-slate-400 text-sm max-w-md mx-auto">
                                No articles matching "{searchQuery}" under "{selectedCategory}". Try adjusting your query or category filters.
                            </p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredNews.map((news) => (
                                    <motion.article
                                        key={news.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                        onClick={() => setSelectedArticle(news)}
                                        className="flex flex-col bg-[#060D1A] border border-[#1E2E48] rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 group cursor-pointer"
                                    >
                                        {/* Thumbnail Image */}
                                        <div className="h-52 overflow-hidden relative bg-[#0A1628]">
                                            <img
                                                src={news.image}
                                                alt={news.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <span className="px-2.5 py-1 bg-[#040814]/80 backdrop-blur-md border border-[#1E2E48] text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-wider rounded-md">
                                                    {news.category}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-6 sm:p-7 flex flex-col flex-grow">
                                            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-3">
                                                <span className="text-cyan-400 font-bold uppercase tracking-wider">{news.category}</span>
                                                <span>{news.date}</span>
                                            </div>

                                            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                                                {news.title}
                                            </h4>

                                            <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                                                {news.excerpt}
                                            </p>

                                            {/* Card Bottom Actions */}
                                            <div className="mt-auto pt-5 border-t border-[#1E2E48] flex justify-between items-center">
                                                <button className="text-white text-sm font-semibold hover:text-cyan-400 transition-colors flex items-center group/link">
                                                    <span>Read More</span>
                                                    <ExternalLink className="ml-2 w-3.5 h-3.5 text-cyan-400 transition-transform group-hover/link:translate-x-0.5" />
                                                </button>

                                                <div className="flex items-center space-x-2">
                                                    <button
                                                        onClick={(e) => handleShare(news.id, news.title, e)}
                                                        className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-[#0A1628] rounded-lg transition-colors"
                                                        title="Share link"
                                                    >
                                                        {copiedId === news.id ? (
                                                            <Check className="w-4 h-4 text-emerald-400" />
                                                        ) : (
                                                            <Share2 className="w-4 h-4" />
                                                        )}
                                                    </button>

                                                    <button
                                                        onClick={(e) => handleDownload(`${news.title.replace(/\s+/g, '-').toLowerCase()}.pdf`, e)}
                                                        className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-[#0A1628] rounded-lg transition-colors"
                                                        title="Download PDF statement"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </section>

                {/* 6. Media Kit & Corporate Inquiries Section */}
                <section className="relative z-10 container mx-auto px-6">
                    <div className="bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-8 md:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[130px] pointer-events-none" />

                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            {/* Left Column: Media Kit Downloads */}
                            <div className="lg:col-span-7">
                                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Journalist Resources</span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
                                    Media Kit & Brand Assets
                                </h2>

                                <p className="text-slate-400 text-base md:text-lg mb-8 leading-relaxed">
                                    Download official Haryvion logos, brand guidelines, corporate profile documents, and executive press headshots for print or digital publication.
                                </p>

                                <div className="space-y-4">
                                    {/* Asset 1 */}
                                    <div
                                        onClick={(e) => handleDownload('Haryvion_Brand_Assets_2024.zip', e)}
                                        className="flex items-center p-4 bg-[#040814]/70 rounded-xl border border-[#1E2E48] group cursor-pointer hover:border-cyan-500/50 hover:bg-[#060D1A] transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mr-4 shrink-0">
                                            <ImageIcon className="text-cyan-400 w-6 h-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <h5 className="text-white font-bold group-hover:text-cyan-400 transition-colors">
                                                Haryvion Brand Kit (2024)
                                            </h5>
                                            <p className="text-slate-400 text-xs">Vector SVGs, Dark/Light PNGs, Color Hex Palette & Typography Specs</p>
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-[#0A1628] border border-[#1E2E48] text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 transition-all shrink-0 ml-4">
                                            <Download className="w-4 h-4" />
                                        </div>
                                    </div>

                                    {/* Asset 2 */}
                                    <div
                                        onClick={(e) => handleDownload('Haryvion_Company_Profile_2024.pdf', e)}
                                        className="flex items-center p-4 bg-[#040814]/70 rounded-xl border border-[#1E2E48] group cursor-pointer hover:border-blue-500/50 hover:bg-[#060D1A] transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mr-4 shrink-0">
                                            <FileText className="text-blue-400 w-6 h-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <h5 className="text-white font-bold group-hover:text-blue-400 transition-colors">
                                                Haryvion Corporate Profile & Capabilities
                                            </h5>
                                            <p className="text-slate-400 text-xs">PDF Document (12.4 MB) — Overview of engineering domains, leadership & metrics</p>
                                        </div>
                                        <div className="p-2.5 rounded-lg bg-[#0A1628] border border-[#1E2E48] text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-all shrink-0 ml-4">
                                            <Download className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>

                                {downloadSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs flex items-center space-x-2"
                                    >
                                        <Check className="w-4 h-4" />
                                        <span>Initiating download for <strong>{downloadSuccess}</strong></span>
                                    </motion.div>
                                )}
                            </div>

                            {/* Right Column: Press Officer Contact Card */}
                            <div className="lg:col-span-5">
                                <div className="bg-[#060D1A] border border-[#1E2E48] p-8 rounded-3xl relative overflow-hidden">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                                            <Building2 className="text-cyan-400 w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-white">Press & Media Desk</h4>
                                            <p className="text-xs text-slate-400">Corporate Communications Division</p>
                                        </div>
                                    </div>

                                    <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                        For interview requests with our AI research engineers, keynote speaking engagements, or official commentary:
                                    </p>

                                    <div className="space-y-4 pt-4 border-t border-[#1E2E48]">
                                        <div>
                                            <p className="text-slate-400 text-[10px] uppercase font-mono font-bold tracking-widest mb-1">
                                                Official Press Email
                                            </p>
                                            <a href="mailto:Alprocoin@gmail.com" className="text-cyan-400 font-medium hover:underline text-sm">
                                                Alprocoin@gmail.com
                                            </a>
                                        </div>

                                        <div>
                                            <p className="text-slate-400 text-[10px] uppercase font-mono font-bold tracking-widest mb-1">
                                                Alternative Inquiries
                                            </p>
                                            <p className="text-slate-300 text-xs">Alprocoin@gmail.com</p>
                                        </div>

                                        <div>
                                            <p className="text-slate-400 text-[10px] uppercase font-mono font-bold tracking-widest mb-1">
                                                Registered Headquarters
                                            </p>
                                            <p className="text-slate-300 text-xs leading-relaxed">
                                                Second Floor, 1295, PAN Mandi, Sadar Nala Road, Sadar Bazar, New Delhi, Delhi — 110006
                                            </p>
                                        </div>

                                        <div className="pt-2 flex items-center space-x-2 text-[11px] text-slate-400 font-mono">
                                            <ShieldCheck className="w-4 h-4 text-cyan-500/70" />
                                            <span>CIN: U62020DC2026PTC474177</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* 7. Full Article Modal Reader */}
            <AnimatePresence>
                {selectedArticle && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedArticle(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#040814]/90 backdrop-blur-xl overflow-y-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-3xl w-full bg-[#060D1A] rounded-3xl overflow-hidden border border-[#1E2E48] shadow-2xl my-8"
                        >
                            {/* Modal Cover Image */}
                            <div className="relative h-64 sm:h-80 overflow-hidden bg-[#0A1628]">
                                <img
                                    src={selectedArticle.image}
                                    alt={selectedArticle.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-transparent" />

                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedArticle(null)}
                                    className="absolute top-5 right-5 p-2.5 bg-[#040814]/70 hover:bg-[#040814] rounded-full text-white border border-[#1E2E48] transition-all z-10"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Modal Body */}
                            <div className="p-8 sm:p-10 -mt-12 relative z-10">
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono rounded-md uppercase">
                                        {selectedArticle.category}
                                    </span>
                                    <span className="text-slate-400 text-xs font-mono flex items-center">
                                        <Calendar className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                                        {selectedArticle.date}
                                    </span>
                                    <span className="text-slate-400 text-xs">•</span>
                                    <span className="text-slate-400 text-xs font-mono flex items-center">
                                        <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                                        {selectedArticle.readTime}
                                    </span>
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-tight">
                                    {selectedArticle.title}
                                </h2>

                                <div className="prose prose-invert max-w-none text-slate-300 text-base leading-relaxed space-y-4 whitespace-pre-line mb-8">
                                    {selectedArticle.content}
                                </div>

                                <div className="pt-6 border-t border-[#1E2E48] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
                                    <div>
                                        <span className="text-slate-400">Issued by: </span>
                                        <strong className="text-slate-100">{selectedArticle.author}</strong>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={(e) => handleShare(selectedArticle.id, selectedArticle.title, e)}
                                            className="px-4 py-2 bg-[#0A1628] border border-[#1E2E48] hover:border-cyan-500/50 rounded-xl text-slate-100 hover:text-cyan-400 transition-colors flex items-center space-x-2 font-medium"
                                        >
                                            <Share2 className="w-4 h-4" />
                                            <span>{copiedId === selectedArticle.id ? 'Copied URL' : 'Share Article'}</span>
                                        </button>
                                        <button
                                            onClick={() => setSelectedArticle(null)}
                                            className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 8. Footer */}
            <Footer />
        </div>
    );
};

export default PressRelease;