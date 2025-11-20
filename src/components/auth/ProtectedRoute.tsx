"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

type UserRole = "restaurant-admin" | "super-admin" | "staff";

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const { user, isAuthenticated, hydrated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Wait for hydration to complete before checking auth
        if (!hydrated) {
            return;
        }

        // Not authenticated - redirect to login
        if (!isAuthenticated || !user) {
            router.push("/auth/login");
            return;
        }

        // Check if user's role is allowed
        if (user.role && !allowedRoles.includes(user.role)) {
            // Redirect to appropriate home page based on role
            switch (user.role) {
                case "restaurant-admin":
                    router.push("/dashboard");
                    break;
                case "super-admin":
                    router.push("/superadmin");
                    break;
                case "staff":
                    router.push("/kitchen");
                    break;
                default:
                    router.push("/auth/login");
            }
        }
    }, [hydrated, isAuthenticated, user, allowedRoles, router]);

    // Show loading while hydrating
    if (!hydrated) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    // Don't render if not authenticated or wrong role
    if (!isAuthenticated || !user || (user.role && !allowedRoles.includes(user.role))) {
        return null;
    }

    return <>{children}</>;
}
