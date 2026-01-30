"use client"
import { Star, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function RestaurantHeader() {
    return (
        <div className="relative h-64 md:h-80 w-full bg-muted">
            {/* Background Image Placeholder - using a div with color/gradient if image fails, or img tag */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80"
                    alt="Restaurant Banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 text-white">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                        <div>
                            <h1 className="text-3xl md:text-5xl font-bold font-heading mb-2">Burger King</h1>
                            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-200">
                                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> 123 Food Street, NY</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 30-40 min</span>
                                <span>American • Burgers • Fast Food</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col items-end">
                                <span className="text-3xl font-bold text-green-400">4.5</span>
                                <span className="text-xs text-gray-300">1k+ Ratings</span>
                            </div>
                            {/* Could add Favorite button here */}
                        </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                        <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none">Free Delivery</Badge>
                        <Badge variant="secondary" className="bg-orange-500/80 hover:bg-orange-500/90 text-white border-none">Best Seller</Badge>
                    </div>
                </div>
            </div>
        </div>
    )
}
