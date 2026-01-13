import React, { useState } from 'react';
import { X, Upload, Loader, ImagePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductModal = ({ isOpen, onClose, onSuccess, api }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        brand: '',
        category: '',
        countInStock: '',
        sku: ''
    });
    const [images, setImages] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        setUploading(true);
        setError('');

        try {
            const formData = new FormData();
            files.forEach(file => formData.append('images', file));

            const { data } = await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setImages(prev => [...prev, ...data.urls]);
        } catch (err) {
            setError(err.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            await api.post('/products', {
                ...formData,
                images,
                price: parseFloat(formData.price),
                countInStock: parseInt(formData.countInStock)
            });

            onSuccess();
            resetForm();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create product');
        } finally {
            setSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            price: '',
            description: '',
            brand: '',
            category: '',
            countInStock: '',
            sku: ''
        });
        setImages([]);
        setError('');
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl bg-surface-dark border border-border-dark rounded-3xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-8 border-b border-border-dark flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-black uppercase italic tracking-tight">Deploy New Node</h2>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Secure Product Registration</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                        {error && (
                            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-3 rounded-2xl text-sm font-bold">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Node Label
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                    placeholder="Enter product name"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Unit Price ($)
                                </label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                    step="0.01"
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Brand Origin
                                </label>
                                <input
                                    type="text"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                    placeholder="e.g., Aetheria Labs"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Classification
                                </label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                >
                                    <option value="">Select Category</option>
                                    <option value="Hardware">Hardware</option>
                                    <option value="Software">Software</option>
                                    <option value="Infrastructure">Infrastructure</option>
                                    <option value="Security">Security</option>
                                    <option value="Design">Design</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Stock Units
                                </label>
                                <input
                                    type="number"
                                    name="countInStock"
                                    value={formData.countInStock}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                    placeholder="0"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    SKU (Optional)
                                </label>
                                <input
                                    type="text"
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleChange}
                                    className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all"
                                    placeholder="Auto-generated"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows={3}
                                className="w-full bg-background-dark border border-border-dark rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary-500/50 transition-all resize-none"
                                placeholder="Enter product description..."
                            />
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                Media Assets
                            </label>
                            <div className="space-y-4">
                                <label className="block">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*,video/*"
                                        onChange={handleFileSelect}
                                        disabled={uploading}
                                        className="hidden"
                                    />
                                    <div className="border-2 border-dashed border-border-dark rounded-2xl p-8 text-center cursor-pointer hover:border-primary-500/50 transition-all">
                                        {uploading ? (
                                            <Loader className="animate-spin mx-auto mb-2 text-primary-500" size={24} />
                                        ) : (
                                            <Upload className="mx-auto mb-2 text-slate-500" size={24} />
                                        )}
                                        <p className="text-sm font-bold text-slate-400">
                                            {uploading ? 'Uploading...' : 'Click to upload images/videos'}
                                        </p>
                                        <p className="text-xs text-slate-600 mt-1">JPG, PNG, WebP, MP4, MOV (Max 5 files)</p>
                                    </div>
                                </label>

                                {images.length > 0 && (
                                    <div className="grid grid-cols-3 gap-4">
                                        {images.map((url, i) => (
                                            <div key={i} className="relative group">
                                                <img
                                                    src={`http://localhost:5000${url}`}
                                                    alt={`Upload ${i + 1}`}
                                                    className="w-full h-24 object-cover rounded-xl border border-border-dark"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(i)}
                                                    className="absolute top-2 right-2 p-1 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={submitting}
                                className="flex-1 py-3 bg-slate-800 border border-border-dark rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-700 transition-all disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={submitting || uploading}
                                className="flex-1 py-3 bg-primary-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-primary-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {submitting ? (
                                    <>
                                        <Loader className="animate-spin" size={16} />
                                        Deploying...
                                    </>
                                ) : (
                                    'Deploy Node'
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProductModal;
