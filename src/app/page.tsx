"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function HomePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    // Redirect based on role or to login if not authenticated
    if (!isAuthenticated || !user) {
      router.push("/auth/login");
      return;
    }

    // Role-based redirect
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
  }, [isAuthenticated, user, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}
