import { NextResponse } from 'next/server';
import { getRestaurants } from '@/lib/db-utils';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');

    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay

    let restaurants = await getRestaurants();

    if (search) {
        const query = search.toLowerCase();
        restaurants = restaurants.filter((r: any) =>
            r.name.toLowerCase().includes(query) ||
            r.tags.some((tag: string) => tag.toLowerCase().includes(query))
        );
    }

    return NextResponse.json(restaurants);
}
