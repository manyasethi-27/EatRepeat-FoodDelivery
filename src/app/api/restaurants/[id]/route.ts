import { NextResponse } from 'next/server';
import { restaurantsData } from '@/lib/data';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    // Await the params to get the value
    const { id } = await params;

    // Simulate DB delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const restaurant = restaurantsData.find(r => r.id.toString() === id);

    if (!restaurant) {
        return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
    }

    return NextResponse.json(restaurant);
}
