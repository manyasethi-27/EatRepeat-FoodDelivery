"use client"
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Pizza, Coffee, IceCream, Soup, Carrot, UtensilsCrossed, Sandwich, Ham, EggFried } from "lucide-react";

// Updated data with Lucide icons
const categories = [
    { name: "Breakfast", icon: EggFried, color: "text-yellow-600", bg: "bg-yellow-50" }, // New Requested Category
    { name: "Pizza", icon: Pizza, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "Burger", icon: Ham, color: "text-red-500", bg: "bg-red-50" },
    { name: "Sushi", icon: UtensilsCrossed, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Asian", icon: Soup, color: "text-yellow-500", bg: "bg-yellow-50" },
    { name: "Tacos", icon: Sandwich, color: "text-green-500", bg: "bg-green-50" },
    { name: "Vegan", icon: Carrot, color: "text-emerald-500", bg: "bg-emerald-50" },
    { name: "Dessert", icon: IceCream, color: "text-pink-500", bg: "bg-pink-50" },
];

export function Categories() {
    return (
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-20">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold font-heading">What's on your mind?</h2>
                <div className="flex gap-2">
                    {/* Navigation arrows could go here */}
                </div>
            </div>

            <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
                {categories.map((cat, index) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Link href={`/restaurants?category=${cat.name}`}>
                            <Card className={`hover:shadow-lg transition-all cursor-pointer border-none ${cat.bg} hover:brightness-95 group h-full`}>
                                <CardContent className="flex flex-col items-center justify-center p-4 gap-3 h-full aspect-square md:aspect-auto">
                                    <div className={`p-3 rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform duration-300 ${cat.color}`}>
                                        <cat.icon className="w-8 h-8" strokeWidth={1.5} />
                                    </div>
                                    <span className="font-semibold text-sm text-center text-foreground/80 group-hover:text-foreground">{cat.name}</span>
                                </CardContent>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
