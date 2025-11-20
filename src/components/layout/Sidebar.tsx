"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    ChefHat,
    ShoppingBag,
    UtensilsCrossed,
    Package,
    Users,
    MessageSquare,
    Settings,
    Building2,
    BarChart3,
    LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/ui/Logo";

const restaurantAdminItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Orders",
        href: "/orders",
        icon: ShoppingBag,
    },
    {
        title: "Menu",
        href: "/menu",
        icon: UtensilsCrossed,
    },
    {
        title: "Inventory",
        href: "/inventory",
        icon: Package,
    },
    {
        title: "Staff",
        href: "/staff",
        icon: Users,
    },
    {
        title: "Feedback",
        href: "/feedback",
        icon: MessageSquare,
    },
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
    },
];

const superadminItems = [
    {
        title: "Super Admin",
        href: "/superadmin",
        icon: LayoutDashboard,
    },
    {
        title: "Branches",
        href: "/superadmin/branches",
        icon: Building2,
    },
    {
        title: "Analytics",
        href: "/superadmin/analytics",
        icon: BarChart3,
    },
    {
        title: "Settings",
        href: "/superadmin/settings",
        icon: Settings,
    },
];

const kitchenItems = [
    {
        title: "Kitchen",
        href: "/kitchen",
        icon: ChefHat,
    },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    // Determine which navigation items to show based on role
    const getNavigationItems = () => {
        switch (user?.role) {
            case "restaurant-admin":
                return restaurantAdminItems;
            case "super-admin":
                return superadminItems;
            case "staff":
                return kitchenItems;
            default:
                return [];
        }
    };

    // Determine home page based on role
    const getHomePage = () => {
        switch (user?.role) {
            case "restaurant-admin":
                return "/dashboard";
            case "super-admin":
                return "/superadmin";
            case "staff":
                return "/kitchen";
            default:
                return "/dashboard";
        }
    };

    const navigationItems = getNavigationItems();
    const homePage = getHomePage();

    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        >
            <div className="flex h-16 items-center border-b border-border/40 px-6">
                <Link href={homePage} className="flex items-center gap-3">
                    <AppLogo width={32} height={32} className="rounded-md" />
                    <span className="text-lg font-semibold tracking-tight">
                        ChefOS
                    </span>
                </Link>
            </div>

            <ScrollArea className="h-[calc(100vh-4rem)] px-3 py-4">
                <div className="space-y-1">
                    {navigationItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link key={item.href} href={item.href}>
                                <motion.div
                                    whileHover={{ x: 4 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={cn(
                                        "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                        isActive
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="sidebar-active"
                                            className="absolute inset-0 rounded-lg bg-primary/10"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <Icon className="relative h-4 w-4 shrink-0" />
                                    <span className="relative">{item.title}</span>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                <Separator className="my-4" />

                <div className="space-y-1">
                    <Link href="/settings">
                        <motion.div
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            className={cn(
                                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                pathname === "/settings"
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                        >
                            <Settings className="relative h-4 w-4 shrink-0" />
                            <span className="relative">Settings</span>
                        </motion.div>
                    </Link>

                    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start gap-3 px-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            onClick={logout}
                        >
                            <LogOut className="h-4 w-4 shrink-0" />
                            <span>Logout</span>
                        </Button>
                    </motion.div>
                </div>
            </ScrollArea>
        </motion.aside>
    );
}
