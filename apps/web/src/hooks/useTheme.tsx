'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Look } from '@/constants/looks';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    isDark: boolean;
    /** Which of the five looks is on. */
    look: Look;
    setLook: (look: Look) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({
    children,
    value,
}: {
    children: ReactNode;
    value: ThemeContextType;
}) {
    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextType {
    const ctx = useContext(ThemeContext);
    if (ctx == null) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return ctx;
}
