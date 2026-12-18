import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Camera,
    Maximize2,
    Cpu,
    Users,
    Award,
    Coffee,
    X,
    MapPin,
    Calendar,
    ArrowRight,
    Sparkles,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface GalleryItem {
    id: number;
    category: 'office' | 'team' | 'events' | 'vibe';
    title: string;
    description: string;
    location: string;
    date: string;
    image: string;
}

const categories = [
    { id: 'all', label: 'All Moments', icon: Camera },
    { id: 'office', label: 'Innovation Lab', icon: Cpu },
    { id: 'team', label: 'Team Culture', icon: Users },
    { id: 'events', label: 'Tech Summits', icon: Award },
    { id: 'vibe', label: 'Office Life', icon: Coffee },
];

const galleryImages: GalleryItem[] = [
    {
        id: 1,
        category: 'office',
        title: 'AI Development & Compute Floor',
        description: 'High-throughput collaborative engineering floor at our New Delhi headquarters.',
        location: 'Sadar Bazar, New Delhi',
        date: '2024',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80',
    },
    {
        id: 2,
        category: 'team',
        title: 'Annual AI Hackathon 2024',
        description: '48 hours of rapid prototyping, custom RAG pipelines, and agentic workflows.',
        location: 'Innovation Hub, Delhi',
        date: 'Oct 2024',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80',
    },
    {
        id: 3,
        category: 'events',
        title: 'Global Tech Leadership Expo',
        description: 'Showcasing Haryvion’s autonomous fintech and enterprise AI ecosystems.',
        location: 'Tech Summit Convention Center',
        date: 'Sep 2024',
        image: 'https://images.unsplash.com/photo-1505373630103-f21ee09d073b?auto=format&fit=crop&q=80',
    },
    {
        id: 4,
        category: 'office',
        title: 'Deep Focus & Architectural Pods',
        description: 'Dedicated acoustic-isolated quiet zones for distributed systems architecture.',
        location: 'R&D Wing, New Delhi',
        date: '2024',
        image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80',
    },
    {
        id: 5,
        category: 'vibe',
        title: 'Engineers Recharge Lounge',
        description: 'Where our best product breakthroughs are brainstormed over artisanal coffee.',
        location: 'Haryvion Oasis',
        date: '2024',
        image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80',
    },
    {
        id: 6,
        category: 'team',
        title: 'Enterprise Deployment Celebration',
        description: 'Celebrating 150+ successful production rollouts with our engineering leads.',
        location: 'Delhi NCR',
        date: 'Aug 2024',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80',
    },
    {
        id: 7,
        category: 'events',
        title: 'AI & Cloud Infrastructure Keynote',
        description: 'Panel discussion on scaling high-concurrency microservices and zero-trust security.',
        location: 'DevCon India',
        date: 'Jul 2024',
        image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80',
    },
    {
        id: 8,
        category: 'office',
        title: 'Client Collaboration Theater',
        description: 'Live telemetry monitoring room for enterprise production deployments.',
        location: 'Command Center, Delhi',
        date: '2024',
        image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80',
    },
    {
        id: 9,
        category: 'vibe',
        title: 'Weekly Tech Demo Hour',
        description: 'Engineers demoing new open-source contributions and agent evaluation metrics.',
        location: 'Open Amphitheater',
        date: 'Bi-Weekly',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80',
    },
];

