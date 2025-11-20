"use client";

import { motion } from "framer-motion";
import { PackageX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NoIngredientsPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md"
            >
                <Card className="border-border/40 shadow-lg">
                    <CardContent className="pt-6 text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
                            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-500/10"
                        >
                            <PackageX className="h-10 w-10 text-orange-600" />
                        </motion.div>
                        <h1 className="mb-2 text-2xl font-bold">Ingredients Unavailable</h1>
                        <p className="mb-6 text-muted-foreground">
                            Some ingredients are out of stock. Please check inventory or contact supplier.
                        </p>
                        <div className="flex gap-3">
                            <Button asChild variant="outline" className="flex-1">
                                <Link href="/dashboard">Dashboard</Link>
                            </Button>
                            <Button asChild className="flex-1">
                                <Link href="/inventory">Check Inventory</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
