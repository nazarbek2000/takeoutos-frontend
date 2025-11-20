"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle2, AlertCircle, TrendingUp } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useKitchenStore } from "@/stores/kitchen-store";
import { KitchenOrder, calculateWaitTime } from "@/lib/kitchen-db";
import { cn } from "@/lib/utils";

function OrderCard({ order }: { order: KitchenOrder }) {
    const updateStatus = useKitchenStore((state) => state.updateStatus);
    const [isUpdating, setIsUpdating] = useState(false);
    const waitTime = calculateWaitTime(order);

    const handleStatusUpdate = async () => {
        setIsUpdating(true);

        let newStatus: "preparing" | "ready" | "completed" = "preparing";
        if (order.status === "new") newStatus = "preparing";
        else if (order.status === "preparing") newStatus = "ready";
        else if (order.status === "ready") newStatus = "completed";

        await updateStatus(order.id, newStatus);
        setIsUpdating(false);
    };

    // Time-based color indicators
    const getCardColor = () => {
        if (order.status === "ready") return "border-green-500/40 bg-green-500/5";
        if (order.priority === "urgent") return "border-red-500/40 bg-red-500/5";
        if (waitTime >= 20) return "border-red-500/40 bg-red-500/5";
        if (waitTime >= 10) return "border-yellow-500/40 bg-yellow-500/5";
        if (order.status === "preparing") return "border-blue-500/40 bg-blue-500/5";
        return "border-yellow-500/40 bg-yellow-500/5";
    };

    const getGlowClass = () => {
        if (order.status === "ready") return "shadow-green-500/20 shadow-lg";
        if (order.priority === "urgent") return "shadow-red-500/20 shadow-lg animate-pulse";
        if (waitTime >= 20) return "shadow-red-500/20 shadow-lg animate-pulse";
        if (waitTime >= 10) return "shadow-yellow-500/20 shadow-md";
        return "";
    };

    const getButtonText = () => {
        if (order.status === "new") return "Start Preparing";
        if (order.status === "preparing") return "Mark as Ready";
        if (order.status === "ready") return "Complete Order";
        return "";
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={cn(
                "rounded-xl border-2 p-5 transition-all duration-300",
                getCardColor(),
                getGlowClass(),
                "hover:scale-[1.03] hover:shadow-xl"
            )}
        >
            <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">#{order.id}</span>
                    {order.priority === "urgent" && (
                        <Badge variant="destructive" className="text-xs animate-pulse">
                            URGENT
                        </Badge>
                    )}
                    {waitTime >= 20 && (
                        <Badge variant="destructive" className="text-xs">
                            {waitTime}m
                        </Badge>
                    )}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {waitTime}m
                </div>
            </div>

            <div className="mb-3 space-y-1">
                {order.items.map((item, i) => (
                    <div key={i} className="text-sm font-medium">
                        {item}
                    </div>
                ))}
            </div>

            <div className="mb-3 text-sm text-muted-foreground">{order.table}</div>

            <Button
                onClick={handleStatusUpdate}
                disabled={isUpdating}
                className="w-full transition-transform active:scale-95"
                size="sm"
            >
                {isUpdating ? "Updating..." : getButtonText()}
            </Button>
        </motion.div>
    );
}

