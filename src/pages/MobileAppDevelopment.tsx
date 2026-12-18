import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Smartphone,
    Layers,
    ShoppingBag,
    MessageSquare,
    Building2,
    Lightbulb,
    PenTool,
    Code2,
    Rocket,
    Users,
    Clock,
    Shield,
    Headphones,
    IndianRupee,
    RefreshCw,
    Star,
    ChevronDown,
    ArrowRight,
    CheckCircle2,
    Globe,
    Apple,
    MessageCircle,
    Check,
    Bell,
    MapPin,
    Wifi,
    Sparkles,
    Cpu,
    Terminal,
    Activity,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const MobileAppDevelopment = () => {
    const { addItem } = useCart();
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll(".fade-in-element");
        elements.forEach((el, index) => {
            setTimeout(() => observer.observe(el), index * 40);
        });

        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    const heroStats = [
        { value: "200+", label: "Mobile Apps Deployed", accent: "text-cyan-400" },
        { value: "4.9/5", label: "App Store Satisfaction", accent: "text-emerald-400" },
        { value: "99.98%", label: "Uptime & Crash-Free Rate", accent: "text-sky-400" },
    ];

    const appTypes = [
        {
            icon: Apple,
            iconColor: "text-sky-400",
            iconBg: "bg-sky-500/10 border-sky-500/30",
            title: "Native iOS Engineering",
            description: "Bespoke iOS applications crafted in Swift 6 & SwiftUI, strictly optimized for Apple Silicon architectures, iPhone 16 Pro, iPadOS, and watchOS widgets.",
            points: ["Swift 6 & SwiftUI Concurrent Engine", "Apple App Store ASO & Submission", "Metal 3 GPU Graphics & CoreML 3"],
        },
        {
            icon: Smartphone,
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-500/10 border-emerald-500/30",
            title: "Android Native Solutions",
            description: "High-performance Android applications engineered with Kotlin Coroutines and Jetpack Compose 1.7, built for high fragmentation resiliency.",
            points: ["Kotlin & Jetpack Architecture", "Material Design 3 (Dynamic Color)", "Google Play Console Security V2"],
        },
        {
            icon: Layers,
            iconColor: "text-indigo-400",
            iconBg: "bg-indigo-500/10 border-indigo-500/30",
            title: "Cross-Platform Frameworks",
            description: "Single-codebase, dual-engine mobile applications engineered with React Native Fabric architecture and Flutter 3.24+ for cost & speed synergy.",
            points: ["React Native (New TurboModules)", "Flutter & Dart AOT Compilation", "Near-Zero Native Bridging Overhead"],
        },
        {
            icon: ShoppingBag,
            iconColor: "text-amber-400",
            iconBg: "bg-amber-500/10 border-amber-500/30",
            title: "E-Commerce & High-Volume Retail",
            description: "Sub-second checkout shopping applications featuring instant Razorpay/UPI hooks, real-time inventory tracking, and one-tap purchasing.",
            points: ["Tokenized UPI & Multi-Gateway Integration", "Real-Time Cart & Order Sync", "Hyper-Personalized Push Notifications"],
        },
        {
            icon: MessageSquare,
            iconColor: "text-purple-400",
            iconBg: "bg-purple-500/10 border-purple-500/30",
            title: "Real-Time Social & Community Apps",
            description: "Scalable community platforms with low-latency WebSockets, end-to-end encrypted chat, media CDN streaming, and live feeds.",
            points: ["WebSocket & WebRTC Video Engine", "Edge Media Compression & Uploads", "Rich Community Interaction Matrix"],
        },
        {
            icon: Building2,
            iconColor: "text-cyan-400",
            iconBg: "bg-cyan-500/10 border-cyan-500/30",
            title: "Enterprise Field & Workflow Apps",
            description: "Mission-critical internal enterprise suites with role-based access, automated audit trails, SAP/ERP connectors, and offline data sync.",
            points: ["Biometric & SAML/SSO Authentication", "Offline-First SQLite Synced Storage", "Zero-Trust Enterprise Data Vault"],
        },
    ];

    const features = [
        {
            icon: Smartphone,
            title: "Native Performance Core",
            description: "60–120 FPS high refresh rendering with direct hardware access, utilizing Swift and Kotlin for maximum execution speeds.",
            points: ["SwiftUI & Jetpack Compose", "Optimized Thread Management", "Low Memory Footprint Architecture", "App Store Compliance Assurance"],
        },
        {
            icon: Layers,
            title: "Unified Cross-Platform Core",
            description: "Deploy simultaneously to App Store and Google Play with up to 92% reusable business logic using React Native & Flutter.",
            points: ["Shared TypeScript / Dart Logic", "Tailored Native UX Shims", "Hermes Engine Optimization", "50% Faster Delivery Cycles"],
        },
        {
            icon: Bell,
            title: "Smart Cloud Telemetry & Push",
            description: "Drive high user retention via targeted Firebase Cloud Messaging (FCM) & Apple Push Notification service (APNs).",
            points: ["Rich Media Push Payloads", "Automated Event Triggers", "Deep-Linking Route Resolution", "Conversion Cohort Analytics"],
        },
        {
            icon: MapPin,
            title: "Geofencing & Live Location",
            description: "Low-drain GPS tracking, background geofencing, route mapping, and offline vector map rendering.",
            points: ["Mapbox & Google Maps SDKs", "Battery-Optimized Background Polling", "Radial Geofence Triggers", "Real-Time Transit Tracking"],
        },
        {
            icon: Shield,
            title: "Zero-Trust App Shielding",
            description: "Military-grade AES-256 local database encryption, biometric authentication, and SSL pinning against reverse-engineering.",
            points: ["Face ID & Biometric Keyring", "SSL/TLS Public Key Pinning", "Jailbreak & Root Detection", "JWT & Refresh Token Rotations"],
        },
        {
            icon: Wifi,
            title: "Offline-First Synchronization",
            description: "Never lose a byte of data. Offline local caching, conflict resolution algorithms, and background queue syncing.",
            points: ["WatermelonDB & Room Database", "Background Sync Workers", "Deterministic Conflict Resolution", "Seamless Offline Fallbacks"],
        },
    ];

    const workflow = [
        {
            step: "01",
            icon: Lightbulb,
            title: "Product Discovery & Blueprint",
            description: "We map out user journey stories, technical specifications, backend API contracts, and high-level architectural schemas.",
        },
        {
            step: "02",
            icon: PenTool,
            title: "Figma UI/UX & Interactive Prototype",
            description: "Crafting modern dark/light wireframes, click-through micro-interactions, and design systems compliant with Apple HIG & Material 3.",
        },
        {
            step: "03",
            icon: Code2,
            title: "Agile Sprint Development & CI/CD",
            description: "Test-driven engineering across bi-weekly sprints with automated Fastlane builds and continuous regression testing.",
        },
        {
            step: "04",
            icon: Rocket,
            title: "Store Submission, SLA & Scaling",
            description: "Seamless Google Play and App Store approval management, followed by 24/7 crash monitoring and ongoing feature upgrades.",
        },
    ];

    const techStack = [
        { name: "Swift 6", icon: "🍎", tag: "iOS Native" },
        { name: "Kotlin", icon: "🤖", tag: "Android Native" },
        { name: "React Native", icon: "⚛️", tag: "Cross-Platform" },
        { name: "Flutter", icon: "🦋", tag: "Cross-Platform" },
        { name: "Node.js", icon: "🟢", tag: "Backend APIs" },
        { name: "TypeScript", icon: "📘", tag: "Core Engine" },
        { name: "Go / Golang", icon: "🐹", tag: "Microservices" },
        { name: "Firebase", icon: "🔥", tag: "Real-time BaaS" },
        { name: "AWS Cloud", icon: "☁️", tag: "Infrastructure" },
        { name: "PostgreSQL", icon: "🐘", tag: "Relational DB" },
        { name: "GraphQL", icon: "⚡", tag: "API Layer" },
        { name: "Docker", icon: "🐳", tag: "Containerization" },
    ];

    const differentiators = [
        {
            icon: Users,
            title: "Elite Senior Mobile Engineers",
            description: "Our dedicated developers have average 7+ years of specialized experience in high-throughput native & hybrid architectures.",
        },
        {
            icon: Clock,
            title: "Milestone-Backed Timelines",
            description: "Sprint-based delivery with continuous demo builds, ensuring zero launch delays and transparent code visibility.",
        },
        {
            icon: Shield,
            title: "Bank-Grade Encryption",
            description: "Built strictly following OWASP Mobile Security standards, data sanitization, and cryptographic key vaults.",
        },
        {
            icon: Headphones,
            title: "Dedicated L3 Support",
            description: "Round-the-clock technical telemetry, OS version compatibility updates, and swift bug remediation.",
        },
        {
            icon: IndianRupee,
            title: "Transparent Capital Model",
            description: "No hidden hosting surcharges or proprietary lock-ins. You receive 100% intellectual property and full source code ownership.",
        },
        {
            icon: RefreshCw,
            title: "DevOps & Fastlane CI/CD",
            description: "Automated distribution pipelines with test coverage, lint checks, and automated TestFlight / Beta staging pipelines.",
        },
    ];

    const plans = [
        {
            name: "Starter MVP App",
            price: "₹45,000",
            period: "+ GST",
            subtitle: "For Startups & Early Validation",
            description: "Fast-to-market single platform app or MVP prototype built to validate product-market fit.",
            specs: [
                "Single Platform (iOS or Android)",
                "Up to 6 Interactive Screens",
                "Custom UI/UX & Animations",
                "REST API & Database Integration",
                "Push Notifications Setup",
                "30-Day Post-Launch Warranty",
            ],
            popular: false,
            btnText: "Add to Cart",
        },
        {
            name: "Professional Growth",
            price: "₹50,000",
            period: "+ GST",
            subtitle: "Most Popular for Businesses",
            description: "Production-ready cross-platform application with full backend and store publishing.",
            specs: [
                "Cross-Platform (iOS & Android Native)",
                "Up to 16 Feature-Rich Screens",
                "Advanced State Architecture (Zustand/Riverpod)",
                "Payment Gateway & Authentication (OTP/Social)",
                "Google Play & App Store Submission",
                "60-Day Dedicated Engineering Support",
            ],
            popular: true,
            btnText: "Add to Cart",
        },
        {
            name: "Enterprise Architecture",
            price: "Custom",
            period: "Milestone SOW",
            subtitle: "For High-Scale Organizations",
            description: "High-concurrency mobile ecosystem with custom microservices, ERP integrations, and 99.98% SLA.",
            specs: [
                "iOS, Android, Tablet & Web Client",
                "Unlimited Custom Screens & Workflows",
                "Custom Microservices & GraphQL Backend",
                "Zero-Trust Security & Biometrics",
                "Dedicated Squad & Project Lead",
                "Annual SLA Maintenance & Upgrades",
            ],
            popular: false,
            btnText: "Consult Enterprise Lead",
        },
    ];

    const faqs = [
        {
            q: "How much does it cost to build a production mobile app?",
            a: "The cost depends on app complexity, platform scope (iOS, Android, or Cross-Platform), third-party integrations (payments, maps, AI engines), and security requirements. Our structured plans begin at ₹45,000 for startup MVPs, while comprehensive multi-platform builds range between ₹50,000 to custom enterprise SOWs. We provide transparent upfront line-item quotes with zero surprise charges.",
        },
        {
            q: "What is the typical timeframe from design to App Store launch?",
            a: "A streamlined MVP typically completes in 3–5 weeks. Comprehensive cross-platform applications with extensive backend APIs take 6–10 weeks. Enterprise-scale ecosystems with custom integrations take 12+ weeks. We run on 2-week agile sprints with bi-weekly TestFlight/APK demos.",
        },
        {
            q: "Do you build for both Android and iOS concurrently?",
            a: "Yes! Using industry-standard frameworks like React Native (with the modern Fabric architecture) and Flutter, we deliver synchronized builds for both Google Play and Apple App Store from a shared, highly optimized codebase.",
        },
        {
            q: "Will our company own the complete source code and IP rights?",
            a: "100% Yes. Upon milestone completion, full intellectual property, Git repositories, Figma design source files, API documentation, and deployment keys are legally transferred to your organization.",
        },
        {
            q: "Do you handle the Apple App Store and Google Play Store approval process?",
            a: "Yes. Our team handles the end-to-end publishing lifecycle, including cryptographic certificate generation, bundle ID provisioning, store privacy questionnaires, ASO assets, and resolving any App Review guideline inquiries until your app is live.",
        },
        {
            q: "How do you handle post-launch maintenance, crashes, and OS updates?",
            a: "All projects include post-launch stabilization support. Furthermore, we offer continuous L3 maintenance contracts covering annual iOS/Android OS updates, crash log triage (Sentry/Crashlytics), and performance optimization.",
        },
    ];

    return (
        <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200" ref={sectionRef}>
            <Navbar />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#040814] via-[#060D1A] to-[#040814]">
                {/* Cyber Background Glow & Grid */}
                <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 50% 50%, #FE7E02 1px, transparent 1px), linear-gradient(to right, #1E2E48 1px, transparent 1px), linear-gradient(to bottom, #1E2E48 1px, transparent 1px)",
                        backgroundSize: "40px 40px, 80px 80px, 80px 80px",
                    }}
                />
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column (7 cols) */}
                        <div className="lg:col-span-7">
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-inner opacity-0 fade-in-element">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                                <Smartphone size={14} className="text-cyan-400" />
                                Next-Gen Mobile Engineering
                            </div>

                            {/* Headings */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 opacity-0 fade-in-element">
                                Engineering <br className="hidden sm:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                                    Mission-Critical
                                </span>{" "}
                                Mobile Apps
                            </h1>

                            <div className="flex items-center gap-2 mb-6 opacity-0 fade-in-element">
                                <Terminal className="text-cyan-400" size={18} />
                                <span className="text-sm font-mono text-cyan-300/80">
                                    Alprocoin India Pvt Ltd • High-Throughput iOS & Android
                                </span>
                            </div>

                            {/* Technology Tags */}
                            <div className="flex flex-wrap gap-2 mb-6 opacity-0 fade-in-element">
                                {["SwiftUI Native", "Kotlin Jetpack", "React Native Fabric", "Flutter 3.24+", "Zero-Trust Security"].map(
                                    (tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center gap-1.5 bg-[#060D1A] border border-[#1E2E48] text-slate-300 text-xs px-3 py-1 rounded-md font-mono"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                            {tag}
                                        </span>
                                    )
                                )}
                            </div>

                            {/* Description */}
                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl opacity-0 fade-in-element">
                                We design and build ultra-responsive, secure, and scalable mobile applications for global enterprises
                                and hyper-growth startups. Engineered with sub-100ms API response benchmarks, hardware-accelerated UI,
                                and seamless offline synchronization.
                            </p>

                            {/* Stats Bar */}
                            <div className="grid grid-cols-3 gap-3 mb-10 max-w-xl opacity-0 fade-in-element">
                                {heroStats.map((s) => (
                                    <div
                                        key={s.label}
                                        className="p-4 rounded-xl bg-[#060D1A]/90 border border-[#1E2E48] backdrop-blur-md hover:border-cyan-500/40 transition-colors"
                                    >
                                        <div className={`text-2xl sm:text-3xl font-extrabold ${s.accent}`}>{s.value}</div>
                                        <div className="text-slate-400 text-xs mt-1 leading-tight">{s.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 opacity-0 fade-in-element">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Rocket size={18} />
                                    Schedule Technical Scoping
                                </Link>
                                <Link
                                    to="/portfolio"
                                    className="inline-flex items-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] text-slate-100 font-semibold px-7 py-3.5 rounded-xl transition-all"
                                >
                                    <Globe size={18} className="text-cyan-400" />
                                    Explore Live Apps
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols) — Cyber Mobile Visual */}
                        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center opacity-0 fade-in-element">
                            {/* Outer Glow Ring */}
                            <div className="absolute w-[420px] h-[420px] rounded-full border border-cyan-500/20 animate-pulse pointer-events-none" />

                            {/* Floating Top Telemetry Pill */}
                            <div className="absolute -top-4 -left-4 bg-[#060D1A]/90 border border-cyan-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                    <Activity size={18} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        60–120 FPS Native Flow
                                    </div>
                                    <div className="text-[11px] text-slate-400">Hardware Accelerated</div>
                                </div>
                            </div>

                            {/* Main Futuristic Cyber Smartphone Shell */}
                            <div className="relative w-64 h-[490px] bg-[#030712] rounded-[3rem] border-4 border-[#1E2E48] shadow-[0_0_50px_rgba(56,189,248,0.2)] overflow-hidden z-20 flex flex-col justify-between p-4">
                                {/* Dynamic Island / Notch */}
                                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#0A1628] border border-[#1E2E48] rounded-full flex items-center justify-between px-3 z-30">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400/80" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                                </div>

                                {/* Simulated Screen Dashboard */}
                                <div className="pt-8 space-y-3">
                                    <div className="flex items-center justify-between pb-2 border-b border-[#1E2E48]">
                                        <div className="text-[11px] font-mono text-cyan-300">Haryvion Node v4.2</div>
                                        <div className="text-[10px] text-emerald-400 font-bold">ONLINE</div>
                                    </div>

                                    {/* App Feature Card */}
                                    <div className="bg-gradient-to-br from-cyan-950/60 to-[#060D1A] border border-cyan-500/30 rounded-2xl p-3.5 space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                                <Cpu size={16} />
                                            </div>
                                            <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded">
                                                Sub-100ms
                                            </span>
                                        </div>
                                        <div className="text-xs font-bold text-white">Quantum Core Engine</div>
                                        <div className="text-[10px] text-slate-300">Multi-threaded concurrent task orchestrator.</div>
                                    </div>

                                    {/* Telemetry Progress Bars */}
                                    <div className="bg-[#060D1A] border border-[#1E2E48] rounded-xl p-3 space-y-2">
                                        <div className="flex justify-between text-[10px] text-slate-300">
                                            <span>Memory Footprint</span>
                                            <span className="text-cyan-400 font-mono">18.4 MB</span>
                                        </div>
                                        <div className="w-full bg-[#040814] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-cyan-400 h-full w-[28%]" />
                                        </div>

                                        <div className="flex justify-between text-[10px] text-slate-300 pt-1">
                                            <span>Sync Latency</span>
                                            <span className="text-emerald-400 font-mono">32ms</span>
                                        </div>
                                        <div className="w-full bg-[#040814] h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-emerald-400 h-full w-[15%]" />
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom App Action */}
                                <div className="pt-2">
                                    <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-center text-xs font-bold text-white shadow-md shadow-cyan-500/30">
                                        Deploy Live Build
                                    </div>
                                </div>
                            </div>

                            {/* Floating Bottom Shield Pill */}
                            <div className="absolute -bottom-4 -right-4 bg-[#060D1A]/90 border border-emerald-500/40 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl z-30 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                                    <Shield size={18} />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">Zero-Trust Protected</div>
                                    <div className="text-[11px] text-slate-400">OWASP Mobile MASVS-L2</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ APP TYPES WE BUILD ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Smartphone size={12} />
                            Engineering Portfolio Verticals
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Comprehensive <span className="text-cyan-400">Mobile Architectures</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            At <strong className="text-white">Alprocoin</strong>, we deliver enterprise-grade mobile systems tailored
                            to rigorous market demands, from native Apple Metal graphics to high-throughput cross-platform fintech pipelines.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {appTypes.map((app, i) => {
                            const Icon = app.icon;
                            return (
                                <div
                                    key={i}
                                    className="group relative bg-[#060D1A] rounded-2xl p-7 border border-[#1E2E48] hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all duration-300 opacity-0 fade-in-element shadow-lg"
                                >
                                    <div
                                        className={`w-14 h-14 rounded-xl border flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${app.iconBg}`}
                                    >
                                        <Icon size={26} className={app.iconColor} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                        {app.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{app.description}</p>
                                    <ul className="space-y-2.5 pt-4 border-t border-[#1E2E48]/80">
                                        {app.points.map((p) => (
                                            <li key={p} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                <CheckCircle2 size={15} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                <span>{p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ KEY CAPABILITIES & FEATURES ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Star size={12} />
                            Technical Specifications
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Built with <span className="text-cyan-400">Architectural Precision</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            Every mobile product is engineered with resilience, clean code separation, and strict automated test coverage.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-[#060D1A]/90 rounded-2xl p-8 border border-[#1E2E48] hover:border-cyan-500/40 transition-all opacity-0 fade-in-element"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6 text-cyan-400">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">{feature.description}</p>
                                    <div className="space-y-2">
                                        {feature.points.map((pt, pIdx) => (
                                            <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-300">
                                                <Check size={14} className="text-cyan-400 flex-shrink-0" />
                                                <span>{pt}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ WORKFLOW / LIFECYCLE ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <RefreshCw size={12} />
                            Sprint Delivery Lifecycle
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            From Concept to <span className="text-cyan-400">Global Production</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            A transparent, agile pipeline backed by continuous code commits, automated linting, and bi-weekly milestone builds.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {workflow.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={i}
                                    className="relative bg-[#060D1A] rounded-2xl p-7 border border-[#1E2E48] hover:border-cyan-500/40 transition-all opacity-0 fade-in-element"
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-2xl font-black font-mono text-cyan-400/50">{step.step}</span>
                                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                            <Icon size={20} />
                                        </div>
                                    </div>
                                    <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{step.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ TECH STACK & DIFFERENTIATORS ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-7xl mx-auto">
                    {/* Tech Stack Heading */}
                    <div className="text-center max-w-2xl mx-auto mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Layers size={12} />
                            Frameworks & Compilers
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Modern <span className="text-cyan-400">Mobile Tech Stack</span>
                        </h2>
                        <p className="text-slate-300 text-sm">
                            We leverage modern language standards and high-performance native engines.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-24 opacity-0 fade-in-element">
                        {techStack.map((t, i) => (
                            <div
                                key={i}
                                className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-cyan-500/50 hover:bg-[#0A1628] transition-all group"
                            >
                                <span className="text-2xl mb-2 transition-transform group-hover:scale-125">{t.icon}</span>
                                <span className="text-xs font-bold text-white">{t.name}</span>
                                <span className="text-[10px] text-cyan-300/80 font-mono mt-0.5">{t.tag}</span>
                            </div>
                        ))}
                    </div>

                    {/* Why Choose Us */}
                    <div className="text-center max-w-2xl mx-auto mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <Sparkles size={12} />
                            The Haryvion Advantage
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Why Global Brands Choose <span className="text-cyan-400">Haryvion</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {differentiators.map((d, i) => {
                            const Icon = d.icon;
                            return (
                                <div
                                    key={i}
                                    className="bg-[#060D1A] rounded-2xl p-7 border border-[#1E2E48] hover:border-cyan-500/40 transition-all opacity-0 fade-in-element"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-5 text-cyan-400">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="text-base font-bold text-white mb-2">{d.title}</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">{d.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ PRICING & COMMERCIAL TIERS ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060D1A] border-t border-[#1E2E48]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <IndianRupee size={12} />
                            Transparent Development Packages
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                            Predictable <span className="text-cyan-400">Investment Tiers</span>
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base">
                            Milestone-based billing with full intellectual property transfer and no hidden platform fees.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                        {plans.map((plan, i) => {
                            const numericPrice = Number(plan.price.replace(/[^0-9]/g, ""));
                            const isPurchasable = numericPrice >= 100 && numericPrice <= 50000;

                            return (
                                <div
                                    key={i}
                                    className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 opacity-0 fade-in-element ${plan.popular
                                        ? "bg-[#0A1628] border-2 border-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.2)] md:-translate-y-2"
                                        : "bg-[#060D1A] border border-[#1E2E48] hover:border-cyan-500/40"
                                        }`}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                                            Recommended
                                        </div>
                                    )}

                                    <div>
                                        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                                            {plan.subtitle}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                        <p className="text-slate-300 text-xs leading-relaxed mb-6">{plan.description}</p>

                                        <div className="mb-6 pb-6 border-b border-[#1E2E48]">
                                            <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                                            <span className="text-slate-400 text-xs ml-2 font-mono">{plan.period}</span>
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {plan.specs.map((item, sIdx) => (
                                                <li key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                    <CheckCircle2 size={16} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {isPurchasable ? (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                addItem({
                                                    id: `mobile-app-${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                                                    name: plan.name,
                                                    price: numericPrice,
                                                    period: plan.period,
                                                    category: "Mobile Engineering",
                                                    description: plan.description,
                                                })
                                            }
                                            className={`w-full py-3.5 rounded-xl font-semibold text-xs tracking-wide transition-all ${plan.popular
                                                ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                                                : "bg-[#060D1A] border border-cyan-500/40 hover:bg-cyan-500/10 text-cyan-300"
                                                }`}
                                        >
                                            {plan.btnText}
                                        </button>
                                    ) : (
                                        <Link
                                            to="/contact"
                                            className="w-full inline-flex items-center justify-center py-3.5 rounded-xl font-semibold text-xs tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/30 transition-all"
                                        >
                                            {plan.btnText}
                                            <ArrowRight size={14} className="ml-1.5" />
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FAQ SECTION ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-14 opacity-0 fade-in-element">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
                            <MessageSquare size={12} />
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            Mobile App Development <span className="text-cyan-400">Queries</span>
                        </h2>
                    </div>

                    <div className="space-y-4 opacity-0 fade-in-element">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="bg-[#060D1A] border border-[#1E2E48] rounded-2xl overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-white font-semibold text-sm sm:text-base hover:text-cyan-300 transition-colors"
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="text-cyan-400 font-mono text-xs">0{i + 1}.</span>
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-cyan-400" : ""
                                            }`}
                                    />
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <p className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-[#1E2E48]/60 pt-4">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ BOTTOM CTA BANNER ═══════════════ */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#060D1A] to-[#040814] border-t border-[#1E2E48]">
                <div className="max-w-5xl mx-auto">
                    <div className="relative rounded-3xl p-10 sm:p-16 text-center overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-[#060D1A] via-[#0A1628] to-[#060D1A] shadow-[0_0_60px_rgba(56,189,248,0.15)] opacity-0 fade-in-element">
                        {/* Background cyber ambient lines */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400">
                                <Smartphone size={32} />
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
                                Ready to Engineer Your <span className="text-cyan-400">Next Big App</span>?
                            </h2>
                            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                                Connect directly with our Chief Mobile Architect to evaluate specifications, tech stack compatibility,
                                and milestone delivery schedules.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Rocket size={18} />
                                    Initiate Technical Consultation
                                </Link>
                                <a
                                    href="https://wa.me/919257112126?text=Hi%20Haryvion%20Technology,%20I%20would%20like%20to%20discuss%20a%20Mobile%20App%20Development%20project."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#060D1A] border border-[#1E2E48] hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-semibold px-8 py-4 rounded-xl transition-all"
                                >
                                    <MessageCircle size={18} />
                                    Direct WhatsApp (+91 92571 12126)
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MobileAppDevelopment;