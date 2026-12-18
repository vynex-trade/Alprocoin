
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  Search,
  Globe
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#050B18] text-white overflow-hidden selection:bg-cyan-500/30">

      <Navbar />

      <main className="relative flex-grow flex items-center justify-center px-5 py-24">

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">

          <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

          <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[150px]" />

          <div className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />

        </div>

        <div className="relative z-10 max-w-4xl w-full mx-auto text-center">

          {/* Error Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-400/20 bg-red-400/5 text-red-400 text-xs font-semibold tracking-wider mb-8"
          >
            <ShieldAlert size={15} />
            ERROR 404 — PAGE NOT FOUND
          </motion.div>

          {/* 404 Typography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative mb-6"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-40 bg-cyan-400/20 blur-[100px] rounded-full" />
            </div>

            <h1 className="relative text-[125px] sm:text-[180px] md:text-[240px] font-black leading-none tracking-[-0.08em] text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-300 to-blue-700/40 select-none">
              404
            </h1>

            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            />
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Oops! You've Lost Your
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
                Alprocoin
              </span>
            </h2>

            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10">
              The page you're looking for doesn't exist, may have been moved,
              or is temporarily unavailable. Let's get you back on track.
            </p>

          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >

            <Link
              to="/"
              className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-[#04101D] font-bold flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/20 hover:shadow-cyan-400/30 hover:-translate-y-1 transition-all duration-300"
            >
              <Home size={19} />
              Back to Homepage
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/contact"
              className="group w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 bg-white/[0.04] text-white font-semibold flex items-center justify-center gap-3 hover:bg-white/[0.08] hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
            >
              <MessageSquare size={19} className="text-cyan-400" />
              Contact Support
            </Link>

          </motion.div>

          {/* Additional Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12"
          >
            <p className="text-xs text-slate-400 uppercase tracking-[0.2em] mb-5">
              You may want to explore
            </p>

            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm text-slate-400">

              <Link
                to="/"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Globe size={15} />
                Home
              </Link>

              <Link
                to="/about"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Search size={15} />
                About Us
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <MessageSquare size={15} />
                Contact
              </Link>

            </div>
          </motion.div>

          {/* Bottom Branding */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-16 pt-7 border-t border-white/[0.07]"
          >
            <p className="text-sm text-slate-400">
              <span className="font-bold text-slate-300">
                HARYVION
              </span>
              {' '}Technology
            </p>

            <p className="text-xs text-slate-300 mt-2">
              Building Digital Experiences. Connecting Possibilities.
            </p>
          </motion.div>

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default NotFound;
