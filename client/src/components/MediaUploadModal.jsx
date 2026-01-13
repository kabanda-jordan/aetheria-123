import React, { useState } from 'react';
import { X, Upload, Loader, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MediaUploadModal = ({ isOpen, onClose, product, api, onSuccess }) => {
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleFileSelect = (e) => {
        const selectedFiles = Array.from(e.target.files);
        if (selectedFiles.length + files.length > 5) {
            setError('Maximum 5 files allowed');
            return;
        }
        setFiles(prev => [...prev, ...selectedFiles]);
        setError('');
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if (files.length === 0) {
            setError('Please select at least one file');
            return;
        }

        setUploading(true);
        setError('');
        setUploadProgress(0);

        try {
            // Step 1: Upload files
            const formData = new FormData();
            files.forEach(file => formData.append('images', file));

            setUploadProgress(30);

            const { data } = await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setUploadProgress(60);

            // Step 2: Update product with new images
            const currentImages = product.images || [];
            const newImages = [...currentImages, ...data.urls];

            await api.patch(`/products/${product.id || product._id}`, {
                images: newImages
            });

            setUploadProgress(100);
            setSuccess(true);

            setTimeout(() => {
                onSuccess();
                onClose();
                resetModal();
            }, 1500);

        } catch (err) {
            setError(err.response?.data?.message || 'Upload failed');
            setUploadProgress(0);
        } finally {
            setUploading(false);
        }
    };

    const resetModal = () => {
        setFiles([]);
        setError('');
        setSuccess(false);
        setUploadProgress(0);
    };

    const handleClose = () => {
        if (!uploading) {
            resetModal();
            onClose();
        }
    };

    if (!isOpen || !product) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-lg bg-surface-dark border border-border-dark rounded-3xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-8 border-b border-border-dark">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-black uppercase italic tracking-tight">Media Terminal</h2>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">
                                    Upload assets for: {product.name}
                                </p>
                            </div>
                            <button
                                onClick={handleClose}
                                disabled={uploading}
                                className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all disabled:opacity-50"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-8 space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
                            >
                                <AlertCircle size={16} />
                                {error}
                            </motion.div>
                        )}

                        {success && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
                            >
                                <CheckCircle2 size={16} />
                                Upload successful! Refreshing...
                            </motion.div>
                        )}

                        {/* Existing Images */}
                        {product.images && product.images.length > 0 && (
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
                                    Current Assets ({product.images.length})
                                </label>
                                <div className="grid grid-cols-4 gap-3">
                                    {product.images.map((url, i) => (
                                        <div key={i} className="relative">
                                            <img
                                                src={`http://localhost:5000${url}`}
                                                alt={`Current ${i + 1}`}
                                                className="w-full h-20 object-cover rounded-xl border border-border-dark"
                                            />
                                            <div className="absolute inset-0 bg-black/0 hover:bg-black/50 rounded-xl transition-all flex items-center justify-center">
                                                <span className="text-[10px] font-bold text-white opacity-0 hover:opacity-100">
                                                    #{i + 1}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* File Upload Area */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
                                New Upload ({files.length} selected)
                            </label>

                            <label className="block">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*,video/*"
                                    onChange={handleFileSelect}
                                    disabled={uploading}
                                    className="hidden"
                                />
                                <div className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${uploading
                                        ? 'border-border-dark bg-slate-800/30'
                                        : 'border-border-dark hover:border-primary-500/50 hover:bg-white/5'
                                    }`}>
                                    {uploading ? (
                                        <>
                                            <Loader className="animate-spin mx-auto mb-2 text-primary-500" size={24} />
                                            <p className="text-sm font-bold text-slate-400">
                                                Uploading... {uploadProgress}%
                                            </p>
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="mx-auto mb-2 text-slate-500" size={24} />
                                            <p className="text-sm font-bold text-slate-400">
                                                Click to select media files
                                            </p>
                                            <p className="text-xs text-slate-600 mt-1">
                                                Images & Videos • Max 5 files • JPG, PNG, MP4, MOV
                                            </p>
                                        </>
                                    )}
                                </div>
                            </label>

                            {/* Progress Bar */}
                            {uploading && (
                                <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${uploadProgress}%` }}
                                        transition={{ duration: 0.3 }}
                                        className="h-full bg-gradient-to-r from-primary-600 to-emerald-500"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Selected Files Preview */}
                        {files.length > 0 && !uploading && (
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
                                    Preview
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {files.map((file, i) => (
                                        <div key={i} className="relative group">
                                            <div className="w-full h-24 bg-slate-800 rounded-xl flex items-center justify-center overflow-hidden border border-border-dark">
                                                {file.type.startsWith('image/') ? (
                                                    <img
                                                        src={URL.createObjectURL(file)}
                                                        alt={file.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <Upload className="text-slate-600" size={20} />
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeFile(i)}
                                                className="absolute top-1 right-1 p-1 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X size={12} />
                                            </button>
                                            <p className="text-[10px] text-slate-600 mt-1 truncate font-bold">
                                                {file.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={uploading}
                                className="flex-1 py-3 bg-slate-800 border border-border-dark rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-700 transition-all disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleUpload}
                                disabled={uploading || files.length === 0}
                                className="flex-1 py-3 bg-primary-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-primary-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {uploading ? (
                                    <>
                                        <Loader className="animate-spin" size={16} />
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <Upload size={16} />
                                        Upload {files.length} {files.length === 1 ? 'File' : 'Files'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default MediaUploadModal;
