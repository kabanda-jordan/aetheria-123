import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useShop } from '../context/ShopContext';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, cartTotal, removeFromCart, updateQty, userInfo } = useShop();

    const handleCheckout = async () => {
        if (!userInfo) {
            alert('Please login to checkout');
            return;
        }
        try {
            const { data } = await axios.post('http://localhost:5000/api/orders/create-checkout-session',
                { cartItems: cart },
                { headers: { Authorization: `Bearer ${userInfo.token}` } }
            );
            window.location.href = data.url;
        } catch (error) {
            console.error("Checkout error:", error);
            alert("Checkout failed. Please check console.");
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[1000]"
                        aria-hidden="true"
                    />

                    {/* Drawer */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cart-title"
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-white border-l border-slate-100 z-[1001] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.1)]"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-8 border-b border-slate-50">
                            <div>
                                <h2 id="cart-title" className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                    Archive Bag
                                    <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-1 rounded-lg font-black">{cart.length} ITEMS</span>
                                </h2>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.22em] mt-1">Aetheria Fulfillment Layer</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-12 h-12 flex items-center justify-center bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-slate-500 hover:text-slate-900"
                                aria-label="Close cart"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-6">
                                    <div className="w-20 h-20 bg-slate-50 rounded-[32px] flex items-center justify-center text-slate-200">
                                        <ShoppingBag size={40} />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-bold text-slate-900">Archive is empty.</p>
                                        <p className="text-sm font-medium opacity-60 mt-1">No artifacts collected yet.</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="px-8 py-4 bg-slate-900 text-white rounded-[20px] text-xs font-bold uppercase tracking-widest hover:bg-primary-600 transition-all"
                                    >
                                        Browse Archive
                                    </button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <motion.div
                                        layout
                                        key={item._id}
                                        className="flex gap-6 group relative"
                                    >
                                        <div className="w-24 h-24 rounded-[24px] overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                        </div>
                                        <div className="flex-1 min-w-0 py-1">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-extrabold text-slate-900 truncate pr-4 text-lg italic uppercase tracking-tight">{item.name}</h3>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="p-1 text-slate-300 hover:text-rose-500 transition-all"
                                                    aria-label={`Remove ${item.name}`}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1">
                                                <ShieldCheck size={12} className="text-emerald-500" />
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Verified Protocol</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-6">
                                                <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-1 border border-slate-100">
                                                    <button
                                                        onClick={() => updateQty(item._id, item.qty - 1)}
                                                        className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg transition-all text-slate-400 hover:text-slate-900"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-xs font-black text-slate-900 w-4 text-center">{item.qty}</span>
                                                    <button
                                                        onClick={() => updateQty(item._id, item.qty + 1)}
                                                        className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg transition-all text-slate-400 hover:text-slate-900"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <p className="font-black text-slate-900 text-lg">
                                                    ${(item.price * item.qty).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-8 border-t border-slate-100 bg-slate-50/50 backdrop-blur-xl">
                                <div className="space-y-3 mb-8">
                                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <span>Infrastructure Fee</span>
                                        <span>$0.00</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <span>Grid Shipping</span>
                                        <span className="text-emerald-500">Included</span>
                                    </div>
                                    <div className="flex justify-between items-end pt-4 border-t border-slate-100">
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Settlement Total</p>
                                            <p className="text-3xl font-black text-slate-900">${cartTotal.toLocaleString()}</p>
                                        </div>
                                        <div className="text-[10px] font-black text-emerald-500 py-1 px-3 bg-emerald-50 rounded-lg border border-emerald-100 uppercase tracking-widest">
                                            Priority Optimized
                                        </div>
                                    </div>
                                </div>

                                <button
                                    className="w-full bg-slate-900 hover:bg-primary-600 text-white py-5 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all shadow-2xl shadow-black/10 group"
                                    onClick={handleCheckout}
                                >
                                    Initialize Settlement
                                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                </button>

                                <p className="text-center text-[8px] text-slate-400 mt-6 font-black uppercase tracking-[0.4em]">
                                    Secure Encrypted Transaction // Aetheria v4.0.2
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
