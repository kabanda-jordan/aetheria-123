import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { Plus, ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';

const ProductCard = ({ product, index }) => {
    const { addToCart } = useShop();

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="group relative bg-white border border-slate-100 rounded-[48px] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary-600/10"
        >
            {/* Visual Container */}
            <div className="aspect-[4/5] relative overflow-hidden bg-slate-50">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />

                {/* Meta Overlays */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="px-4 py-1.5 bg-slate-900/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                        {product.brand}
                    </span>
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-slate-800 text-[10px] font-black uppercase tracking-widest rounded-full border border-slate-200/50 shadow-sm">
                        {product.category}
                    </span>
                </div>

                {/* Quick Action */}
                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-8 right-8 w-16 h-16 bg-slate-900 text-white rounded-[24px] flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-2xl hover:bg-primary-600 group/btn"
                >
                    <Plus size={28} className="group-hover/btn:rotate-90 transition-transform duration-300" />
                </button>
            </div>

            {/* Content Section */}
            <div className="p-10 space-y-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-2xl font-black uppercase tracking-tight leading-tight group-hover:text-primary-600 transition-colors">
                            {product.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                            <ShieldCheck size={14} className="text-emerald-500" />
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Authenticated Artifact</span>
                        </div>
                    </div>
                    <div className="text-slate-300 group-hover:text-primary-500 transition-colors">
                        <ArrowUpRight size={22} />
                    </div>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Index Price</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-sm font-bold text-slate-400 leading-none">$</span>
                            <p className="text-3xl font-black text-slate-900 leading-none">{product.price}</p>
                        </div>
                    </div>
                    {product.countInStock > 0 ? (
                        <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2 border border-emerald-100/50">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                            Live Stock
                        </div>
                    ) : (
                        <span className="px-3 py-1 bg-rose-50 text-rose-500 text-[9px] font-black uppercase tracking-widest rounded-lg border border-rose-100">Depleted</span>
                    )}
                </div>

                <div className="pt-2">
                    <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100/50">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-full bg-gradient-to-r from-slate-200 to-slate-400"
                        />
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">Stability</span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">98.4%</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
