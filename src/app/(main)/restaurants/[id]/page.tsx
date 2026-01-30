"use client"

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Star, Clock, MapPin, ChevronLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItem } from "@/components/menu/menu-item";
import { motion, AnimatePresence } from "framer-motion";

export default function RestaurantDetails() {
    const params = useParams();
    const id = params?.id as string;
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        async function fetchData() {
            try {
                const res = await fetch(`/api/restaurants/${id}`);
                if (!res.ok) throw new Error("Failed to fetch");
                const json = await res.json();
                setData(json);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [id]);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!data) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <div className="bg-muted/30 p-6 rounded-full mb-6">
                    <Clock className="w-12 h-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold font-heading mb-2">Restaurant not available right now</h2>
                <p className="text-muted-foreground max-w-md mb-8">
                    We couldn't find the restaurant you're looking for. It might have closed or doesn't exist.
                </p>
                <Link href="/restaurants">
                    <Button size="lg" className="rounded-full">
                        Browse other restaurants
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Banner with Parallax-like effect would be cool, keeping it simple but smooth for now */}
            <div className="relative h-[250px] md:h-[400px] w-full overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <img src={data.image} alt={data.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-4 left-4 md:top-8 md:left-8 z-10"
                >
                    <Link href="/restaurants">
                        <Button variant="secondary" size="sm" className="gap-2 rounded-full hover:bg-white/90 backdrop-blur-sm bg-white/80 text-black border-none shadow-lg">
                            <ChevronLeft className="w-4 h-4" /> Back
                        </Button>
                    </Link>
                </motion.div>

                <div className="absolute bottom-0 left-0 w-full p-4 md:p-10 text-white z-10">
                    <div className="container mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-bold font-heading mb-3 tracking-tight"
                        >
                            {data.name}
                        </motion.h1>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-wrap gap-4 items-center text-sm md:text-base text-gray-100"
                        >
                            <span className="flex items-center gap-1 bg-green-500 px-3 py-1 rounded-full text-white font-bold text-xs shadow-md">
                                {data.rating} <Star className="w-3 h-3 fill-current" />
                            </span>
                            <span className="flex items-center gap-1 bg-black/30 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                                <Clock className="w-4 h-4 text-orange-300" /> {data.time}
                            </span>
                            <span className="flex items-center gap-1 bg-black/30 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                                <MapPin className="w-4 h-4 text-red-300" /> 2.5 km away
                            </span>
                            <span className="hidden md:inline text-white/60">•</span>
                            <span className="text-gray-200 font-medium">{data.tags.join(", ")}</span>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold font-heading text-foreground">Menu</h2>
                    <div className="text-sm text-muted-foreground">{data.menu.length} items</div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                    {data.menu.map((item: any) => (
                        <motion.div key={item.id} variants={itemVariants}>
                            <MenuItem
                                name={item.name}
                                description={item.description}
                                price={item.price}
                                image={item.image}
                                isVeg={item.isVeg}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
