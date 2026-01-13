import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import {
    Zap,
    Shield,
    ArrowRight,
    Globe,
    Cpu,
    BarChart3,
    Users,
    Database,
    Lock,
    Activity
} from 'lucide-react';

const HomePage = () => {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    return (
        <div className="bg-background-dark text-slate-100 selection:bg-primary-500/30 overflow-x-hidden">
            <div className="noise-overlay" />

            {/* Ambient Electric Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[120px] animate-pulse-soft" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse-soft delay-1000" />
            </div>

            {/* Hero Section - High-Voltage & 3D */}
            <section className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20 lg:pt-0">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                    {/* Left Column: Interactive 3D Node */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: -50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="relative h-[500px] md:h-[600px] w-full order-2 lg:order-1"
                    >
                        {/* Electric Plasma Glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/30 via-transparent to-cyan-500/30 blur-3xl opacity-60 rounded-full pointer-events-none animate-pulse" />
                        <div className="relative z-10 w-full h-full lg:-ml-10 scale-110">
                            <Hero3D />
                        </div>
                    </motion.div>

                    {/* Right Column: High-Energy Copy */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-center lg:text-left order-1 lg:order-2"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-200">System Online // v4.0 Active</span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 italic uppercase"
                        >
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">Power Your</span> <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-cyan-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                                Digital Flux
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl text-slate-300 font-medium max-w-xl mx-auto lg:mx-0 mb-12 leading-relaxed"
                        >
                            Deploy high-frequency neural monitoring for your enterprise.
                            <span className="text-cyan-400 font-bold"> Zero latency.</span>
                            <span className="text-primary-400 font-bold"> Infinite scale.</span>
                            <br />The future is electric.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                            <button
                                onClick={() => navigate('/auth')}
                                className="group relative px-10 py-5 bg-primary-600 text-white text-sm font-black uppercase tracking-widest overflow-hidden rounded-xl shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)] transition-all transform hover:-translate-y-1"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine" />
                                <span className="relative flex items-center gap-2">
                                    Initialize <Zap size={18} className="fill-white" />
                                </span>
                            </button>
                            <button className="px-10 py-5 border border-slate-700 text-slate-300 text-sm font-black uppercase tracking-widest rounded-xl hover:bg-white/5 hover:border-white/20 transition-all hover:text-white">
                                View Protocol
                            </button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Electrified Marquee */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap select-none pointer-events-none py-6 border-y border-white/5 bg-black/20 backdrop-blur-sm">
                    <div className="animate-marquee inline-block">
                        {[1, 2, 3, 4].map((i) => (
                            <span key={i} className="text-7xl font-black italic uppercase text-transparent stroke-text mx-8 opacity-40">
                                <span className="text-cyan-500/50">⚡</span> HIGH VOLTAGE INFRASTRUCTURE <span className="text-primary-500/50">•</span> QUANTUM ENCRYPTION <span className="text-cyan-500/50">•</span> GLOBAL MESH <span className="text-primary-500/50">•</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Bento - Neon Grid */}
            <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight italic mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-cyan-400">Core Matrix</span>
                    </h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                        <Activity size={14} className="text-cyan-500" /> System Architecture v4.2
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
                    <motion.div
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(168, 85, 247, 0.05)" }}
                        className="md:col-span-8 glass-card p-12 flex flex-col justify-end group overflow-hidden relative border border-white/5 hover:border-primary-500/50 transition-all duration-500"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-20 group-hover:opacity-100 group-hover:text-primary-500 transition-all duration-500 transform group-hover:scale-110">
                            <Cpu size={140} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black uppercase italic mb-4 text-white group-hover:text-primary-400 transition-colors">Neural Processing</h3>
                            <p className="text-slate-400 font-medium max-w-md group-hover:text-slate-200">Predictive logistics engine running on our Aetheria Core. Latency is a thing of the past.</p>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="md:col-span-4 glass-card p-12 bg-gradient-to-br from-surface-dark to-primary-900/10 border-primary-500/20 group relative overflow-hidden"
                    >
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl group-hover:bg-primary-500/40 transition-all" />
                        <Shield className="text-primary-500 mb-6 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]" size={40} />
                        <h3 className="text-xl font-black uppercase italic mb-4">Encrypted Flux</h3>
                        <p className="text-slate-400 font-medium text-sm">Post-quantum encryption for every single node interaction.</p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="md:col-span-4 glass-card p-12 border-white/5 hover:border-cyan-500/50 transition-colors group"
                    >
                        <Globe className="text-cyan-500 mb-6 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" size={40} />
                        <h3 className="text-xl font-black uppercase italic mb-4">Global Mesh</h3>
                        <p className="text-slate-400 font-medium text-sm">Decentralized grid spanning 140+ countries. Instant replication.</p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="md:col-span-8 glass-card p-12 flex items-center justify-between border-white/5 hover:border-emerald-500/50 transition-colors group"
                    >
                        <div className="max-w-md">
                            <h3 className="text-3xl font-black uppercase italic mb-4 group-hover:text-emerald-400 transition-colors">Live Insight</h3>
                            <p className="text-slate-400 font-medium">Real-time telemetry for your product ecosystem with zero drift.</p>
                        </div>
                        <div className="hidden lg:block">
                            <BarChart3 size={80} className="text-slate-700 group-hover:text-emerald-500 transition-colors" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Performance Showcase - Electric Bars */}
            <section className="py-32 bg-surface-dark/50 border-y border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                    <div>
                        <div className="inline-flex px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" /> Live Status
                        </div>
                        <h2 className="text-5xl font-black uppercase italic leading-tight mb-8">
                            Speed of <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Light</span>
                        </h2>
                        <div className="space-y-8">
                            {[
                                { icon: Database, title: '99.99% Uptime', desc: 'SLA-backed resilience globally.', color: 'text-primary-400' },
                                { icon: Zap, title: '12ms Latency', desc: 'Instant edge response times.', color: 'text-yellow-400' },
                                { icon: Lock, title: 'SOC2 Type II', desc: 'Military-grade compliance.', color: 'text-rose-400' }
                            ].map((feat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="flex gap-6 group cursor-pointer"
                                >
                                    <div className={`shrink-0 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${feat.color} group-hover:scale-110 group-hover:bg-white/10 transition-all shadow-lg`}>
                                        <feat.icon size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-black uppercase italic tracking-tight mb-1 text-lg group-hover:text-white transition-colors">{feat.title}</h4>
                                        <p className="text-sm text-slate-500 font-medium group-hover:text-slate-400">{feat.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 lg:p-12 relative overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[80px] animate-pulse-soft" />
                        <div className="relative z-10 space-y-8">
                            {[
                                { label: 'US-East Node', val: 92, color: 'bg-primary-500' },
                                { label: 'EU-Central Node', val: 78, color: 'bg-cyan-500' },
                                { label: 'AP-South Node', val: 86, color: 'bg-emerald-500' },
                                { label: 'SA-East Node', val: 64, color: 'bg-yellow-500' }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                                        <span>{item.label}</span>
                                        <span className="text-white">{item.val}% Load</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${item.val}%` }}
                                            transition={{ duration: 1.5, delay: i * 0.1, ease: 'easeOut' }}
                                            className={`h-full ${item.color} shadow-[0_0_10px_currentColor]`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials - Stark & Bold */}
            <section className="py-32 px-6">
                <div className="max-w-5xl mx-auto text-center relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary-500/10 rounded-full blur-[100px]" />
                    <div className="relative z-10">
                        <div className="text-primary-500 mb-8 flex justify-center animate-bounce-soft">
                            <Users size={64} className="drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter mb-10 leading-tight">
                            "Aetheria isn't just a tool. It's the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-primary-500">central nervous system</span> of our entire logistics operation."
                        </h3>
                        <div>
                            <p className="font-black uppercase tracking-widest italic text-white text-lg">Alexander Volkov</p>
                            <p className="text-xs text-primary-400 font-bold uppercase tracking-[0.2em] mt-2">CTO, Nexus Dynamics</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer - Final CTA */}
            <footer className="py-32 px-6 bg-black relative overflow-hidden border-t border-white/10">
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic mb-8 gradient-text">
                        Ready to Flux?
                    </h2>
                    <p className="text-slate-400 font-medium mb-12 max-w-xl mx-auto text-lg">
                        Join the archive. Monitor with precision.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter Terminal Address"
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all font-bold text-sm text-white"
                        />
                        <button className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all">
                            Connect
                        </button>
                    </div>
                </div>

                <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600 font-bold uppercase tracking-widest gap-4">
                    <div className="flex items-center gap-2">
                        <Zap size={14} className="text-primary-500" /> Aetheria Systems © 2026
                    </div>
                    <div className="flex gap-6">
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Nodes</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
