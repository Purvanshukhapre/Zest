import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('zest_user');
        const token = localStorage.getItem('zest_token');

        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            // Static admin credentials for testing
            if (email === 'admin@zest.com' && password === 'admin123') {
                const adminData = { 
                    userId: 'admin-001', 
                    role: 'ADMIN', 
                    name: 'Admin User' 
                };
                localStorage.setItem('zest_token', 'static-admin-token');
                localStorage.setItem('zest_user', JSON.stringify(adminData));
                setUser(adminData);
                return { success: true };
            }

            // Static organizer credentials for testing
            if (email === 'organizer@zest.com' && password === 'organizer123') {
                const organizerData = { 
                    userId: 'organizer-001', 
                    role: 'ORGANIZER', 
                    name: 'Organizer User' 
                };
                localStorage.setItem('zest_token', 'static-organizer-token');
                localStorage.setItem('zest_user', JSON.stringify(organizerData));
                setUser(organizerData);
                return { success: true };
            }

            // Static user credentials for testing
            if (email === 'user@zest.com' && password === 'user123') {
                const userData = { 
                    userId: 'user-001', 
                    role: 'USER', 
                    name: 'Regular User' 
                };
                localStorage.setItem('zest_token', 'static-user-token');
                localStorage.setItem('zest_user', JSON.stringify(userData));
                setUser(userData);
                return { success: true };
            }

            // Original API login (commented out for static testing)
            // const response = await apiClient.post('/auth/login', { email, password });
            // const { token, userId, role, name } = response.data;
            // const userData = { userId, role, name };
            // localStorage.setItem('zest_token', token);
            // localStorage.setItem('zest_user', JSON.stringify(userData));
            // setUser(userData);
            // return { success: true };

            return {
                success: false,
                message: 'Invalid credentials. Use: admin@zest.com / admin123'
            };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const register = async (name, email, password, role) => {
        try {
            const response = await apiClient.post('/auth/register', { name, email, password, role });
            const { token, userId, role: userRole } = response.data;

            const userData = { userId, role: userRole, name };
            localStorage.setItem('zest_token', token);
            localStorage.setItem('zest_user', JSON.stringify(userData));
            setUser(userData);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('zest_token');
        localStorage.removeItem('zest_user');
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAdmin: user?.role === 'ADMIN',
        isOrganizer: user?.role === 'ORGANIZER',
        isUser: user?.role === 'USER',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
