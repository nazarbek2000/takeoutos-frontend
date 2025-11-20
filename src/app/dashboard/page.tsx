"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { TrendingUp, DollarSign, ShoppingBag, Clock } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const stats = [
    {
        title: "Total Revenue",
        value: "$12,345",
        change: "+12.5%",
        icon: DollarSign,
    },
    {
        title: "Orders Today",
        value: "48",
        change: "+8.2%",
        icon: ShoppingBag,
    },
    {
        title: "Active Tables",
        value: "12",
        change: "+2",
        icon: TrendingUp,
    },
    {
        title: "Avg. Wait Time",
        value: "18 min",
        change: "-3 min",
        icon: Clock,
    },
];

const recentOrders = [
    { id: "#1234", table: "Table 5", items: "2x Pizza, 1x Salad", total: "$45.50", status: "preparing" },
    { id: "#1235", table: "Table 12", items: "3x Burger, 2x Fries", total: "$38.20", status: "ready" },
    { id: "#1236", table: "Table 3", items: "1x Steak, 1x Wine", total: "$65.00", status: "delivered" },
];

const popularItems = [
    { name: "Margherita Pizza", orders: 24, revenue: "$288" },
    { name: "Caesar Salad", orders: 18, revenue: "$162" },
    { name: "Pasta Carbonara", orders: 15, revenue: "$225" },
];

export default function DashboardPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">
                            Welcome back! Here&apos;s what&apos;s happening today.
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
                                            <p className="text-xs text-green-600">{stat.change}</p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>Recent Orders</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="flex items-center justify-between rounded-lg border border-border/40 p-3"
                                            >
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold">{order.id}</span>
                                                        <span className="text-sm text-muted-foreground">
                                                            {order.table}
                                                        </span>
                                                    </div>
                                                    <div className="text-sm text-muted-foreground">
                                                        {order.items}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-semibold">{order.total}</span>
                                                    <Badge
                                                        variant={
                                                            order.status === "delivered"
                                                                ? "default"
                                                                : "secondary"
                                                        }
                                                    >
                                                        {order.status}
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                        >
                            <Card>
                                <CardHeader>
                                    <CardTitle>Popular Items</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {popularItems.map((item, index) => (
                                            <div
                                                key={item.name}
                                                className="flex items-center justify-between"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">
                                                        {index + 1}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{item.name}</div>
                                                        <div className="text-sm text-muted-foreground">
                                                            {item.orders} orders
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="font-semibold">{item.revenue}</div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </DashboardLayout>
        </ProtectedRoute>
    );
}
