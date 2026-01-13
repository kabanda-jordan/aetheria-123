import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Loader } from 'lucide-react';

const ProtectedRoute = ({ children, roles = [] }) => {
    const { user, loading } = useShop();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-background-dark flex flex-col items-center justify-center gap-4">
                <Loader className="w-12 h-12 text-primary-500 animate-spin" />
                <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Verifying Identity...</p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/auth" state={{ from: location }} replace />;
    }

    if (roles.length > 0 && !roles.includes(user.role)) {
        return <Navigate to="/" replace />; // Or forbidden page
    }

    return children;
};

export default ProtectedRoute;
