"use client"
import { motion } from "framer-motion";
import { Search, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroSection() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = () => {
        if (query.trim()) {
            router.push(`/restaurants?search=${encodeURIComponent(query)}`);
        }
    };

    return (
        <section className="relative w-full py-20 lg:py-32 overflow-hidden bg-background">
            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">

                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/50 text-orange-600 font-medium text-sm mb-6 border border-orange-200">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                            </span>
                            #1 Food Delivery App
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-foreground mb-6 leading-[1.1]">
                            Delicious Food, <br />
                            <span className="text-primary relative inline-block">
                                Delivered To You.
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                </svg>
                            </span>
                        </h1>

                        <p className="max-w-[700px] mx-auto lg:mx-0 text-muted-foreground md:text-xl lg:text-lg xl:text-xl mb-10 leading-relaxed">
                            Order from the best restaurants in town. Fast delivery, hot food, and great service right to your doorstep.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex w-full max-w-xl mx-auto lg:mx-0 items-center p-2 bg-background rounded-full shadow-xl border border-border/50 ring-1 ring-black/5"
                    >
                        <div className="pl-4 hidden sm:block">
                            <MapPin className="text-primary w-5 h-5" />
                        </div>
                        <Input
                            type="text"
                            placeholder="Search for restaurants..."
                            className="border-0 shadow-none focus-visible:ring-0 px-4 h-11 text-base bg-transparent truncate"
                            style={{ fontSize: '16px' }}
                            value={query} // Using same input for search for now as verified in design
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                        <Button onClick={handleSearch} size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white shadow-md transition-transform hover:scale-105 shrink-0">
                            Find Food
                        </Button>
                    </motion.div>
                </div>

                {/* Visuals */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 relative w-full max-w-[500px] lg:max-w-none aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center"
                >
                    {/* Main Image Circle */}
                    <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-gradient-to-tr from-orange-100 to-orange-50 rounded-full flex items-center justify-center p-8 z-10 shadow-2xl shadow-orange-500/10">
                        {/* Using a placeholder from unsplash that looks like a food plate */}
                        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-inner animate-spin-slow">
                            <Image
                                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
                                alt="Delicious Salad"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="absolute -left-4 top-1/2 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-border/50 max-w-[180px]"
                        >
                            <div className="bg-green-100 p-2 rounded-lg text-green-600">
                                <Star className="w-5 h-5 fill-current" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">4.9 Rating</p>
                                <p className="text-xs text-muted-foreground">Best in Taste</p>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                            className="absolute -right-4 bottom-1/4 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-border/50"
                        >
                            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0-9-9c0 1.485.393 2.893 1.076 4.116L3 21l4.884-1.076A9 9 0 0 0 12 21Z" /></svg>
                            </div>
                            <div>
                                <p className="font-bold text-sm">Fast Delivery</p>
                                <p className="text-xs text-muted-foreground">in 30 mins</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[100px] opacity-60" />
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-orange-200/50 rounded-full blur-[100px] opacity-30" />
            </div>
        </section>
    )
}
