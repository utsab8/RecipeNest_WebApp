import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('recipenest_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock authentication - in production, this would call your backend API
        if (email && password) {
            const userData = {
                id: 1,
                name: 'Chef Demo User',
                email: email,
                specialty: 'International Cuisine',
                bio: 'Passionate chef sharing delicious recipes',
                experience: '10 years',
                image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&h=400&fit=crop',
                social: {
                    instagram: '',
                    facebook: '',
                    twitter: '',
                    email: email
                }
            };

            setUser(userData);
            localStorage.setItem('recipenest_user', JSON.stringify(userData));
            return { success: true };
        }


        return { success: false, error: 'Invalid credentials' };
    };

    const register = (name, email, password) => {
        // Mock registration - in production, this would call your backend API
        if (name && email && password) {
            const userData = {
                id: Date.now(), // Generate a unique ID
                name: name,
                email: email,
                specialty: 'New Chef',
                bio: 'Passionate about cooking.',
                experience: 'Just started',
                image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop', // Default avatar
                social: {
                    instagram: '',
                    facebook: '',
                    twitter: '',
                    email: email
                }
            };

            setUser(userData);
            localStorage.setItem('recipenest_user', JSON.stringify(userData));
            return { success: true };
        }
        return { success: false, error: 'Registration failed. Please check your details.' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('recipenest_user');
    };

    const updateProfile = (profileData) => {
        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem('recipenest_user', JSON.stringify(updatedUser));
    };

    const value = {
        user,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
