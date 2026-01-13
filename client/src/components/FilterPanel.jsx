import React from 'react';
import { X, Filter as FilterIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FilterPanel = ({ isOpen, onClose, filters, setFilters, onApply }) => {
    const handleChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleReset = () => {
        setFilters({
            category: '',
            minStock: '',
            maxStock: '',
            status: ''
        });
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[150] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: 100 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: 100 }}
                    className="relative w-full max-w-md bg-surface-dark border border-border-dark rounded-3xl shadow-2xl p-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary-500/10 rounded-xl">
                                <FilterIcon size={20} className="text-primary-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black uppercase italic tracking-tight">Filter Settings</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Refine node search</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Category Filter */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                Classification
                            </label>
                            <select
                                value={filters.category}
                                onChange={(e) => handleChange('category', e.target.value)}
                                className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                            >
                                <option value="">All Categories</option>
                                <option value="Hardware">Hardware</option>
                                <option value="Software">Software</option>
                                <option value="Infrastructure">Infrastructure</option>
                                <option value="Security">Security</option>
                                <option value="Design">Design</option>
                            </select>
                        </div>

                        {/* Stock Range */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                Stock Range
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={filters.minStock}
                                    onChange={(e) => handleChange('minStock', e.target.value)}
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                />
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={filters.maxStock}
                                    onChange={(e) => handleChange('maxStock', e.target.value)}
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                />
                            </div>
                        </div>

                        {/* Status Filter */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                Node Condition
                            </label>
                            <select
                                value={filters.status}
                                onChange={(e) => handleChange('status', e.target.value)}
                                className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                            >
                                <option value="">All Statuses</option>
                                <option value="Healthy">Healthy</option>
                                <option value="Warning">Warning</option>
                                <option value="Critical">Critical</option>
                            </select>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={handleReset}
                                className="flex-1 py-3 bg-slate-800 border border-border-dark rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-700 transition-all"
                            >
                                Reset
                            </button>
                            <button
                                onClick={() => {
                                    onApply();
                                    onClose();
                                }}
                                className="flex-1 py-3 bg-primary-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-primary-500 transition-all"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default FilterPanel;
