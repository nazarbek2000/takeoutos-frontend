// Realistic mock data for the admin panel

export interface Order {
    id: string;
    customer: string;
    table: string;
    items: string | number;
    total: string;
    status: "preparing" | "ready" | "delivered";
    time: string;
    priority?: "normal" | "urgent";
}

export interface MenuItem {
    id: number;
    name: string;
    category: string;
    price: string;
    status: "available" | "unavailable";
    image: string;
    description?: string;
}

export interface InventoryItem {
    id: number;
    name: string;
    category: string;
    quantity: number;
    unit: string;
    minStock: number;
    status: "in-stock" | "low-stock" | "critical";
}

export interface StaffMember {
    id: number;
    name: string;
    role: string;
    email: string;
    phone: string;
    status: "active" | "off-duty";
    initials: string;
}

export interface Feedback {
    id: number;
    customer: string;
    rating: number;
    comment: string;
    date: string;
    status: "new" | "read" | "responded";
    initials: string;
}

export const mockOrders: Order[] = [
    {
        id: "#1234",
        customer: "John Doe",
        table: "Table 5",
        items: "2x Pizza, 1x Salad",
        total: "$45.50",
        status: "preparing",
        time: "10:30 AM",
        priority: "normal",
    },
    {
        id: "#1235",
        customer: "Jane Smith",
        table: "Table 12",
        items: "3x Burger, 2x Fries",
        total: "$78.20",
        status: "ready",
        time: "10:45 AM",
        priority: "urgent",
    },
    {
        id: "#1236",
        customer: "Bob Johnson",
        table: "Table 3",
        items: "1x Steak, 1x Wine",
        total: "$32.00",
        status: "delivered",
        time: "11:00 AM",
        priority: "normal",
    },
    {
        id: "#1237",
        customer: "Alice Brown",
        table: "Table 8",
        items: "4x Pasta, 2x Tiramisu",
        total: "$56.80",
        status: "preparing",
        time: "11:15 AM",
        priority: "normal",
    },
    {
        id: "#1238",
        customer: "Charlie Davis",
        table: "Table 15",
        items: "2x Salmon, 1x Salad",
        total: "$68.90",
        status: "ready",
        time: "11:30 AM",
        priority: "urgent",
    },
];

export const mockMenuItems: MenuItem[] = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Main Course",
        price: "$12.99",
        status: "available",
        image: "🍕",
        description: "Classic tomato and mozzarella",
    },
    {
        id: 2,
        name: "Caesar Salad",
        category: "Appetizer",
        price: "$8.99",
        status: "available",
        image: "🥗",
        description: "Fresh romaine with parmesan",
    },
    {
        id: 3,
        name: "Pasta Carbonara",
        category: "Main Course",
        price: "$14.99",
        status: "available",
        image: "🍝",
        description: "Creamy pasta with bacon",
    },
    {
        id: 4,
        name: "Tiramisu",
        category: "Dessert",
        price: "$6.99",
        status: "unavailable",
        image: "🍰",
        description: "Italian coffee dessert",
    },
    {
        id: 5,
        name: "Grilled Salmon",
        category: "Main Course",
        price: "$18.99",
        status: "available",
        image: "🐟",
        description: "Fresh Atlantic salmon",
    },
    {
        id: 6,
        name: "French Fries",
        category: "Side",
        price: "$4.99",
        status: "available",
        image: "🍟",
        description: "Crispy golden fries",
    },
    {
        id: 7,
        name: "Cheeseburger",
        category: "Main Course",
        price: "$11.99",
        status: "available",
        image: "🍔",
        description: "Beef patty with cheese",
    },
    {
        id: 8,
        name: "Chocolate Cake",
        category: "Dessert",
        price: "$7.99",
        status: "available",
        image: "🎂",
        description: "Rich chocolate layer cake",
    },
];

export const mockInventory: InventoryItem[] = [
    {
        id: 1,
        name: "Tomatoes",
        category: "Vegetables",
        quantity: 45,
        unit: "kg",
        minStock: 20,
        status: "in-stock",
    },
    {
        id: 2,
        name: "Mozzarella Cheese",
        category: "Dairy",
        quantity: 12,
        unit: "kg",
        minStock: 15,
        status: "low-stock",
    },
    {
        id: 3,
        name: "Olive Oil",
        category: "Oils",
        quantity: 8,
        unit: "L",
        minStock: 10,
        status: "low-stock",
    },
    {
        id: 4,
        name: "Pasta",
        category: "Grains",
        quantity: 60,
        unit: "kg",
        minStock: 25,
        status: "in-stock",
    },
    {
        id: 5,
        name: "Salmon",
        category: "Seafood",
        quantity: 3,
        unit: "kg",
        minStock: 5,
        status: "critical",
    },
    {
        id: 6,
        name: "Lettuce",
        category: "Vegetables",
        quantity: 25,
        unit: "heads",
        minStock: 15,
        status: "in-stock",
    },
    {
        id: 7,
        name: "Ground Beef",
        category: "Meat",
        quantity: 18,
        unit: "kg",
        minStock: 10,
        status: "in-stock",
    },
    {
        id: 8,
        name: "Eggs",
        category: "Dairy",
        quantity: 120,
        unit: "pcs",
        minStock: 60,
        status: "in-stock",
    },
];

export const mockStaff: StaffMember[] = [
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

export const mockFeedback: Feedback[] = [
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

// Mock API functions with artificial delays
export async function fetchOrders(): Promise<Order[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockOrders;
}

export async function fetchMenuItems(): Promise<MenuItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockMenuItems;
}

export async function fetchInventory(): Promise<InventoryItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return mockInventory;
}

export async function fetchStaff(): Promise<StaffMember[]> {
    await new Promise((resolve) => setTimeout(resolve, 550));
    return mockStaff;
}

export async function fetchFeedback(): Promise<Feedback[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockFeedback;
}
