"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const feedbackItems = [
    {
        id: 1,
        customer: "Alice Cooper",
        rating: 5,
        comment: "Absolutely amazing food! The pasta was perfect and the service was excellent.",
        date: "2 hours ago",
        status: "new",
        initials: "AC",
    },
    {
        id: 2,
        customer: "Bob Martin",
        rating: 4,
        comment: "Great atmosphere and delicious pizza. Will definitely come back!",
        date: "5 hours ago",
        status: "read",
        initials: "BM",
    },
    {
        id: 3,
        customer: "Carol White",
        rating: 5,
        comment: "Best restaurant in town! The salmon was cooked to perfection.",
        date: "1 day ago",
        status: "read",
        initials: "CW",
    },
    {
        id: 4,
        customer: "David Lee",
        rating: 3,
        comment: "Food was good but service was a bit slow during peak hours.",
        date: "1 day ago",
        status: "responded",
        initials: "DL",
    },
    {
        id: 5,
        customer: "Emma Davis",
        rating: 5,
        comment: "Wonderful experience! The tiramisu was the best I've ever had.",
        date: "2 days ago",
        status: "read",
        initials: "ED",
    },
    {
        id: 6,
        customer: "Frank Miller",
        rating: 4,
        comment: "Nice place with good food. The ambiance could be better.",
        date: "3 days ago",
        status: "responded",
        initials: "FM",
    },
];

const getStatusColor = (status: string) => {
    switch (status) {
        case "new":
            return "bg-blue-500/10 text-blue-700 border-blue-500/20";
        case "read":
            return "bg-gray-500/10 text-gray-700 border-gray-500/20";
        case "responded":
            return "bg-green-500/10 text-green-700 border-green-500/20";
        default:
            return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
};

export default function FeedbackPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Feedback</h1>
                            <p className="text-muted-foreground">
                                Customer reviews and feedback
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search feedback..." className="pl-9" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {feedbackItems.map((feedback, index) => (
                            <motion.div
                                key={feedback.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Card>
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3">
                                                <Avatar className="h-10 w-10">
                                                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground text-sm">
                                                        {feedback.initials}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <CardTitle className="text-base">
                                                        {feedback.customer}
                                                    </CardTitle>
                                                    <p className="text-xs text-muted-foreground">
                                                        {feedback.date}
                                                    </p>
                                                </div>
                                            </div>
                                            <Badge variant="outline" className={getStatusColor(feedback.status)}>
                                                {feedback.status}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`h-4 w-4 ${i < feedback.rating
                                                            ? "fill-yellow-400 text-yellow-400"
                                                            : "text-gray-300"
                                                        }`}
                                                />
                                            ))}
                                            <span className="ml-2 text-sm font-semibold">
                                                {feedback.rating}/5
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {feedback.comment}
                                        </p>
                                        {feedback.status !== "responded" && (
                                            <Button variant="outline" size="sm" className="w-full">
                                                Respond
                                            </Button>
                                        )}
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
