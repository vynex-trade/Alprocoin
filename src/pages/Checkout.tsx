import React, { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import {
  CheckCircle2,
  LockKeyhole,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  QrCode,
  Building2,
  Receipt,
  ShoppingBag,
  Sparkles,
  Phone,
  Mail,
  Copy,
  Check,
  Clock,
  MessageCircle,
  FileText
} from "lucide-react";

const formatINR = (v: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(v);

const indianStates = [
  "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh",
  "Haryana", "Telangana", "Gujarat", "West Bengal", "Rajasthan",
  "Punjab", "Madhya Pradesh", "Kerala", "Andhra Pradesh", "Bihar",
  "Odisha", "Assam", "Goa", "Uttarakhand", "Himachal Pradesh", "Other"
];

export default function Checkout() {
  const { items, clearCart } = useCart();

  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedUPI, setCopiedUPI] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "invoice">("upi");

  // Form Fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    gstin: "",
    address: "",
    city: "",
    state: "Delhi",
    pincode: "",
  });

  // Calculate Subtotal & 18% Statutory GST
  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const gstAmount = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gstAmount;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const generatedId = `HVN-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsProcessing(false);
      setSubmitted(true);
      clearCart();
    }, 1500);
  };

  const copyUPIPayload = () => {
    navigator.clipboard.writeText("haryviontechnologyindia@okaxis");
    setCopiedUPI(true);
    setTimeout(() => setCopiedUPI(false), 2000);
  };

  // ═══════════════ ORDER SUCCESS VIEW ═══════════════
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
        <Navbar />
        <main className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-emerald-600/5 to-transparent blur-[140px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-[#060D1A] border border-cyan-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-[0_0_50px_rgba(6,182,212,0.15)] relative z-10"
          >
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 size={44} />
            </div>

            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Order Received &amp; Queued
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-2">
              Provisioning Initiated
            </h1>
            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed font-light">
              Your order has been registered in the Haryvion system. A confirmation email and tax invoice summary have been sent to{" "}
              <span className="text-cyan-400 font-mono font-medium">{formData.email}</span>.
            </p>

            {/* Telemetry Receipt Box */}
            <div className="mt-8 rounded-2xl bg-[#0A1628] border border-[#1E2E48] p-6 text-left font-mono space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <span className="text-xs text-slate-400 uppercase">Order Reference ID</span>
                <span className="text-base font-bold text-cyan-400">{orderId}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Customer Name:</span>
                <span className="text-white font-sans">{formData.name}</span>
              </div>
              {formData.company && (
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>Organization:</span>
                  <span className="text-white font-sans">{formData.company}</span>
                </div>
              )}
              {formData.gstin && (
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>Customer GSTIN:</span>
                  <span className="text-cyan-400 uppercase">{formData.gstin}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Payment Rail:</span>
                <span className="text-cyan-400 uppercase font-bold">{paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-white/5 text-sm font-bold">
                <span className="text-slate-300">Grand Total (Incl. 18% GST):</span>
                <span className="text-emerald-400">{formatINR(grandTotal)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/919257112126?text=${encodeURIComponent(
                  `Hello Haryvion Operations, I have placed order ${orderId} for ${formatINR(
                    grandTotal
                  )}. Please expedite provisioning.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} /> Instant WhatsApp Verification
              </a>

              <Link
                to="/store"
                className="px-6 py-3.5 rounded-xl bg-[#0A1628] hover:bg-[#0A1D36] border border-[#1E2E48] text-white font-semibold text-xs transition-all flex items-center justify-center gap-2"
              >
                Return to Store <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-8 text-center text-[10px] text-slate-400 font-mono">
              Alprocoin India Pvt Ltd • CIN: U62020DC2026PTC474177 • GSTIN: 07AAICH8911J1ZA
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  // ═══════════════ EMPTY CART VIEW ═══════════════
  if (!items.length) {
    return (
      <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
        <Navbar />
        <main className="pt-36 pb-24 text-center px-4 relative">
          <div className="max-w-md mx-auto bg-[#060D1A] border border-[#1E2E48] rounded-3xl p-10 shadow-2xl">
            <ShoppingBag className="mx-auto text-slate-400 mb-4" size={50} />
            <h1 className="text-2xl font-bold text-white mb-2">No Items to Checkout</h1>
            <p className="text-slate-400 text-sm mb-6 font-light">
              Your cart is currently empty. Please select services or products from our digital marketplace.
            </p>
            <Link
              to="/store"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#040814] rounded-xl font-bold text-xs transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              Browse Products <ArrowRight size={15} />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ═══════════════ CHECKOUT FORM VIEW ═══════════════
  return (
    <div className="min-h-screen bg-[#040814] text-white selection:bg-cyan-500/30 font-sans">
      <Navbar />

      <main className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #FE7E02 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Cart
          </Link>

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3">
              <Sparkles size={12} />
              Secure Checkout • 256-Bit SSL
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Complete Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Order
              </span>
            </h1>
          </div>

          <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* Left Column: Form Fields */}
            <div className="space-y-6">
              {/* Customer & Billing Details */}
              <section className="bg-[#060D1A] rounded-3xl border border-[#1E2E48] p-6 sm:p-8 shadow-xl">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Receipt size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Customer &amp; Tax Invoicing Details</h2>
                    <p className="text-xs text-slate-400">Accurate tax details ensure seamless GST input credit.</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Rajesh Sharma"
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rajesh@company.in"
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">
                        +91
                      </span>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 pl-12 pr-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                      Company Name (Optional)
                    </label>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Sharma Technologies LLP"
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                      GSTIN Number (Optional — For 18% ITC)
                    </label>
                    <input
                      name="gstin"
                      value={formData.gstin}
                      onChange={handleChange}
                      placeholder="07AAAAA0000A1Z5"
                      maxLength={15}
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm font-mono text-cyan-400 uppercase placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">
                    Billing / Registered Address *
                  </label>
                  <textarea
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Plot No. 42, Cyber Hub, Phase II"
                    rows={3}
                    className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">City *</label>
                    <input
                      required
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="New Delhi"
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">State *</label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white outline-none"
                    >
                      {indianStates.map((st) => (
                        <option key={st} value={st} className="bg-[#060D1A] text-white">
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5">PIN Code *</label>
                    <input
                      required
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="110006"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      className="w-full rounded-xl bg-[#0A1628] border border-[#1E2E48] focus:border-cyan-500 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Rail Switcher */}
              <section className="bg-[#060D1A] rounded-3xl border border-[#1E2E48] p-6 sm:p-8 shadow-xl">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Payment Method</h2>
                    <p className="text-xs text-slate-400">Choose your preferred settlement method.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* UPI / QR */}
                  <label
                    onClick={() => setPaymentMethod("upi")}
                    className={`flex items-start gap-3.5 border rounded-2xl p-4.5 cursor-pointer transition-all ${paymentMethod === "upi"
                      ? "bg-[#0A1D36] border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                      : "bg-[#0A1628] border-[#1E2E48] hover:border-white/20"
                      }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                      className="mt-1 accent-cyan-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">Instant UPI 2.0 / Dynamic QR</span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                          0% Fee • Instant
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 font-light">
                        Pay directly using Google Pay, PhonePe, Paytm, or BHIM UPI app.
                      </p>

                      {paymentMethod === "upi" && (
                        <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center gap-4">
                          <div className="w-28 h-28 bg-white p-2 rounded-xl border border-cyan-400 shadow-sm shrink-0">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(
                                `upi://pay?pa=haryviontechnologyindia@okaxis&pn=Haryvion%20Technology&am=${grandTotal}&cu=INR`
                              )}`}
                              alt="UPI QR Code"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="space-y-2 text-center sm:text-left">
                            <div className="text-xs text-slate-300 font-mono">
                              VPA: <span className="text-cyan-400 font-bold">haryviontechnologyindia@okaxis</span>
                            </div>
                            <button
                              type="button"
                              onClick={copyUPIPayload}
                              className="px-3 py-1.5 rounded-lg bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40 text-[11px] font-mono text-slate-300 flex items-center gap-1.5 mx-auto sm:mx-0"
                            >
                              {copiedUPI ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                              <span>{copiedUPI ? "Copied!" : "Copy VPA"}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </label>

                  {/* Online Cards & Net Banking */}
                  <label
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-start gap-3.5 border rounded-2xl p-4.5 cursor-pointer transition-all ${paymentMethod === "card"
                      ? "bg-[#0A1D36] border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                      : "bg-[#0A1628] border-[#1E2E48] hover:border-white/20"
                      }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="mt-1 accent-cyan-500"
                    />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">Debit / Credit Card &amp; Net Banking</span>
                        <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                          PCI-DSS L1
                        </span>
                      </div>
                      <span className="block text-xs text-slate-400 mt-1 font-light">
                        Secure 3D-Secure 2.0 authentication supporting RuPay, Visa, MasterCard, and 50+ Indian banks.
                      </span>
                    </div>
                  </label>

                  {/* Request Invoice / Pay Later */}
                  <label
                    onClick={() => setPaymentMethod("invoice")}
                    className={`flex items-start gap-3.5 border rounded-2xl p-4.5 cursor-pointer transition-all ${paymentMethod === "invoice"
                      ? "bg-[#0A1D36] border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                      : "bg-[#0A1628] border-[#1E2E48] hover:border-white/20"
                      }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "invoice"}
                      onChange={() => setPaymentMethod("invoice")}
                      className="mt-1 accent-cyan-500"
                    />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">Corporate Purchase Order / Net-15</span>
                        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                          Corporate PO
                        </span>
                      </div>
                      <span className="block text-xs text-slate-400 mt-1 font-light">
                        Available for registered businesses and institutions with valid GSTIN.
                      </span>
                    </div>
                  </label>
                </div>
              </section>
            </div>

            {/* Right Column: Order Summary (Sticky) */}
            <aside className="bg-[#060D1A] rounded-3xl border border-[#1E2E48] p-6 sm:p-7 h-fit sticky top-28 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-5">
                <h2 className="text-lg font-bold text-white">Your Order</h2>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} Items
                </span>
              </div>

              {/* Item List */}
              <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1 mb-6 border-b border-white/5 pb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start gap-3 text-xs font-light">
                    <div className="truncate max-w-[200px]">
                      <p className="font-semibold text-white truncate">{item.name}</p>
                      <p className="text-slate-400 font-mono text-[11px] mt-0.5">
                        Qty {item.quantity} × {formatINR(item.price)}
                      </p>
                    </div>
                    <span className="font-mono font-medium text-white shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm font-light mb-6">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-mono font-medium text-white">{formatINR(subtotal)}</span>
                </div>

                <div className="flex justify-between text-slate-400 text-xs">
                  <span>CGST (9%) + SGST (9%)</span>
                  <span className="font-mono text-slate-300">{formatINR(gstAmount)}</span>
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-between items-baseline">
                  <div>
                    <span className="text-base font-bold text-white">Total</span>
                    <span className="block text-[10px] text-slate-400">Incl. 18% Statutory GST</span>
                  </div>
                  <span className="text-2xl font-extrabold font-mono text-cyan-400">
                    {formatINR(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-[#040814] font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Clock size={16} className="animate-spin" /> Authorizing Provisioning...
                  </>
                ) : (
                  <>
                    <LockKeyhole size={16} /> Place Order • {formatINR(grandTotal)}
                  </>
                )}
              </button>

              <div className="mt-5 space-y-2 text-[10px] font-mono text-slate-400 pt-4 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-emerald-400" />
                  <span>30-Day SLA &amp; Resolution Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Receipt size={13} className="text-slate-400" />
                  <span>CIN: U62020DC2026PTC474177</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 text-center mt-3">
                By placing your order, you agree to Haryvion's{" "}
                <Link to="/terms" className="text-slate-400 hover:underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link to="/refund-policy" className="text-slate-400 hover:underline">
                  Refund Policy
                </Link>
                .
              </p>
            </aside>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}