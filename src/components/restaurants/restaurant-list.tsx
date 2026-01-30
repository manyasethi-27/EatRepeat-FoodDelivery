"use client"
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Star, Clock, Bike, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export function RestaurantList() {
    const searchParams = useSearchParams();
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    // In a real app we'd define a proper type
    const [restaurants, setRestaurants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRestaurants() {
            setLoading(true);
            try {
                // Construct URL with params
                const params = new URLSearchParams();
                if (search) params.set("search", search);

                const res = await fetch(`/api/restaurants?${params.toString()}`);
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setRestaurants(data);
            } catch (error) {
                console.error("Error fetching restaurants:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchRestaurants();
    }, [search]); // Re-fetch when search changes. Category client-side filter still runs on result.

    const filteredRestaurants = restaurants.filter(r => {
        // 1. Text Search (Already handled by API mostly, but good to have)
        // 2. Category / Cuisine
        const cuisineFilter = searchParams.getAll("cuisine");
        const categoryFilter = searchParams.get("category");

        let matchesCategory = true;
        if (categoryFilter) {
            matchesCategory = r.tags.some((tag: string) => tag.toLowerCase() === categoryFilter.toLowerCase());
        }

        let matchesCuisine = true;
        if (cuisineFilter.length > 0) {
            matchesCuisine = r.tags.some((tag: string) => cuisineFilter.includes(tag));
        }

        // 3. Rating
        const minRating = searchParams.get("minRating");
        let matchesRating = true;
        if (minRating) {
            matchesRating = r.rating >= parseFloat(minRating);
        }

        return matchesCategory && matchesCuisine && matchesRating;
    }).sort((a, b) => {
        const sort = searchParams.get("sort");
        if (sort === "rating") return b.rating - a.rating;
        if (sort === "delivery") return parseInt(a.time) - parseInt(b.time); // Rough estimate '20-30' -> 20
        return 0; // relevance
    });

    if (loading) {
        return (
            <div className="flex-1 flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="flex-1">
            <div className="mb-6">
                <h1 className="text-2xl font-bold font-heading">
                    {search ? `Results for "${search}"` : (category ? `${category} Restaurants` : "Restaurants near you")}
                </h1>
                <p className="text-muted-foreground">
                    {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'restaurant' : 'restaurants'} found
                </p>
            </div>

            {filteredRestaurants.length === 0 ? (
                <div className="text-center py-20 bg-muted/30 rounded-lg">
                    <p className="text-lg font-medium">No restaurants found for "{category}"</p>
                    <Link href="/restaurants">
                        <span className="text-primary hover:underline mt-2 inline-block">View all restaurants</span>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredRestaurants.map((rest, index) => (
                            <motion.div
                                key={rest.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Link href={`/restaurants/${rest.id}`}>
                                    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-background cursor-pointer h-full flex flex-col">
                                        <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
                                            <Image
                                                src={rest.image}
                                                alt={rest.name}
                                                fill
                                                className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <Badge className="absolute top-3 right-3 bg-white/90 text-black backdrop-blur-sm shadow-sm gap-1 hover:bg-white text-xs px-2 py-1">
                                                <Clock className="w-3 h-3 text-green-600" /> {rest.time}
                                            </Badge>
                                            {rest.promoted && (
                                                <Badge className="absolute top-3 left-3 bg-primary text-white text-[10px] uppercase font-bold tracking-wide">
                                                    Promoted
                                                </Badge>
                                            )}
                                        </div>
                                        <CardHeader className="p-4 pb-2 flex-grow">
                                            <div className="flex justify-between items-start">
                                                <CardTitle className="text-lg group-hover:text-primary transition-colors">{rest.name}</CardTitle>
                                                <Badge variant="success" className="gap-1 px-1.5 h-6 text-xs">
                                                    {rest.rating} <Star className="w-3 h-3 fill-current" />
                                                </Badge>
                                            </div>
                                            <CardDescription className="line-clamp-1">{rest.tags.join(" • ")}</CardDescription>
                                        </CardHeader>
                                        <CardFooter className="p-4 pt-0 border-t border-dashed mt-auto">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-3 w-full">
                                                <Bike className="w-3 h-3" />
                                                <span>{rest.deliveryFee === 0 ? <span className="text-green-600 font-medium">Free Delivery</span> : `$${rest.deliveryFee.toFixed(2)} delivery`}</span>
                                            </div>
                                        </CardFooter>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    )
}
