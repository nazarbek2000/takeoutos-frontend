"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const metrics = [
    {
        title: "Total Revenue",
        value: "$145,234",
        change: "+18.2%",
        trend: "up",
        icon: DollarSign,
    },
    {
        title: "Total Orders",
        value: "3,456",
        change: "+12.5%",
        trend: "up",
        icon: ShoppingBag,
    },
    {
        title: "Average Order Value",
        value: "$42.05",
        change: "+5.3%",
        trend: "up",
        icon: TrendingUp,
    },
    {
        title: "Customer Retention",
        value: "68%",
        change: "-2.1%",
        trend: "down",
        icon: TrendingDown,
    },
];

const branchPerformance = [
    { name: "Downtown Branch", revenue: "$45,234", growth: "+22%" },
    { name: "Airport Location", revenue: "$38,123", growth: "+18%" },
    { name: "Mall Branch", revenue: "$32,456", growth: "+15%" },
    { name: "Suburb Location", revenue: "$29,421", growth: "+12%" },
];

export default function AnalyticsPage() {
    return (
        <ProtectedRoute allowedRoles={["super-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
                        <p className="text-muted-foreground">
                            Detailed performance metrics across all branches
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {metrics.map((metric, index) => {
                            const Icon = metric.icon;
                            return (
                                <motion.div
                                    key={metric.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">
                                                {metric.title}
                                            </CardTitle>
                                            <Icon className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{metric.value}</div>
                                            <div className="flex items-center gap-1 text-xs">
                                                {metric.trend === "up" ? (
                                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                                ) : (
                                                    <TrendingDown className="h-3 w-3 text-red-600" />
                                                )}
                                                <span
                                                    className={
                                                        metric.trend === "up"
                                                            ? "text-green-600"
                                                            : "text-red-600"
                                                    }
                                                >
                                                    {metric.change}
                                                </span>
                                                <span className="text-muted-foreground">from last month</span>
                                            </div>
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
                                <CardTitle>Branch Performance Comparison</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {branchPerformance.map((branch, index) => (
                                        <div
                                            key={branch.name}
                                            className="flex items-center justify-between rounded-lg border border-border/40 p-4"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <div className="font-semibold">{branch.name}</div>
                                                    <div className="text-sm text-muted-foreground">
                                                        This month
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="text-right">
                                                    <div className="font-semibold">{branch.revenue}</div>
                                                    <div className="text-sm text-muted-foreground">
                                                        Revenue
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1 text-green-600">
                                                    <TrendingUp className="h-4 w-4" />
                                                    <span className="font-semibold">{branch.growth}</span>
                                                </div>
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
