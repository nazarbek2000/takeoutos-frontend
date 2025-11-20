"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const { user, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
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
    }, [isAuthenticated, user, allowedRoles, router]);

    // Don't render if not authenticated or wrong role
    if (!isAuthenticated || !user || (user.role && !allowedRoles.includes(user.role))) {
        return null;
    }

    return <>{children}</>;
}
