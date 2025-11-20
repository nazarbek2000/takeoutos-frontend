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
        if (!isAuthenticated) {
            router.push("/auth/login");
            return;
        }

        if (user?.role && !allowedRoles.includes(user.role)) {
            // Redirect based on user role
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

    if (!isAuthenticated || (user?.role && !allowedRoles.includes(user.role))) {
        return null;
    }

    return <>{children}</>;
}
