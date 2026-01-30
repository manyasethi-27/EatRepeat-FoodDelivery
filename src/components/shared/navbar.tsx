"use client"
import Link from "next/link"
import { Search, ShoppingCart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/store/use-cart-store"
import { CartSheet } from "@/components/cart/cart-sheet"
import { useAuth } from "@/context/auth-context"
import { useState, useEffect } from "react"

export function Navbar() {
    const { items } = useCartStore();
    const { user, logout } = useAuth();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <>
            <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary font-heading">
                        <span className="text-2xl">🍔</span> FoodDelivery
                    </Link>

                    <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search for restaurants..."
                            className="pl-10 bg-muted/50 focus:bg-background transition-colors"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    const target = e.target as HTMLInputElement;
                                    if (target.value.trim()) {
                                        window.location.href = `/restaurants?search=${encodeURIComponent(target.value)}`;
                                    }
                                }
                            }}
                        />
                    </div>

                    <nav className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative group hover:bg-primary/10 hover:text-primary"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingCart className="h-5 w-5" />
                            {isMounted && cartCount > 0 && (
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] animate-in zoom-in" variant="destructive">
                                    {cartCount}
                                </Badge>
                            )}
                        </Button>

                        {/* Auth Buttons */}
                        <div className="hidden md:flex gap-2 items-center">
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium">Hello, {user.name}</span>
                                    <Button variant="ghost" onClick={logout} className="text-muted-foreground hover:text-destructive">
                                        Log out
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button variant="ghost">Log in</Button>
                                    </Link>
                                    <Link href="/signup">
                                        <Button className="bg-primary hover:bg-primary/90 text-white shadow-md">Sign up</Button>
                                    </Link>
                                </>
                            )}
                        </div>

                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </nav>
                </div>
            </header>
            <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    )
}
