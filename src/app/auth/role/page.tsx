"use client";

import { motion } from "framer-motion";
import { Building2, ChefHat, UserCog } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";

type UserRole = "restaurant-admin" | "super-admin" | "staff";
const roles = [
    {
        id: "restaurant-admin",
        title: "Restaurant Admin",
        description: "Manage your restaurant operations",
        icon: ChefHat,
    },
    {
        id: "super-admin",
        title: "Super Admin",
        description: "Manage multiple restaurants and branches",
        icon: Building2,
    },
    {
        id: "staff",
        title: "Staff Member",
        description: "Kitchen, service, or support staff",
        icon: UserCog,
    },
];

export default function RolePage() {
    const router = useRouter();
    const { setUserRole } = useAuth();
    const [selectedRole, setSelectedRole] = useState("restaurant-admin");

    const handleContinue = () => {
        setUserRole(selectedRole as UserRole);
        router.push("/auth/restaurants");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-2xl"
            >
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight">Select your role</h1>
                    <p className="text-center text-muted-foreground">
                        Let&apos;s get started by choosing your role
                    </p>
                </div>

                <Card className="border-border/40 shadow-lg">
                    <CardHeader>
                        <CardTitle>What best describes you?</CardTitle>
                        <CardDescription>
                            This helps us customize your experience
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={selectedRole} onValueChange={setSelectedRole}>
                            <div className="space-y-3">
                                {roles.map((role, index) => {
                                    const Icon = role.icon;
                                    return (
                                        <motion.div
                                            key={role.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                        >
                                            <Label
                                                htmlFor={role.id}
                                                className={`flex cursor-pointer items-start gap-4 rounded-lg border-2 p-4 transition-all hover:bg-accent ${selectedRole === role.id
                                                    ? "border-primary bg-primary/5"
                                                    : "border-border"
                                                    }`}
                                            >
                                                <RadioGroupItem value={role.id} id={role.id} className="mt-1" />
                                                <div className="flex flex-1 items-start gap-4">
                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                                                        <Icon className="h-6 w-6 text-primary" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="font-semibold">{role.title}</div>
                                                        <div className="text-sm text-muted-foreground">
                                                            {role.description}
                                                        </div>
                                                    </div>
                                                </div>
                                            </Label>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </RadioGroup>

                        <div className="mt-6 flex gap-3">
                            <Button asChild variant="outline" className="flex-1">
                                <Link href="/auth/register">Back</Link>
                            </Button>
                            <Button onClick={handleContinue} className="flex-1">
                                Continue
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
