'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContextType } from '@/types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const login = () => {
        setLoading(true);
        localStorage.setItem('isAuthenticated', 'true');
        router.push('/');
        setLoading(false);
    };

    const logout = () => {
        setLoading(true);
        localStorage.removeItem('isAuthenticated');
        router.push('/auth/login');
        setLoading(false);
    };

    return (
        <AuthContext.Provider value={{ login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
