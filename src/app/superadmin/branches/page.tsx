"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Building2, MapPin, Users, Plus } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const branches = [
    {
        id: 1,
        name: "Downtown Branch",
        address: "123 Main St, City Center",
        manager: "John Smith",
        staff: 24,
        revenue: "$45,234",
        status: "active",
    },
    {
        id: 2,
        name: "Airport Location",
        address: "Airport Terminal 2, Gate 5",
        manager: "Sarah Johnson",
        staff: 18,
        revenue: "$38,123",
        status: "active",
    },
    {
        id: 3,
        name: "Mall Branch",
        address: "Shopping Mall, Level 3",
        manager: "Mike Davis",
        staff: 20,
        revenue: "$32,456",
        status: "active",
    },
    {
        id: 4,
        name: "Suburb Location",
        address: "456 Oak Ave, Suburbs",
        manager: "Emily Brown",
        staff: 15,
        revenue: "$29,421",
        status: "maintenance",
    },
];

export default function BranchesPage() {
    return (
        <ProtectedRoute allowedRoles={["super-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Branches</h1>
                            <p className="text-muted-foreground">
                                Manage all restaurant locations
                            </p>
                        </div>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Branch
                        </Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {branches.map((branch, index) => (
                            <motion.div
                                key={branch.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                                <Card>
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                                    <Building2 className="h-6 w-6 text-primary" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-lg">{branch.name}</CardTitle>
                                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                        <MapPin className="h-3 w-3" />
                                                        {branch.address}
                                                    </div>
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
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Manager</p>
                                                <p className="font-semibold">{branch.manager}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Staff</p>
                                                <div className="flex items-center gap-1">
                                                    <Users className="h-4 w-4" />
                                                    <p className="font-semibold">{branch.staff}</p>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Revenue</p>
                                                <p className="font-semibold">{branch.revenue}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" className="flex-1">
                                                View Details
                                            </Button>
                                            <Button variant="outline" size="sm" className="flex-1">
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
