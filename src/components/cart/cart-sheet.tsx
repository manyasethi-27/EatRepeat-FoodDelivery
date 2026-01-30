"use client"

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/use-cart-store";
import Image from "next/image";

interface CartSheetProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartSheet({ isOpen, onClose }: CartSheetProps) {
    const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items,
                    total: getTotal(),
                    customer: { email: "demo@user.com", name: "Demo User" } // In real map this would come from Auth context
                })
            });

            const data = await res.json();

            if (data.success) {
                setOrderSuccess(data.orderId);
                clearCart();
            }
        } catch (error) {
            console.error("Checkout failed", error);
        } finally {
            setIsCheckingOut(false);
        }
    };

    const handleClose = () => {
        setOrderSuccess(null);
        onClose();
    };

    if (!isMounted) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col border-l border-border/50"
                    >
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-xl font-bold font-heading flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                {orderSuccess ? 'Order Confirmed' : 'My Cart'}
                            </h2>
                            <Button variant="ghost" size="icon" onClick={handleClose} className="rounded-full hover:bg-muted">
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            {orderSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center space-y-6"
                                >
                                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4 animate-in zoom-in duration-500">
                                        <CheckCircle2 className="w-12 h-12" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-green-700">Order Placed!</h3>
                                        <p className="text-muted-foreground">Your order has been successfully placed.</p>
                                        <p className="font-mono text-sm bg-muted/50 py-1 px-3 rounded inline-block">ID: {orderSuccess}</p>
                                    </div>
                                    <Button onClick={handleClose} className="mt-8 w-full max-w-xs">
                                        Continue Shopping
                                    </Button>
                                </motion.div>
                            ) : items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center opacity-50">
                                        <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xl font-semibold">Your cart is empty</p>
                                        <p className="text-muted-foreground text-sm max-w-[250px]">
                                            Looks like you haven't added anything to your cart yet.
                                        </p>
                                    </div>
                                    <Button onClick={onClose} className="mt-4">Start Browsing</Button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-border/50">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-semibold line-clamp-1">{item.name}</h4>
                                                        <p className="text-sm text-primary font-bold">₹{item.price}</p>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                                        onClick={() => removeItem(item.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center gap-1 bg-muted/50 rounded-md p-0.5 border">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="p-1 hover:bg-background rounded-sm transition-colors"
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="p-1 hover:bg-background rounded-sm transition-colors"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                    <div className="text-sm font-medium ml-auto">
                                                        ₹{item.price * item.quantity}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {items.length > 0 && !orderSuccess && (
                            <div className="p-6 border-t bg-muted/10 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span className="font-medium">₹{getTotal()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Delivery Fee</span>
                                        <span className="font-medium text-green-600">Free</span>
                                    </div>
                                    <div className="pt-2 flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span className="text-primary">₹{getTotal()}</span>
                                    </div>
                                </div>
                                <Button
                                    className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20"
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                >
                                    {isCheckingOut ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                                        </span>
                                    ) : (
                                        "Checkout"
                                    )}
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
