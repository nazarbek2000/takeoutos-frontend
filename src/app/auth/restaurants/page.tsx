"use client";

import { motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Restaurant {
    id: string;
    name: string;
    address: string;
}

export default function RestaurantsPage() {
    const router = useRouter();
    const [restaurants, setRestaurants] = useState<Restaurant[]>([
        { id: "1", name: "", address: "" },
    ]);

    const addRestaurant = () => {
        setRestaurants([
            ...restaurants,
            { id: Date.now().toString(), name: "", address: "" },
        ]);
    };

    const removeRestaurant = (id: string) => {
        if (restaurants.length > 1) {
            setRestaurants(restaurants.filter((r) => r.id !== id));
        }
    };

    const handleComplete = () => {
        router.push("/auth/complete");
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
                    <h1 className="text-3xl font-bold tracking-tight">
                        Add your restaurants
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        You can add multiple locations to manage
                    </p>
                </div>

                <Card className="border-border/40 shadow-lg">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Restaurant details</CardTitle>
                                <CardDescription>
                                    Add one or more restaurant locations
                                </CardDescription>
                            </div>
                            <Badge variant="secondary">{restaurants.length} added</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {restaurants.map((restaurant, index) => (
                                <motion.div
                                    key={restaurant.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-lg border border-border/40 p-4"
                                >
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="font-semibold">
                                            Restaurant {index + 1}
                                        </h3>
                                        {restaurants.length > 1 && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8"
                                                onClick={() => removeRestaurant(restaurant.id)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                    <div className="space-y-3">
                                        <div className="space-y-2">
                                            <Label htmlFor={`name-${restaurant.id}`}>
                                                Restaurant name
                                            </Label>
                                            <Input
                                                id={`name-${restaurant.id}`}
                                                placeholder="e.g., Downtown Branch"
                                                className="h-10"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor={`address-${restaurant.id}`}>
                                                Address
                                            </Label>
                                            <Input
                                                id={`address-${restaurant.id}`}
                                                placeholder="123 Main St, City"
                                                className="h-10"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={addRestaurant}
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Add another restaurant
                            </Button>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <Button asChild variant="outline" className="flex-1">
                                <Link href="/auth/role">Back</Link>
                            </Button>
                            <Button asChild className="flex-1">
                                <Link href="/auth/complete">Complete setup</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
