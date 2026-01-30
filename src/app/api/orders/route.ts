import { NextResponse } from 'next/server';
import { createOrder } from '@/lib/db-utils';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { items, total, customer } = body;

        // In a real app we'd validate the session here

        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate processing

        const order = {
            id: `ORD-${Date.now()}`,
            items,
            total,
            customer: customer || { email: "guest@example.com", name: "Guest" },
            status: "confirmed",
            date: new Date().toISOString()
        };

        await createOrder(order);

        return NextResponse.json({ success: true, orderId: order.id });
    } catch (error) {
        return NextResponse.json({ error: "Order failed" }, { status: 500 });
    }
}
