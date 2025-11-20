// Kitchen Database Simulation Layer
// Simulates async CRUD operations with latency and error handling

export type OrderStatus = "new" | "preparing" | "ready" | "completed";

export interface KitchenOrder {
    id: string;
    items: string[];
    table: string;
    createdAt: number;
    updatedAt: number;
    status: OrderStatus;
    priority: "normal" | "urgent";
    startedAt?: number;
    readyAt?: number;
    completedAt?: number;
}

// Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Random delay between 300-600ms
const randomDelay = () => delay(Math.random() * 300 + 300);

// In-memory database
let ordersDB: KitchenOrder[] = [];

// Load from localStorage on initialization
const STORAGE_KEY = "kitchen_orders";

export function initializeDB(): KitchenOrder[] {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            ordersDB = JSON.parse(stored);
            // Filter out completed orders older than 1 hour
            const oneHourAgo = Date.now() - 60 * 60 * 1000;
            ordersDB = ordersDB.filter(
                (order) => order.status !== "completed" || order.completedAt! > oneHourAgo
            );
            persistDB();
            return ordersDB;
        } catch {
            ordersDB = getInitialOrders();
            persistDB();
            return ordersDB;
        }
    }

    ordersDB = getInitialOrders();
    persistDB();
    return ordersDB;
}

function persistDB() {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ordersDB));
}

function getInitialOrders(): KitchenOrder[] {
    const now = Date.now();
    return [
        {
            id: "1234",
            items: ["2x Margherita Pizza", "1x Caesar Salad"],
            table: "Table 5",
            createdAt: now - 5 * 60 * 1000, // 5 minutes ago
            updatedAt: now - 5 * 60 * 1000,
            status: "new",
            priority: "normal",
        },
        {
            id: "1235",
            items: ["1x Pasta Carbonara", "1x Tiramisu"],
            table: "Table 12",
            createdAt: now - 12 * 60 * 1000, // 12 minutes ago
            updatedAt: now - 7 * 60 * 1000,
            status: "preparing",
            priority: "urgent",
            startedAt: now - 7 * 60 * 1000,
        },
        {
            id: "1236",
            items: ["3x Burger", "2x Fries"],
            table: "Table 3",
            createdAt: now - 8 * 60 * 1000,
            updatedAt: now - 3 * 60 * 1000,
            status: "preparing",
            priority: "normal",
            startedAt: now - 3 * 60 * 1000,
        },
        {
            id: "1237",
            items: ["1x Steak", "1x Wine"],
            table: "Table 8",
            createdAt: now - 15 * 60 * 1000,
            updatedAt: now - 2 * 60 * 1000,
            status: "ready",
            priority: "normal",
            startedAt: now - 10 * 60 * 1000,
            readyAt: now - 2 * 60 * 1000,
        },
    ];
}

// Validate state transitions
function isValidTransition(from: OrderStatus, to: OrderStatus): boolean {
    const validTransitions: Record<OrderStatus, OrderStatus[]> = {
        new: ["preparing"],
        preparing: ["ready"],
        ready: ["completed"],
        completed: [],
    };

    return validTransitions[from]?.includes(to) ?? false;
}

// CRUD Operations

export async function getAllOrders(): Promise<KitchenOrder[]> {
    await randomDelay();
    return ordersDB.filter((order) => order.status !== "completed");
}

export async function getOrderById(id: string): Promise<KitchenOrder | null> {
    await randomDelay();
    return ordersDB.find((order) => order.id === id) ?? null;
}

export async function updateOrderStatus(
    id: string,
    newStatus: OrderStatus
): Promise<{ success: boolean; order?: KitchenOrder; error?: string }> {
    await randomDelay();

    const orderIndex = ordersDB.findIndex((order) => order.id === id);

    if (orderIndex === -1) {
        return { success: false, error: "Order not found" };
    }

    const order = ordersDB[orderIndex];

    // Validate transition
    if (!isValidTransition(order.status, newStatus)) {
        return {
            success: false,
            error: `Invalid transition from ${order.status} to ${newStatus}`,
        };
    }

    // Simulate 10% failure rate
    if (Math.random() < 0.1) {
        return { success: false, error: "Database error (simulated)" };
    }

    // Update order
    const now = Date.now();
    const updatedOrder: KitchenOrder = {
        ...order,
        status: newStatus,
        updatedAt: now,
    };

    // Set timestamps based on status
    if (newStatus === "preparing") {
        updatedOrder.startedAt = now;
    } else if (newStatus === "ready") {
        updatedOrder.readyAt = now;
    } else if (newStatus === "completed") {
        updatedOrder.completedAt = now;
    }

    ordersDB[orderIndex] = updatedOrder;
    persistDB();

    return { success: true, order: updatedOrder };
}

export async function createOrder(
    order: Omit<KitchenOrder, "id" | "createdAt" | "updatedAt">
): Promise<{ success: boolean; order?: KitchenOrder; error?: string }> {
    await randomDelay();

    const now = Date.now();
    const newOrder: KitchenOrder = {
        ...order,
        id: Math.random().toString(36).substring(2, 9),
        createdAt: now,
        updatedAt: now,
    };

    ordersDB.push(newOrder);
    persistDB();

    return { success: true, order: newOrder };
}

export async function deleteOrder(id: string): Promise<{ success: boolean; error?: string }> {
    await randomDelay();

    const orderIndex = ordersDB.findIndex((order) => order.id === id);

    if (orderIndex === -1) {
        return { success: false, error: "Order not found" };
    }

    ordersDB.splice(orderIndex, 1);
    persistDB();

    return { success: true };
}

// Analytics helpers
export function calculateWaitTime(order: KitchenOrder): number {
    return Math.floor((Date.now() - order.createdAt) / 1000 / 60); // minutes
}

export function calculatePrepTime(order: KitchenOrder): number {
    if (!order.startedAt) return 0;
    const endTime = order.readyAt || Date.now();
    return Math.floor((endTime - order.startedAt) / 1000 / 60); // minutes
}
