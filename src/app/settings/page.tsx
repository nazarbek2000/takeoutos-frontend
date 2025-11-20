"use client";

import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function SettingsPage() {
    return (
        <ProtectedRoute allowedRoles={["restaurant-admin"]}>
            <DashboardLayout>
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                        <p className="text-muted-foreground">
                            Manage your restaurant settings and preferences
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Tabs defaultValue="general" className="space-y-4">
                            <TabsList>
                                <TabsTrigger value="general">General</TabsTrigger>
                                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                                <TabsTrigger value="billing">Billing</TabsTrigger>
                                <TabsTrigger value="security">Security</TabsTrigger>
                            </TabsList>

                            <TabsContent value="general" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Restaurant Information</CardTitle>
                                        <CardDescription>
                                            Update your restaurant&apos;s basic information
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Restaurant Name</Label>
                                            <Input id="name" placeholder="My Restaurant" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="address">Address</Label>
                                            <Input id="address" placeholder="123 Main St" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone</Label>
                                                <Input id="phone" placeholder="+1 234 567 8900" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email</Label>
                                                <Input id="email" type="email" placeholder="info@restaurant.com" />
                                            </div>
                                        </div>
                                        <Button>Save Changes</Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="notifications" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Notification Preferences</CardTitle>
                                        <CardDescription>
                                            Choose what notifications you want to receive
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>New Orders</Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Get notified when new orders arrive
                                                </p>
                                            </div>
                                            <Switch defaultChecked />
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>Low Stock Alerts</Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Receive alerts when inventory is low
                                                </p>
                                            </div>
                                            <Switch defaultChecked />
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>Customer Feedback</Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Get notified of new customer reviews
                                                </p>
                                            </div>
                                            <Switch />
                                        </div>
                                        <Button>Save Preferences</Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="billing" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Billing Information</CardTitle>
                                        <CardDescription>
                                            Manage your subscription and payment methods
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="rounded-lg border border-border/40 p-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-semibold">Pro Plan</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        $49/month
                                                    </p>
                                                </div>
                                                <Button variant="outline">Change Plan</Button>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Payment Method</Label>
                                            <div className="rounded-lg border border-border/40 p-4">
                                                <p className="font-medium">•••• •••• •••• 4242</p>
                                                <p className="text-sm text-muted-foreground">
                                                    Expires 12/24
                                                </p>
                                            </div>
                                        </div>
                                        <Button variant="outline">Update Payment Method</Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="security" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Security Settings</CardTitle>
                                        <CardDescription>
                                            Manage your account security
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="current">Current Password</Label>
                                            <Input id="current" type="password" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="new">New Password</Label>
                                            <Input id="new" type="password" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="confirm">Confirm Password</Label>
                                            <Input id="confirm" type="password" />
                                        </div>
                                        <Button>Update Password</Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </motion.div>
                </div>
            </DashboardLayout>
        </ProtectedRoute>
    );
}