const Gallery: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('all');
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const filteredImages = activeTab === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === activeTab);

    // Close modal on Escape key press
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedIndex(null);
            if (selectedIndex !== null) {
                if (e.key === 'ArrowRight') handleNext();
                if (e.key === 'ArrowLeft') handlePrev();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, filteredImages]);

    const handleNext = () => {
        if (selectedIndex === null) return;
        setSelectedIndex((selectedIndex + 1) % filteredImages.length);
    };

    const handlePrev = () => {
        if (selectedIndex === null) return;
        setSelectedIndex((selectedIndex - 1 + filteredImages.length) % filteredImages.length);
    };

    const currentImage = selectedIndex !== null ? filteredImages[selectedIndex] : null;

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
            {/* 1. Navbar */}
            <Navbar />

            <main className="flex-grow pt-28 pb-20">
                {/* Background Ambient Glow */}
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                    <div className="absolute top-24 left-1/3 w-[550px] h-[550px] bg-cyan-500/5 blur-[150px] rounded-full" />
                    <div className="absolute top-2/3 right-10 w-[500px] h-[500px] bg-blue-600/5 blur-[160px] rounded-full" />
                </div>

                {/* 2. Hero Section */}
                <section className="relative z-10 container mx-auto px-6 mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
                    >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Visual Journey & Culture</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight"
                    >
                        Life at <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">Haryvion</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
                    >
                        Explore the innovation hubs, hackathons, and high-energy culture where our engineers build next-generation enterprise AI and digital ecosystems.
                    </motion.p>
                </section>

                {/* 3. Filter Category Tabs */}
                <div className="relative z-10 container mx-auto px-6 mb-12">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => {
                            const Icon = cat.icon;
                            const isActive = activeTab === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => {
                                        setActiveTab(cat.id);
                                        setSelectedIndex(null);
                                    }}
                                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${isActive
                                            ? 'bg-cyan-500 border-cyan-400 text-[#040814] font-bold shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                                            : 'bg-[#060D1A] border-[#1E2E48] text-slate-400 hover:border-cyan-500/50 hover:text-white'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#040814]' : 'text-cyan-400'}`} />
                                    <span>{cat.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 4. Masonry Image Grid */}
                <section className="relative z-10 container mx-auto px-6">
                    <motion.div
                        layout
                        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredImages.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.35 }}
                                    className="relative group cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-[#1E2E48] bg-[#0A1628] hover:border-cyan-500/60 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.2)] transition-all duration-300"
                                    onClick={() => setSelectedIndex(index)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-108"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-[#040814]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <div className="flex items-center space-x-2 mb-1.5">
                                                    <span className="text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-wider">
                                                        {item.category}
                                                    </span>
                                                    <span className="text-slate-400 text-xs">•</span>
                                                    <span className="text-slate-400 text-xs font-mono">{item.date}</span>
                                                </div>
                                                <h3 className="text-white font-bold text-lg leading-snug">{item.title}</h3>
                                                <p className="text-slate-300 text-xs mt-1 line-clamp-2">{item.description}</p>
                                            </div>

                                            <div className="bg-cyan-500 p-2.5 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0 ml-3">
                                                <Maximize2 className="w-4 h-4 text-[#040814]" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* 5. Lightbox Modal */}
                <AnimatePresence>
                    {currentImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedIndex(null)}
                            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#040814]/95 backdrop-blur-2xl"
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative max-w-5xl w-full bg-[#060D1A] rounded-3xl overflow-hidden border border-[#1E2E48] shadow-2xl"
                            >
                                {/* Image Container with Nav Chevrons */}
                                <div className="relative w-full h-[50vh] sm:h-[65vh] bg-[#0A1628] overflow-hidden flex items-center justify-center">
                                    <img
                                        src={currentImage.image}
                                        alt={currentImage.title}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Previous Button */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handlePrev();
                                        }}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#040814]/80 hover:bg-cyan-500 hover:text-[#040814] text-white border border-[#1E2E48] transition-all"
                                        title="Previous image"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>

                                    {/* Next Button */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleNext();
                                        }}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#040814]/80 hover:bg-cyan-500 hover:text-[#040814] text-white border border-[#1E2E48] transition-all"
                                        title="Next image"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>

                                    {/* Close Button */}
                                    <button
                                        onClick={() => setSelectedIndex(null)}
                                        className="absolute top-4 right-4 p-2.5 bg-[#040814]/80 hover:bg-white/20 rounded-full text-white border border-[#1E2E48] transition-all z-10"
                                        title="Close preview"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Lightbox Footer Details */}
                                <div className="p-6 sm:p-8 bg-[#060D1A]">
                                    <div className="flex flex-wrap items-center gap-4 mb-3">
                                        <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold rounded-md uppercase tracking-wider">
                                            {currentImage.category}
                                        </span>
                                        <span className="text-slate-400 text-xs font-mono flex items-center">
                                            <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                                            {currentImage.location}
                                        </span>
                                        <span className="text-slate-400 text-xs">•</span>
                                        <span className="text-slate-400 text-xs font-mono flex items-center">
                                            <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                                            {currentImage.date}
                                        </span>
                                    </div>

                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">{currentImage.title}</h2>
                                    <p className="text-slate-300 text-base leading-relaxed">{currentImage.description}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 6. Culture Call to Action */}
                <section className="relative z-10 container mx-auto px-6 mt-32">
                    <div className="bg-gradient-to-br from-[#0A1628] via-[#060D1A] to-[#040814] border border-[#1E2E48] rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[130px] pointer-events-none" />

                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-6">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>We Are Hiring Engineers</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                            Want to be in the next frame?
                        </h2>

                        <p className="text-slate-400 mb-8 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
                            We are constantly seeking brilliant AI engineers, cloud architects, and full-stack innovators to build mission-critical digital systems at our New Delhi headquarters.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                to="/careers"
                                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center space-x-2"
                            >
                                <span>View Open Positions</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/contact"
                                className="px-8 py-4 bg-[#060D1A] hover:bg-[#0A1628] text-white border border-[#1E2E48] hover:border-cyan-500/50 font-semibold rounded-xl transition-all"
                            >
                                Schedule Office Visit
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* 7. Footer */}
            <Footer />
        </div>
    );
};

export default Gallery;