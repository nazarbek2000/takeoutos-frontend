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

export default function CompletePage() {
    const router = useRouter();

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
                                <h3 className="mb-3 font-semibold">What&apos;s next?</h3>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <motion.li
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="flex items-center gap-2"
                                    >
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                        Account created
                                    </motion.li>
                                    <motion.li
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6 }}
                                        className="flex items-center gap-2"
                                    >
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                        Role selected
                                    </motion.li>
                                    <motion.li
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.7 }}
                                        className="flex items-center gap-2"
                                    >
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                        Restaurants added
                                    </motion.li>
                                </ul>
                            </div>

                            <Button
                                className="w-full"
                                size="lg"
                                onClick={() => router.push("/dashboard")}
                            >
                                Go to Dashboard
                            </Button>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