function AnalyticsDashboard() {
    const orders = useKitchenStore((state) => state.orders);
    const getOrdersByStatus = useKitchenStore((state) => state.getOrdersByStatus);
    const getTotalActiveOrders = useKitchenStore((state) => state.getTotalActiveOrders);
    const getAveragePrepTime = useKitchenStore((state) => state.getAveragePrepTime);
    const getLongestWaitingOrder = useKitchenStore((state) => state.getLongestWaitingOrder);
    const getUrgentOrders = useKitchenStore((state) => state.getUrgentOrders);

    const newCount = getOrdersByStatus("new").length;
    const preparingCount = getOrdersByStatus("preparing").length;
    const readyCount = getOrdersByStatus("ready").length;
    const totalActive = getTotalActiveOrders();
    const avgPrepTime = getAveragePrepTime();
    const longestOrder = getLongestWaitingOrder();
    const urgentCount = getUrgentOrders().length;

    return (
        <div className="grid gap-4 md:grid-cols-5 mb-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-border/40 bg-card p-4"
            >
                <div className="text-sm text-muted-foreground">Total Active</div>
                <div className="text-3xl font-bold">{totalActive}</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-lg border border-border/40 bg-card p-4"
            >
                <div className="text-sm text-muted-foreground">New</div>
                <div className="text-3xl font-bold text-yellow-600">{newCount}</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-lg border border-border/40 bg-card p-4"
            >
                <div className="text-sm text-muted-foreground">Preparing</div>
                <div className="text-3xl font-bold text-blue-600">{preparingCount}</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-lg border border-border/40 bg-card p-4"
            >
                <div className="text-sm text-muted-foreground">Ready</div>
                <div className="text-3xl font-bold text-green-600">{readyCount}</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-lg border border-border/40 bg-card p-4"
            >
                <div className="text-sm text-muted-foreground">Avg Prep Time</div>
                <div className="text-3xl font-bold">{avgPrepTime}m</div>
            </motion.div>

            {urgentCount > 0 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-lg border-2 border-red-500/40 bg-red-500/10 p-4 md:col-span-2"
                >
                    <div className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-red-600 animate-pulse" />
                        <div>
                            <div className="text-sm text-muted-foreground">Urgent Orders</div>
                            <div className="text-2xl font-bold text-red-600">{urgentCount}</div>
                        </div>
                    </div>
                </motion.div>
            )}

            {longestOrder && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-lg border border-border/40 bg-card p-4 md:col-span-3"
                >
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <div className="text-sm text-muted-foreground">Longest Wait</div>
                            <div className="text-lg font-bold">
                                {longestOrder.table} - {calculateWaitTime(longestOrder)}m
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default function KitchenPage() {
    const loadOrders = useKitchenStore((state) => state.loadOrders);
    const getOrdersByStatus = useKitchenStore((state) => state.getOrdersByStatus);
    const [currentTime, setCurrentTime] = useState("");

    useEffect(() => {
        loadOrders();

        // Update time every second
        const updateTime = () => {
            setCurrentTime(new Date().toLocaleTimeString());
        };
        updateTime();
        const timer = setInterval(updateTime, 1000);

        // Refresh orders every 30 seconds
        const refreshTimer = setInterval(() => {
            loadOrders();
        }, 30000);

        return () => {
            clearInterval(timer);
            clearInterval(refreshTimer);
        };
    }, [loadOrders]);

    const newOrders = getOrdersByStatus("new");
    const preparingOrders = getOrdersByStatus("preparing");
    const readyOrders = getOrdersByStatus("ready");

    return (
        <ProtectedRoute allowedRoles={["staff"]}>
            <div className="min-h-screen bg-background p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight">
                            Kitchen Display System
                        </h1>
                        <p className="text-lg text-muted-foreground">{currentTime}</p>
                    </div>
                    <ThemeToggle />
                </div>

                <AnalyticsDashboard />

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            New Orders
                            <Badge variant="secondary">{newOrders.length}</Badge>
                        </h2>
                        <AnimatePresence mode="popLayout">
                            {newOrders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </AnimatePresence>
                        {newOrders.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                No new orders
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            Preparing
                            <Badge variant="secondary">{preparingOrders.length}</Badge>
                        </h2>
                        <AnimatePresence mode="popLayout">
                            {preparingOrders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </AnimatePresence>
                        {preparingOrders.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                No orders in preparation
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            Ready
                            <Badge variant="secondary">{readyOrders.length}</Badge>
                        </h2>
                        <AnimatePresence mode="popLayout">
                            {readyOrders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </AnimatePresence>
                        {readyOrders.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                No orders ready
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
