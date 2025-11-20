"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

export default function CompletePage() {
    const router = useRouter();
    const { user } = useAuth();

    const handleGetStarted = () => {
        // Redirect based on user role
        if (!user || !user.role) {
            router.push("/auth/login");
            return;
        }

        switch (user.role) {
            case "restaurant-admin":
                router.push("/dashboard");
                break;
            case "super-admin":
                router.push("/superadmin");
                break;
            case "staff":
                router.push("/kitchen");
                break;
            default:
                router.push("/auth/login");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md"
            >
                <Card className="border-border/40 shadow-lg">
                    <CardHeader className="text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 15,
                                delay: 0.2,
                            }}
                            className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10"
                        >
                            <CheckCircle2 className="h-12 w-12 text-green-600" />
                        </motion.div>
                        <CardTitle className="text-2xl">Setup Complete!</CardTitle>
                        <CardDescription>
                            You&apos;re all set! Your restaurant is ready to go.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-4"
                        >
                            <div className="rounded-lg bg-muted/50 p-4">
                                <h3 className="mb-2 font-semibold">What&apos;s next?</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Explore your dashboard</li>
                                    <li>• Set up your menu</li>
                                    <li>• Manage your team</li>
                                    <li>• Start taking orders</li>
                                </ul>
                            </div>
                            <Button
                                onClick={handleGetStarted}
                                className="w-full"
                                size="lg"
                            >
                                Get Started
                            </Button>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
