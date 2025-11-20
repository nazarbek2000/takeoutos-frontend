"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Plus, Mail, Phone } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const staffMembers = [
    {
        id: 1,
        name: "John Smith",
        role: "Head Chef",
        email: "john@restaurant.com",
        phone: "+1 234 567 8900",
        status: "active",
        initials: "JS",
    },
    {
        id: 2,
        name: "Sarah Johnson",
        role: "Sous Chef",
        email: "sarah@restaurant.com",
        phone: "+1 234 567 8901",
        status: "active",
        initials: "SJ",
    },
    {
        id: 3,
        name: "Mike Davis",
        role: "Waiter",
        email: "mike@restaurant.com",
        phone: "+1 234 567 8902",
        status: "active",
        initials: "MD",
    },
    {
        id: 4,
        name: "Emily Brown",
        role: "Bartender",
        email: "emily@restaurant.com",
        phone: "+1 234 567 8903",
        status: "off-duty",
        initials: "EB",
    },
    {
        id: 5,
        name: "David Wilson",
        role: "Kitchen Staff",
        email: "david@restaurant.com",
        phone: "+1 234 567 8904",
        status: "active",
        initials: "DW",
    },
    {
        id: 6,
        name: "Lisa Anderson",
        role: "Manager",
        email: "lisa@restaurant.com",
        phone: "+1 234 567 8905",
        status: "active",
        initials: "LA",
    },
];

export default function StaffPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Staff</h1>
                            <p className="text-muted-foreground">
                                Manage your team members
                            </p>
                        </div>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Staff
                        </Button>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search staff..." className="pl-9" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {staffMembers.map((member, index) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Card>
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start gap-4">
                                            <Avatar className="h-12 w-12">
                                                <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground">
                                                    {member.initials}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <CardTitle className="text-base">{member.name}</CardTitle>
                                                <p className="text-sm text-muted-foreground">
                                                    {member.role}
                                                </p>
                                            </div>
                                            <Badge
                                                variant={
                                                    member.status === "active" ? "default" : "secondary"
                                                }
                                            >
                                                {member.status}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Mail className="h-4 w-4" />
                                            <span className="truncate">{member.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Phone className="h-4 w-4" />
                                            <span>{member.phone}</span>
                                        </div>
                                        <div className="flex gap-2 pt-2">
                                            <Button variant="outline" size="sm" className="flex-1">
                                                Edit
                                            </Button>
                                            <Button variant="outline" size="sm" className="flex-1">
                                                Schedule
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
