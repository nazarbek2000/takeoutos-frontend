"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const orders = [
    {
        id: "#1234",
        customer: "John Doe",
        table: "Table 5",
        items: 3,
        total: "$45.50",
        status: "preparing",
        time: "10:30 AM",
    },
    {
        id: "#1235",
        customer: "Jane Smith",
        table: "Table 12",
        items: 5,
        total: "$78.20",
        status: "ready",
        time: "10:45 AM",
    },
    {
        id: "#1236",
        customer: "Bob Johnson",
        table: "Table 3",
        items: 2,
        total: "$32.00",
        status: "delivered",
        time: "11:00 AM",
    },
    {
        id: "#1237",
        customer: "Alice Brown",
        table: "Table 8",
        items: 4,
        total: "$56.80",
        status: "preparing",
        time: "11:15 AM",
    },
];

const statusColors = {
    preparing: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
    ready: "bg-green-500/10 text-green-700 border-green-500/20",
    delivered: "bg-blue-500/10 text-blue-700 border-blue-500/20",
};

export default function OrdersPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
                            <p className="text-muted-foreground">
                                Manage and track all your orders
                            </p>
                        </div>
                        <Button>New Order</Button>
                    </div>

                    <div className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input placeholder="Search orders..." className="pl-9" />
                        </div>
                        <Button variant="outline">
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>All Orders</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Order ID</TableHead>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Table</TableHead>
                                            <TableHead>Items</TableHead>
                                            <TableHead>Total</TableHead>
                                            <TableHead>Time</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {orders.map((order) => (
                                            <TableRow key={order.id}>
                                                <TableCell className="font-medium">{order.id}</TableCell>
                                                <TableCell>{order.customer}</TableCell>
                                                <TableCell>{order.table}</TableCell>
                                                <TableCell>{order.items}</TableCell>
                                                <TableCell className="font-semibold">
                                                    {order.total}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {order.time}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            statusColors[order.status as keyof typeof statusColors]
                                                        }
                                                    >
                                                        {order.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </DashboardLayout>
        </ProtectedRoute>
    );
}
