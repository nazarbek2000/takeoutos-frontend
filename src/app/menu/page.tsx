"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const menuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Main Course",
        price: "$12.99",
        status: "available",
        image: "🍕",
    },
    {
        id: 2,
        name: "Caesar Salad",
        category: "Appetizer",
        price: "$8.99",
        status: "available",
        image: "🥗",
    },
    {
        id: 3,
        name: "Pasta Carbonara",
        category: "Main Course",
        price: "$14.99",
        status: "available",
        image: "🍝",
    },
    {
        id: 4,
        name: "Tiramisu",
        category: "Dessert",
        price: "$6.99",
        status: "unavailable",
        image: "🍰",
    },
    {
        id: 5,
        name: "Grilled Salmon",
        category: "Main Course",
        price: "$18.99",
        status: "available",
        image: "🐟",
    },
    {
        id: 6,
        name: "French Fries",
        category: "Side",
        price: "$4.99",
        status: "available",
        image: "🍟",
    },
];

export default function MenuPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Menu</h1>
                            <p className="text-muted-foreground">
                                Manage your menu items and pricing
                            </p>
                        </div>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Item
                        </Button>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search menu items..." className="pl-9" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {menuItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Card className="overflow-hidden">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div className="text-4xl">{item.image}</div>
                                            <Badge
                                                variant={
                                                    item.status === "available" ? "default" : "secondary"
                                                }
                                            >
                                                {item.status}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardTitle className="mb-1">{item.name}</CardTitle>
                                        <p className="mb-3 text-sm text-muted-foreground">
                                            {item.category}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-bold">{item.price}</span>
                                            <Button variant="outline" size="sm">
                                                Edit
                                            </Button>
                                        </div>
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
