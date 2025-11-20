"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

type UserRole = "restaurant-admin" | "super-admin" | "staff";

interface User {
    email: string;
    name: string;
    role: UserRole;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    hydrated: boolean;
    login: (email: string, password: string, role: UserRole) => void;
    logout: () => void;
    setUserRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [hydrated, setHydrated] = useState(false);
    const router = useRouter();

    // Initialize auth state from localStorage BEFORE first render
    useEffect(() => {
        // Load from localStorage synchronously
        const storedUser = localStorage.getItem("user");
        const storedRole = localStorage.getItem("role");

        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                // If role exists in localStorage but not in user object, update it
                if (storedRole && parsedUser.role !== storedRole) {
                    parsedUser.role = storedRole;
                }
                setUser(parsedUser);
            } catch (error) {
                console.error("Failed to parse user from localStorage:", error);
                localStorage.removeItem("user");
                localStorage.removeItem("role");
            }
        }

        // Mark as hydrated
        setHydrated(true);
    }, []);

    const login = (email: string, password: string, role: UserRole) => {
        const newUser: User = {
            email,
            name: email.split("@")[0],
            role,
        };

        setUser(newUser);
        localStorage.setItem("user", JSON.stringify(newUser));
        localStorage.setItem("role", role);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        router.push("/auth/login");
    };

    const setUserRole = (role: UserRole) => {
        if (user) {
            const updatedUser = { ...user, role };
            setUser(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));
            localStorage.setItem("role", role);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                hydrated,
                login,
                logout,
                setUserRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
