import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, Star, User, Command, Zap, Search, Menu } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';

const Navbar = ({ onCartClick }) => {
    const { cartCount, userInfo, logout } = useShop();
    const navigate = useNavigate();

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
            <div className="max-w-[1440px] mx-auto">
                <div className="bg-surface-dark/50 backdrop-blur-xl border border-border-dark rounded-3xl px-8 py-3 flex items-center justify-between shadow-2xl">
                    {/* Logo Section */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => navigate('/')}
                    >
                        <div className="w-10 h-10 bg-primary-600 text-white flex items-center justify-center rounded-2xl shadow-lg shadow-primary-900/40 group-hover:bg-primary-500 transition-colors">
                            <Zap size={22} fill="currentColor" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-white font-display italic uppercase">Aetheria</span>
                    </motion.div>

                    {/* Navigation Links */}
                    <div className="hidden lg:flex items-center gap-10">
                        {[
                            { name: 'Enterprise', url: 'https://linear.app' },
                            { name: 'Solutions', url: 'https://vercel.com/solutions' },
                            { name: 'Network', url: 'https://cloud.google.com' },
                            { name: 'Pricing', url: 'https://wayup.in' }
                        ].map((item) => (
                            <a
                                key={item.name}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary-400 transition-colors relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center gap-4">
                        <Link
                            to="/dashboard"
                            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition-all border border-border-dark"
                        >
                            <Command size={14} /> Control Node
                        </Link>

                        <div className="h-8 w-[1px] bg-border-dark hidden sm:block" />

                        <div className="flex items-center gap-3">
                            {userInfo ? (
                                <button onClick={logout} className="p-2.5 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                    <User size={20} />
                                </button>
                            ) : (
                                <button onClick={() => navigate('/auth')} className="p-2.5 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                    <User size={20} />
                                </button>
                            )}

                            <button
                                onClick={onCartClick}
                                className="relative w-12 h-12 flex items-center justify-center bg-primary-600 text-white rounded-2xl hover:bg-primary-500 transition-all shadow-xl shadow-primary-900/40 group overflow-hidden"
                            >
                                <motion.div whileHover={{ scale: 1.1 }} transition={{ type: 'spring', stiffness: 400 }}>
                                    <ShoppingBag size={20} />
                                </motion.div>
                                {cartCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute top-1.5 right-1.5 bg-white text-primary-600 text-[10px] font-black w-5 h-5 rounded-lg flex items-center justify-center border-2 border-primary-600"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </button>
                        </div>

                        <button className="lg:hidden p-2.5 text-slate-500 hover:bg-white/5 rounded-xl">
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

