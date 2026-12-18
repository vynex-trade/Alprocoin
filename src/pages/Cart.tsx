import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import {
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Lock,
  Receipt,
  HelpCircle,
  MessageSquare,
  ArrowLeft,
  Sparkles,
  Server
} from 'lucide-react';

const formatINR = (v: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(v);

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();

  // Calculate Subtotal & 18% Statutory GST
  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const gstAmount = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gstAmount;

  return (
    <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
      <Navbar />

      <main className="relative pt-36 pb-24 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #FE7E02 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#1E2E48]/60">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Order Review &amp; Provisioning
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Shopping{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Cart
                </span>
              </h1>
            </div>

            {items.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={clearCart}
                  className="text-xs font-mono text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#060D1A] border border-[#1E2E48] hover:border-red-500/40"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Cart
                </button>
                <Link
                  to="/store"
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#060D1A] border border-cyan-500/30 hover:border-cyan-400"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Add More Services
                </Link>
              </div>
            )}
          </div>

          {items.length === 0 ? (
            /* ═══════════════ EMPTY CART STATE ═══════════════ */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-12 sm:p-16 text-center max-w-2xl mx-auto shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[80px] pointer-events-none" />

              <div className="w-20 h-20 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto mb-6 shadow-inner">
                <ShoppingBag className="w-10 h-10" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Your Provisioning Cart is Empty
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8 font-light">
                You haven't selected any cloud hosting, AMC retainers, or software development packages yet.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/store"
                  className="px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040814] font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
                >
                  Browse Store Catalog <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="px-8 py-3.5 rounded-xl bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] hover:border-cyan-500/40 text-white font-semibold text-sm transition-all flex items-center justify-center"
                >
                  Explore Core Services
                </Link>
              </div>
            </motion.div>
          ) : (
              /* ═══════════════ ACTIVE CART GRID ═══════════════ */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Items List (Left Column) */}
                <div className="lg:col-span-8 space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/30 rounded-2xl p-5 sm:p-6 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5 group"
                      >
                        {/* Item Info with Thumbnail */}
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-16 h-16 rounded-xl bg-[#0A1628] border border-white/5 overflow-hidden shrink-0 relative flex items-center justify-center">
                            <Server className="w-6 h-6 text-cyan-400" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                              Active Service
                            </span>
                            <h2 className="text-base sm:text-lg font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors truncate">
                              {item.name}
                            </h2>
                            <p className="text-xs font-mono text-slate-400 mt-0.5">
                              Unit Price: {formatINR(item.price)}
                            </p>
                          </div>
                        </div>

                        {/* Quantity & Pricing Controls */}
                        <div className="flex items-center justify-between sm:justify-end gap-6 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
                          {/* Quantity Pill */}
                          <div className="flex items-center bg-[#0A1628] border border-[#1E2E48] rounded-xl p-1 shadow-inner">
                            <button
                              onClick={() => {
                                if (item.quantity <= 1) {
                                  removeItem(item.id);
                                } else {
                                  updateQuantity(item.id, item.quantity - 1);
                                }
                              }}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#060D1A] text-slate-400 hover:text-white transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-mono font-bold text-cyan-400">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#060D1A] text-slate-400 hover:text-white transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Total per Item */}
                          <div className="text-right min-w-[110px]">
                            <div className="text-lg font-bold font-mono text-white">
                              {formatINR(item.price * item.quantity)}
                            </div>
                          <div className="text-[10px] text-slate-400 font-mono">Excl. GST</div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  </AnimatePresence>

                  {/* Statutory Guarantee Pill */}
                  <div className="p-4 rounded-2xl bg-[#060D1A]/50 border border-[#1E2E48] flex items-center gap-3.5 text-xs text-slate-400">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>
                      All orders backed by Haryvion's Service Level Agreement (SLA) &amp; 30-day resolution guarantee.
                    </span>
                  </div>
                </div>

                {/* Order Summary Sidebar (Right Column) */}
                <aside className="lg:col-span-4 bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-6 sm:p-7 sticky top-32 shadow-2xl">
                  <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                    <h2 className="text-lg font-bold text-white">Order Summary</h2>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                      {items.reduce((sum, i) => sum + i.quantity, 0)} Items
                    </span>
                  </div>

                  <div className="space-y-3.5 text-sm font-light">
                    <div className="flex justify-between text-slate-300">
                      <span>Subtotal</span>
                      <span className="font-mono font-medium text-white">{formatINR(subtotal)}</span>
                    </div>

                    <div className="flex justify-between text-slate-400">
                      <span className="flex items-center gap-1.5">
                        Statutory GST (18%)
                        <Receipt className="w-3.5 h-3.5 text-slate-400" />
                      </span>
                      <span className="font-mono text-slate-300">{formatINR(gstAmount)}</span>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-between items-baseline">
                      <div>
                        <div className="text-base font-bold text-white">Grand Total</div>
                        <div className="text-[10px] text-slate-400">Including all applicable taxes</div>
                      </div>
                      <div className="text-2xl font-extrabold font-mono text-cyan-400">
                        {formatINR(grandTotal)}
                      </div>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <Link
                    to="/checkout"
                    className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-[#040814] font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
                  >
                    Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/store"
                    className="block text-center mt-3 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors py-2"
                  >
                    Continue Shopping
                  </Link>

                  {/* Corporate Credentials Box */}
                  <div className="mt-6 pt-6 border-t border-white/5 space-y-2 text-[11px] font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>256-Bit SSL Encrypted Checkout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Receipt className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>GSTIN: 07AAICH8911J1ZA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Sales Hotline: +91 92571 12126</span>
                    </div>
                  </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}