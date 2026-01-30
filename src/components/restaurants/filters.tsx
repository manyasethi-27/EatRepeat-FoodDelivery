"use client"
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter, useSearchParams } from "next/navigation";

export function RestaurantFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentSort = searchParams.get("sort") || "relevance";
    const currentCuisines = searchParams.getAll("cuisine");
    const currentRating = searchParams.get("minRating");

    const updateFilter = (key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value === null) {
            params.delete(key);
        } else {
            if (key === 'cuisine') {
                if (params.getAll('cuisine').includes(value)) {
                    params.delete('cuisine', value);
                } else {
                    params.append('cuisine', value);
                }
            } else {
                params.set(key, value);
            }
        }

        router.push(`/restaurants?${params.toString()}`);
    };

    const toggleCuisine = (cuisine: string) => {
        const params = new URLSearchParams(searchParams.toString());
        const existing = params.getAll("cuisine");

        params.delete("cuisine");

        if (existing.includes(cuisine)) {
            existing.filter(c => c !== cuisine).forEach(c => params.append("cuisine", c));
        } else {
            [...existing, cuisine].forEach(c => params.append("cuisine", c));
        }

        router.push(`/restaurants?${params.toString()}`);
    }

    return (
        <div className="w-full md:w-64 space-y-8 sticky top-24 h-fit hidden md:block">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">Filters</h3>
                    {(currentSort !== 'relevance' || currentCuisines.length > 0 || currentRating) && (
                        <Button variant="link" onClick={() => router.push('/restaurants')} className="text-xs p-0 h-auto text-muted-foreground">
                            Reset
                        </Button>
                    )}
                </div>

                <div className="space-y-2">
                    <h4 className="font-medium text-sm">Sort By</h4>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="sort"
                                id="relevance"
                                checked={currentSort === 'relevance'}
                                onChange={() => updateFilter('sort', 'relevance')}
                                className="accent-primary"
                            />
                            <label htmlFor="relevance" className="text-sm cursor-pointer">Relevance</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="sort"
                                id="rating"
                                checked={currentSort === 'rating'}
                                onChange={() => updateFilter('sort', 'rating')}
                                className="accent-primary"
                            />
                            <label htmlFor="rating" className="text-sm cursor-pointer">Rating (High to Low)</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="sort"
                                id="delivery"
                                checked={currentSort === 'delivery'}
                                onChange={() => updateFilter('sort', 'delivery')}
                                className="accent-primary"
                            />
                            <label htmlFor="delivery" className="text-sm cursor-pointer">Delivery Time</label>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <h4 className="font-medium text-sm">Cuisines</h4>
                    <div className="flex flex-wrap gap-2">
                        {["Italian", "Chinese", "Mexican", "Indian", "Healthy", "Burgers", "Breakfast"].map(c => {
                            const isSelected = currentCuisines.includes(c);
                            return (
                                <Badge
                                    key={c}
                                    variant={isSelected ? "default" : "outline"}
                                    className={`cursor-pointer transition-all ${isSelected ? 'bg-primary border-primary' : 'hover:border-primary/50'}`}
                                    onClick={() => toggleCuisine(c)}
                                >
                                    {c}
                                </Badge>
                            )
                        })}
                    </div>
                </div>

                <div className="space-y-2">
                    <h4 className="font-medium text-sm">Rating</h4>
                    <div className="flex gap-2">
                        <Button
                            variant={currentRating === '4.0' ? "default" : "outline"}
                            size="sm"
                            className="rounded-full text-xs"
                            onClick={() => updateFilter('minRating', currentRating === '4.0' ? null : '4.0')}
                        >
                            4.0+
                        </Button>
                        <Button
                            variant={currentRating === '4.5' ? "default" : "outline"}
                            size="sm"
                            className="rounded-full text-xs"
                            onClick={() => updateFilter('minRating', currentRating === '4.5' ? null : '4.5')}
                        >
                            4.5+
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
