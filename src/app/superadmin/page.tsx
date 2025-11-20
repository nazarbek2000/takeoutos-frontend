"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Building2, TrendingUp, Users, DollarSign } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const stats = [
    {
        title: "Total Branches",
        value: "12",
        change: "+2 this month",
        icon: Building2,
    },
    {
        title: "Total Revenue",
        value: "$145,234",
        change: "+18.2%",
        icon: DollarSign,
    },
    {
        title: "Active Users",
        value: "1,234",
        change: "+12.5%",
        icon: Users,
    },
    {
        title: "Growth Rate",
        value: "23.5%",
        change: "+5.2%",
        icon: TrendingUp,
    },
];

const branches = [
    { name: "Downtown Branch", revenue: "$45,234", orders: 456, status: "active" },
    { name: "Airport Location", revenue: "$38,123", orders: 389, status: "active" },
    { name: "Mall Branch", revenue: "$32,456", orders: 312, status: "active" },
    { name: "Suburb Location", revenue: "$29,421", orders: 287, status: "maintenance" },
];

export default function SuperAdminPage() {
    return (
        <ProtectedRoute allowedRoles={["super-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Super Admin Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Manage all your restaurant locations from one place
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={stat.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">
                                                {stat.title}
                                            </CardTitle>
                                            <Icon className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{stat.value}</div>
                                            <p className="text-xs text-muted-foreground">
                                                {stat.change}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Branch Performance</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {branches.map((branch) => (
                                        <div
                                            key={branch.name}
                                            className="flex items-center justify-between rounded-lg border border-border/40 p-4"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                                    <Building2 className="h-6 w-6 text-primary" />
                                                </div>
                                                <div>
                                                    <div className="font-semibold">{branch.name}</div>
                                                    <div className="text-sm text-muted-foreground">
                                                        {branch.orders} orders today
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-right">
                                                    <div className="font-semibold">{branch.revenue}</div>
                                                    <div className="text-sm text-muted-foreground">
                                                        Today&apos;s revenue
                                                    </div>
                                                </div>
                                                <Badge
                                                    variant={
                                                        branch.status === "active" ? "default" : "secondary"
                                                    }
                                                >
                                                    {branch.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </DashboardLayout>
        </ProtectedRoute>
    );
}
