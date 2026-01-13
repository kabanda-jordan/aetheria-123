import React, { createContext, useState, useEffect, useContext, useMemo, useRef } from 'react';
import axios from 'axios';
import useLocalStorage from '../hooks/useLocalStorage';

const ShopContext = createContext();

// Create a stable axios instance
const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true, // Crucial for HttpOnly Cookies
    headers: {
        'Content-Type': 'application/json'
    }
});

export const ShopProvider = ({ children }) => {
    // Auth State
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [accessToken, setAccessToken] = useState(null);

    // Cart State
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useLocalStorage('aether_cart', []);
    const [searchQuery, setSearchQuery] = useState('');

    // --- Auth Logic ---

    // 1. Update Axios Header when token changes
    useEffect(() => {
        if (accessToken) {
            api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        } else {
            delete api.defaults.headers.common['Authorization'];
        }
    }, [accessToken]);

    // 2. Initialize Session (Silent Refresh)
    useEffect(() => {
        const initAuth = async () => {
            try {
                // Try to get a new access token via refresh cookie
                const { data } = await api.post('/auth/refresh');
                setAccessToken(data.accessToken);

                // Fetch User Profile
                // Note: We need to set the header manually here because the effect above 
                // might not have run yet for this immediate call if we strictly relied on state
                api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
                const userRes = await api.get('/auth/me');
                setUser(userRes.data);
            } catch (error) {
                // Silent fail - user is just guest
                console.log('Session check: Guest');
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    // 3. Axios Interceptor for 401 Auto-Refresh
    useEffect(() => {
        const responseInterceptor = api.interceptors.response.use(
            response => response,
            async (error) => {
                const originalRequest = error.config;

                // If 401 and not already retrying
                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;

                    try {
                        // Attempt refresh
                        const { data } = await api.post('/auth/refresh');
                        setAccessToken(data.accessToken);
                        api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
                        originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;

                        return api(originalRequest);
                    } catch (refreshError) {
                        // Refresh failed - Logout
                        setUser(null);
                        setAccessToken(null);
                        return Promise.reject(refreshError);
                    }
                }
                return Promise.reject(error);
            }
        );

        return () => {
            api.interceptors.response.eject(responseInterceptor);
        };
    }, []);

    // Auth Actions
    const login = async (email, password) => {
        try {
            const { data } = await api.post('/auth/login', { email, password });
            setAccessToken(data.accessToken);
            setUser(data.user);
            return data.user;
        } catch (error) {
            throw error.response?.data?.message || 'Login failed';
        }
    };

    const register = async (name, email, password) => {
        try {
            const { data } = await api.post('/auth/register', { name, email, password });
            setAccessToken(data.accessToken);
            setUser(data.user);
            return data.user;
        } catch (error) {
            throw error.response?.data?.message || 'Registration failed';
        }
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error', error);
        } finally {
            setUser(null);
            setAccessToken(null);
            setCart([]); // Optional: clear cart on logout
        }
    };

    // --- Product & Cart Logic ---

    // Fetch Products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        setCart(prev => {
            const exists = prev.find(x => x._id === product._id || x.id === product.id);
            const id = product._id || product.id;
            if (exists) {
                return prev.map(x => (x._id === id || x.id === id) ? { ...x, qty: x.qty + 1 } : x);
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(x => (x._id !== id && x.id !== id)));
    };

    const updateQty = (id, qty) => {
        setCart(prev => prev.map(x => (x._id === id || x.id === id) ? { ...x, qty: Math.max(1, qty) } : x));
    };

    // Derived State
    const cartTotal = useMemo(() =>
        cart.reduce((acc, item) => acc + item.price * item.qty, 0),
        [cart]);

    const cartCount = useMemo(() =>
        cart.reduce((acc, item) => acc + item.qty, 0),
        [cart]);

    const filteredProducts = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }, [products, searchQuery]);

    const value = {
        api, // Expose axios instance if needed
        userInfo: user, // Alias for compatibility
        user,
        accessToken,
        loading,

        login,
        register,
        logout,

        products: filteredProducts,
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        cartTotal,
        cartCount,
        searchQuery,
        setSearchQuery
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};

export const useShop = () => {
    const context = useContext(ShopContext);
    if (!context) {
        throw new Error('useShop must be used within a ShopProvider');
    }
    return context;
};
