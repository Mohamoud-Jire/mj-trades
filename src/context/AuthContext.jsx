import React, { createContext, useContext, useState, useMemo } from 'react';
import { useUsers } from './UserContext';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const { users } = useUsers();
    const [currentUserId, setCurrentUserId] = useState(null);

    const currentUser = useMemo(() => {
        if (!currentUserId) return null;
        return users.find(u => u.id === currentUserId) || null;
    }, [currentUserId, users]);

    const login = (user) => {
        setCurrentUserId(user.id);
    };

    const logout = () => {
        setCurrentUserId(null);
    };

    const value = {
        currentUser,
        login,
        logout,
        isAuthenticated: !!currentUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
