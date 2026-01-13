import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import ProductModal from '../components/ProductModal';
import FilterPanel from '../components/FilterPanel';
import MediaUploadModal from '../components/MediaUploadModal';
import {
    LayoutDashboard,
    PieChart,
    BarChart3,
    Users,
    Settings,
    Bell,
    Search,
    Globe,
    Zap,
    Activity,
    Package,
    AlertCircle,
    CheckCircle2,
    TrendingUp,
    MoreVertical,
    Download,
    ExternalLink
} from 'lucide-react';

const DashboardPage = () => {
    const { products: shopProducts, userInfo, api } = useShop();

    // Modal & Panel States
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
    const [isMediaUploadOpen, setIsMediaUploadOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Search & Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        category: '',
        minStock: '',
        maxStock: '',
        status: ''
    });

    // Time Period State
    const [timePeriod, setTimePeriod] = useState('LIVE');

    // Data States
    const [analytics, setAnalytics] = useState({
        totalProducts: '0',
        activeStatus: '0',
        stockAlerts: 0,
        dailyRevenue: '$0'
    });
    const [activityLogs, setActivityLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const kpis = [
        { label: 'Total Products', value: analytics.totalProducts, trend: '+12%', icon: Package, color: 'text-primary-400' },
        { label: 'Active Status', value: analytics.activeStatus, trend: '+2.4%', icon: CheckCircle2, color: 'text-emerald-400' },
        { label: 'Stock Alerts', value: analytics.stockAlerts.toString(), trend: '-10%', icon: AlertCircle, color: 'text-rose-400' },
        { label: 'Daily Revenue', value: analytics.dailyRevenue, trend: '+18%', icon: TrendingUp, color: 'text-amber-400' },
    ];

    useEffect(() => {
        fetchDashboardData();
    }, [api, userInfo, timePeriod]);

    const fetchDashboardData = async () => {
        if (!userInfo) return;

        try {
            const [analyticsRes, activityRes] = await Promise.all([
                api.get('/analytics/overview', { params: { period: timePeriod } }),
                api.get('/activity')
            ]);
            setAnalytics(analyticsRes.data);
            setActivityLogs(activityRes.data);
        } catch (error) {
            console.error("Dashboard error:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleProductCreated = () => {
        fetchDashboardData();
        window.location.reload(); // Refresh products
    };

    const handleApplyFilters = () => {
        // Filters are applied in the filteredProducts computed value
    };

    const handleDelete = async (id) => {
        if (window.confirm('Archive this node permanently?')) {
            try {
                await api.delete(`/products/${id}`);
                window.location.reload();
            } catch (error) {
                alert(error.response?.data?.message || 'Delete failed');
            }
        }
    };

    const handleExportCSV = () => {
        const csvContent = [
            ['Timestamp', 'User', 'Action', 'Entity Type', 'Entity ID'],
            ...activityLogs.map(log => [
                new Date(log.timestamp).toISOString(),
                log.user?.name || 'System',
                log.action,
                log.entityType,
                log.entityId
            ])
        ].map(row => row.join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `activity-log-${Date.now()}.csv`;
        a.click();
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Healthy': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'Warning': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            case 'Critical': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
            default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
        }
    };

    // Filter products based on search and filters
    const filteredProducts = shopProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = !filters.category || product.category === filters.category;
        const matchesStatus = !filters.status || (product.status || 'Healthy') === filters.status;

        const stock = product.countInStock || product.stock || 0;
        const matchesMinStock = !filters.minStock || stock >= parseInt(filters.minStock);
        const matchesMaxStock = !filters.maxStock || stock <= parseInt(filters.maxStock);

        return matchesSearch && matchesCategory && matchesStatus && matchesMinStock && matchesMaxStock;
    });

    const sidebarLinks = [
        { icon: LayoutDashboard, label: 'Overview', active: true, url: '#' },
        { icon: Package, label: 'Documentation', url: 'https://docs.aetheria.com' },
        { icon: Activity, label: 'System Status', url: 'https://status.vercel.com' },
        { icon: PieChart, label: 'Analytics Hub', url: 'https://wayup.in' },
        { icon: Users, label: 'Enterprise Network', url: 'https://linear.app' },
        { icon: Globe, label: 'Global Node View', url: 'https://github.com' },
    ];

    return (
        <div className="flex h-screen bg-background-dark text-slate-100 font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-20 lg:w-64 bg-surface-dark border-r border-border-dark flex flex-col py-8 z-30 transition-all">
                <div className="px-6 mb-12 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Zap size={22} fill="currentColor" />
                    </div>
                    <span className="text-xl font-black uppercase tracking-tight italic hidden lg:block">Aetheria</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {sidebarLinks.map((item, idx) => (
                        <a
                            key={idx}
                            href={item.url}
                            target={item.url !== '#' ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className={`flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer transition-all ${item.active ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                                }`}
                        >
                            <item.icon size={22} />
                            <div className="flex items-center justify-between w-full lg:block">
                                <span className="font-bold text-sm hidden lg:block">{item.label}</span>
                                {item.url !== '#' && <ExternalLink size={12} className="hidden lg:block opacity-30" />}
                            </div>
                        </a>
                    ))}
                </nav>

                <div className="px-4 mt-auto">
                    <div className="p-4 bg-background-dark/50 border border-border-dark rounded-3xl hidden lg:block">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Nominal</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed mb-4">You are using the Enterprise tier. Node v4.0.2</p>
                        <button className="w-full py-2 bg-slate-800 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-slate-700 transition-colors">Upgrade Access</button>
                    </div>
                    <div className="flex items-center gap-4 px-4 py-3 mt-4 text-slate-500 hover:text-slate-300 cursor-pointer transition-all">
                        <Settings size={22} />
                        <span className="font-bold text-sm hidden lg:block">Architecture Settings</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Header */}
                <header className="h-24 bg-surface-dark/50 backdrop-blur-xl border-b border-border-dark flex items-center justify-between px-8 z-20">
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-black tracking-tighter uppercase italic">Control Terminal</h1>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Global Ecosystem Infrastructure</p>
                    </div>

                    <div className="flex-1 max-w-xl mx-12 relative hidden md:block">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search network nodes..."
                            className="w-full bg-background-dark border border-border-dark rounded-2xl py-3 pl-14 pr-12 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500/50 transition-all outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 bg-background-dark border border-border-dark px-4 py-2 rounded-2xl">
                            <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center">
                                <Activity size={16} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-tighter text-slate-500">Node Cluster</span>
                                <span className="text-xs font-bold text-emerald-400">Nominal</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-slate-500">
                            <div className="relative cursor-pointer hover:text-slate-300 transition-colors">
                                <Bell size={22} />
                                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-surface-dark" />
                            </div>
                            <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-border-dark p-1 cursor-pointer">
                                <img src={`https://ui-avatars.com/api/?name=${userInfo?.name || 'User'}&background=0f172a&color=fff`} className="w-full h-full rounded-xl" alt="avatar" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard View */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-8">
                    {/* KPI Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {kpis.map((kpi, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="stat-card"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 bg-slate-800/50 rounded-2xl ${kpi.color}`}>
                                        <kpi.icon size={24} />
                                    </div>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-lg ${kpi.trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                        {kpi.trend}
                                    </span>
                                </div>
                                <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest">{kpi.label}</h3>
                                <div className="text-3xl font-black mt-1 gradient-text">{kpi.value}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-12 lg:col-span-8 glass-card p-8">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tight">Active Bandwidth</h3>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Simulated transmission volume</p>
                                </div>
                                <div className="flex gap-2">
                                    {['LIVE', '7D', '30D'].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTimePeriod(t)}
                                            className={`px-4 py-1.5 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${t === timePeriod ? 'bg-primary-600 text-white' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="h-64 relative">
                                <svg viewBox="0 0 800 200" className="w-full h-full overflow-visible">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                                            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M 0 150 Q 100 120 200 160 T 400 80 T 600 140 T 800 40 L 800 200 L 0 200 Z"
                                        fill="url(#chartGradient)"
                                    />
                                    <path
                                        d="M 0 150 Q 100 120 200 160 T 400 80 T 600 140 T 800 40"
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                    {[...Array(10)].map((_, i) => (
                                        <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="200" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                                    ))}
                                </svg>
                            </div>
                        </div>

                        <div className="col-span-12 lg:col-span-4 glass-card p-8">
                            <h3 className="text-xl font-black uppercase italic tracking-tight mb-8">Node Allocations</h3>
                            <div className="space-y-6">
                                {[
                                    { label: 'Compute Core', value: 78, color: 'bg-primary-500' },
                                    { label: 'Data Mesh', value: 42, color: 'bg-emerald-500' },
                                    { label: 'Network Ingress', value: 91, color: 'bg-amber-500' },
                                    { label: 'Cryptography', value: 15, color: 'bg-rose-500' },
                                ].map((item, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                                            <span className="text-slate-500">{item.label}</span>
                                            <span className="text-slate-300">{item.value}%</span>
                                        </div>
                                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.value}%` }}
                                                className={`h-full ${item.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity & Quick Actions */}
                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-12 lg:col-span-8 glass-card overflow-hidden">
                            <div className="p-8 border-b border-border-dark flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tight">Ecosystem Inventory</h3>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Live retrieval from Node Database</p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setIsFilterPanelOpen(true)}
                                        className="px-6 py-2.5 bg-slate-800 border border-border-dark rounded-xl text-xs font-black uppercase tracking-widest hover:border-slate-600 transition-all"
                                    >
                                        Filter Settings
                                    </button>
                                    <button
                                        onClick={() => setIsProductModalOpen(true)}
                                        className="btn-premium btn-primary px-6 py-2.5 text-xs uppercase tracking-widest"
                                    >
                                        Secure Deploy
                                    </button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-800/30 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                        <tr>
                                            <th className="px-8 py-5">Node Hash</th>
                                            <th className="px-8 py-5">Label</th>
                                            <th className="px-8 py-5">Group</th>
                                            <th className="px-8 py-5">Intensity</th>
                                            <th className="px-8 py-5">Condition</th>
                                            <th className="px-8 py-5 text-right">Control</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border-dark">
                                        {filteredProducts.map((prd, i) => (
                                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                                                <td className="px-8 py-6 font-mono text-[10px] text-slate-400">#{(prd.sku || prd.id).slice(0, 8)}</td>
                                                <td className="px-8 py-6">
                                                    <div className="font-bold text-slate-200">{prd.name}</div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{prd.category}</span>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${prd.countInStock === 0 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                                                        <span className="font-bold">{prd.countInStock || prd.stock || 0}</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(prd.status || 'Healthy')}`}>
                                                        {prd.status || 'Healthy'}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => {
                                                                setSelectedProduct(prd);
                                                                setIsMediaUploadOpen(true);
                                                            }}
                                                            className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white"
                                                            title="Upload Media"
                                                        >
                                                            <Download size={14} className="rotate-180" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(prd.id || prd._id)}
                                                            className="p-2 bg-rose-500/10 rounded-lg text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                                                            title="Archive Node"
                                                        >
                                                            <AlertCircle size={14} />
                                                        </button>
                                                        <button className="p-2 text-slate-600 hover:text-slate-300">
                                                            <MoreVertical size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {filteredProducts.length === 0 && (
                                    <div className="p-20 text-center">
                                        <p className="text-slate-500 font-black uppercase tracking-widest italic">No nodes match your current filters.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Activity Log */}
                        <div className="col-span-12 lg:col-span-4 glass-card p-8">
                            <h3 className="text-xl font-black uppercase italic tracking-tight mb-8">System Audit Trail</h3>
                            <div className="space-y-8">
                                {activityLogs.map((log, i) => (
                                    <div key={i} className="flex gap-4 group cursor-pointer">
                                        <div className="shrink-0 w-10 h-10 rounded-xl bg-primary-500/10 text-primary-500 flex items-center justify-center">
                                            <Zap size={16} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-primary-400 transition-colors">
                                                    {log.user?.name || 'System'}
                                                </span>
                                                <span className="text-[10px] font-bold text-slate-600">
                                                    {new Date(log.timestamp).toLocaleTimeString()}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase tracking-widest">
                                                {log.action} <span className="text-slate-300">{log.entityType}</span>
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                {activityLogs.length === 0 && (
                                    <p className="text-[10px] text-slate-600 font-bold uppercase text-center">No recent entries</p>
                                )}
                            </div>
                            <button
                                onClick={handleExportCSV}
                                className="w-full mt-10 py-3 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                Download Full Archive
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Modals */}
            <ProductModal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                onSuccess={handleProductCreated}
                api={api}
            />

            <FilterPanel
                isOpen={isFilterPanelOpen}
                onClose={() => setIsFilterPanelOpen(false)}
                filters={filters}
                setFilters={setFilters}
                onApply={handleApplyFilters}
            />

            <MediaUploadModal
                isOpen={isMediaUploadOpen}
                onClose={() => {
                    setIsMediaUploadOpen(false);
                    setSelectedProduct(null);
                }}
                product={selectedProduct}
                api={api}
                onSuccess={handleProductCreated}
            />
        </div>
    );
};

export default DashboardPage;

