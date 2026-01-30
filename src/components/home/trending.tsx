"use client"
import { Star, Clock, Loader2 } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Trending() {
    const [restaurants, setRestaurants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTrending() {
            try {
                const res = await fetch('/api/restaurants');
                const data = await res.json();
                // Simulating "Trending" by taking high rated ones
                const trending = data
                    .filter((r: any) => r.rating >= 4.5)
                    .slice(0, 4);
                setRestaurants(trending);
            } catch (error) {
                console.error("Failed to fetch trending", error);
            } finally {
                setLoading(false);
            }
        }
        fetchTrending();
    }, []);

    if (loading) {
        return (
            <section className="container mx-auto px-4 md:px-6 py-12 md:py-16 bg-muted/30 rounded-3xl my-8 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-16 bg-muted/30 rounded-3xl my-8">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold font-heading">Trending Restaurants</h2>
                <Link href="/restaurants">
                    <Button variant="link" className="text-primary font-semibold">View all restaurants</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {restaurants.map((rest, index) => (
                    <Link href={`/restaurants/${rest.id}`} key={rest.id}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-background cursor-pointer h-full flex flex-col">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={rest.image}
                                        alt={rest.name}
                                        fill
                                        className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <Badge className="absolute top-3 right-3 bg-white/90 text-black backdrop-blur-sm shadow-sm gap-1 hover:bg-white">
                                        <Clock className="w-3 h-3 text-green-600" /> {rest.time}
                                    </Badge>
                                    {rest.promoted && (
                                        <Badge className="absolute top-3 left-3 bg-primary text-white shadow-sm">
                                            Promoted
                                        </Badge>
                                    )}
                                </div>
                                <CardHeader className="p-4 pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-lg">{rest.name}</CardTitle>
                                        <Badge variant={rest.rating >= 4.5 ? "default" : "secondary"} className="gap-1 px-1.5 h-6 bg-green-600 hover:bg-green-700">
                                            {rest.rating} <Star className="w-3 h-3 fill-current" />
                                        </Badge>
                                    </div>
                                    <CardDescription className="line-clamp-1">{rest.tags.join(" • ")}</CardDescription>
                                </CardHeader>
                                <CardFooter className="p-4 pt-2 mt-auto">
                                    <div className="text-xs text-muted-foreground">
                                        {rest.deliveryFee === 0 ? (
                                            <span className="text-green-600 font-medium">Free Delivery</span>
                                        ) : (
                                            `$${rest.deliveryFee.toFixed(2)} Delivery`
                                        )}
                                    </div>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </section>
    )
}
