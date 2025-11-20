import { create } from "zustand";
import {
    KitchenOrder,
    OrderStatus,
    getAllOrders,
    updateOrderStatus,
    initializeDB,
    calculateWaitTime,
    calculatePrepTime,
} from "@/lib/kitchen-db";

interface KitchenStore {
    orders: KitchenOrder[];
    loading: boolean;
    error: string | null;

    // Actions
    loadOrders: () => Promise<void>;
    updateStatus: (id: string, newStatus: OrderStatus) => Promise<boolean>;

    // Analytics
    getOrdersByStatus: (status: OrderStatus) => KitchenOrder[];
    getTotalActiveOrders: () => number;
    getAveragePrepTime: () => number;
    getLongestWaitingOrder: () => KitchenOrder | null;
    getUrgentOrders: () => KitchenOrder[];
}

export const useKitchenStore = create<KitchenStore>((set, get) => ({
    orders: [],
    loading: false,
    error: null,

    loadOrders: async () => {
        set({ loading: true, error: null });
        try {
            // Initialize from localStorage first
            const initialOrders = initializeDB();
            set({ orders: initialOrders });

            // Then fetch from "database"
            const orders = await getAllOrders();
            set({ orders, loading: false });
        } catch (error) {
            set({ error: "Failed to load orders", loading: false });
        }
    },

    updateStatus: async (id: string, newStatus: OrderStatus) => {
        const { orders } = get();

        // Optimistic update
        const orderIndex = orders.findIndex((o) => o.id === id);
        if (orderIndex === -1) return false;

        const oldOrder = orders[orderIndex];
        const optimisticOrders = [...orders];
        optimisticOrders[orderIndex] = {
            ...oldOrder,
            status: newStatus,
            updatedAt: Date.now(),
        };

        // Remove completed orders from UI
        const filteredOrders =
            newStatus === "completed"
                ? optimisticOrders.filter((o) => o.id !== id)
                : optimisticOrders;

        set({ orders: filteredOrders });

        // Async database update
        try {
            const result = await updateOrderStatus(id, newStatus);

            if (!result.success) {
                // Rollback on error
                set({ orders, error: result.error || "Update failed" });
                return false;
            }

            // Update with server response
            if (newStatus !== "completed" && result.order) {
                const updatedOrders = orders.map((o) =>
                    o.id === id ? result.order! : o
                );
                set({ orders: updatedOrders, error: null });
            }

            return true;
        } catch (error) {
            // Rollback on error
            set({ orders, error: "Network error" });
            return false;
        }
    },

    getOrdersByStatus: (status: OrderStatus) => {
        return get().orders.filter((order) => order.status === status);
    },

    getTotalActiveOrders: () => {
        return get().orders.length;
    },

    getAveragePrepTime: () => {
        const { orders } = get();
        const preparedOrders = orders.filter(
            (o) => o.status === "ready" || o.status === "completed"
        );

        if (preparedOrders.length === 0) return 0;

        const totalTime = preparedOrders.reduce(
            (sum, order) => sum + calculatePrepTime(order),
            0
        );

        return Math.round(totalTime / preparedOrders.length);
    },

    getLongestWaitingOrder: () => {
        const { orders } = get();
        if (orders.length === 0) return null;

        return orders.reduce((longest, order) => {
            const currentWait = calculateWaitTime(order);
            const longestWait = longest ? calculateWaitTime(longest) : 0;
            return currentWait > longestWait ? order : longest;
        }, orders[0]);
    },

    getUrgentOrders: () => {
        return get().orders.filter((order) => order.priority === "urgent");
    },
}));
