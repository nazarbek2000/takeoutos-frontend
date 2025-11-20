"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Plus, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const inventoryItems = [
    {
        id: 1,
        name: "Tomatoes",
        category: "Vegetables",
        quantity: 45,
        unit: "kg",
        minStock: 20,
        status: "in-stock",
    },
    {
        id: 2,
        name: "Mozzarella Cheese",
        category: "Dairy",
        quantity: 12,
        unit: "kg",
        minStock: 15,
        status: "low-stock",
    },
    {
        id: 3,
        name: "Olive Oil",
        category: "Oils",
        quantity: 8,
        unit: "L",
        minStock: 10,
        status: "low-stock",
    },
    {
        id: 4,
        name: "Pasta",
        category: "Grains",
        quantity: 60,
        unit: "kg",
        minStock: 25,
        status: "in-stock",
    },
    {
        id: 5,
        name: "Salmon",
        category: "Seafood",
        quantity: 3,
        unit: "kg",
        minStock: 5,
        status: "critical",
    },
    {
        id: 6,
        name: "Lettuce",
        category: "Vegetables",
        quantity: 25,
        unit: "heads",
        minStock: 15,
        status: "in-stock",
    },
];

const getStockColor = (status: string) => {
    switch (status) {
        case "in-stock":
            return "bg-green-500/10 text-green-700 border-green-500/20";
        case "low-stock":
            return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
        case "critical":
            return "bg-red-500/10 text-red-700 border-red-500/20";
        default:
            return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
};

const getStockPercentage = (quantity: number, minStock: number) => {
    return Math.min((quantity / (minStock * 2)) * 100, 100);
};

export default function InventoryPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
                            <p className="text-muted-foreground">
                                Track and manage your stock levels
                            </p>
                        </div>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Item
                        </Button>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search inventory..." className="pl-9" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {inventoryItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Card>
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <CardTitle className="text-base">{item.name}</CardTitle>
                                                <p className="text-sm text-muted-foreground">
                                                    {item.category}
                                                </p>
                                            </div>
                                            <Badge variant="outline" className={getStockColor(item.status)}>
                                                {item.status}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-bold">
                                                {item.quantity} {item.unit}
                                            </span>
                                            {item.status === "critical" && (
                                                <AlertTriangle className="h-5 w-5 text-red-600" />
                                            )}
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-xs text-muted-foreground">
                                                <span>Stock Level</span>
                                                <span>Min: {item.minStock} {item.unit}</span>
                                            </div>
                                            <Progress
                                                value={getStockPercentage(item.quantity, item.minStock)}
                                                className="h-2"
                                            />
                                        </div>
                                        <Button variant="outline" size="sm" className="w-full">
                                            Restock
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </DashboardLayout>
        </ProtectedRoute>
    );
}
