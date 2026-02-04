import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';

type AppContextType = {
    theme: typeof colors;
    isLoading: boolean;
    user: any | null;
    login: (userData: any) => void;
    logout: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const colorScheme = useColorScheme();
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState<any | null>(null);

    // In the future, we can load persisted user data here
    useEffect(() => {
        // Check for stored token/user
    }, []);

    const login = (userData: any) => {
        setUser(userData);
        // Persist user data
    };

    const logout = () => {
        setUser(null);
        // Clear persisted data
    };

    const value = {
        theme: colors, // We can implement dark mode logic here later
        isLoading,
        user,
        login,
        logout,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
