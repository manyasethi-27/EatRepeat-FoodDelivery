import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCartStore } from "@/store/use-cart-store";

interface MenuItemProps {
    name: string;
    description: string;
    price: number;
    image: string;
    isVeg?: boolean;
}

export function MenuItem({ name, description, price, image, isVeg = false }: MenuItemProps) {
    const { addItem, updateQuantity, items, removeItem } = useCartStore();

    // Find item in cart to get current quantity
    // Note: We need a unique ID for the item. In a real app, this would come from props.
    // For now, I'll generate a consistent ID from the name or require an ID prop.
    // I will assume ID prop might be missing and use name as fallback or required ID in future.
    // Let's rely on name for now as it's unique enough for this demo.
    const itemId = name.toLowerCase().replace(/\s+/g, '-');

    const cartItem = items.find(i => i.id === itemId);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleAdd = () => {
        addItem({
            id: itemId,
            name,
            price,
            image,
        });
    };

    const handleIncrement = () => {
        if (cartItem) updateQuantity(itemId, quantity + 1);
        else handleAdd();
    };

    const handleDecrement = () => {
        if (cartItem) updateQuantity(itemId, quantity - 1);
    };

    return (
        <Card className="flex overflow-hidden border-border/60 hover:border-primary/50 transition-colors shadow-sm bg-card group">
            <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                    <div className="flex items-start justify-between">
                        <div className={`w-4 h-4 rounded-sm border flex items-center justify-center p-0.5 mb-2 ${isVeg ? 'border-green-600' : 'border-red-600'}`}>
                            <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                        </div>
                    </div>
                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{description}</p>
                    <div className="font-semibold text-lg">₹{price}</div>
                </div>
            </div>
            <div className="w-32 h-32 md:w-40 md:h-40 relative shrink-0 overflow-hidden">
                <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 shadow-lg z-10 w-[80%]">
                    {quantity === 0 ? (
                        <Button
                            size="sm"
                            variant="default"
                            className="w-full bg-white text-green-600 hover:bg-gray-50 uppercase font-bold text-xs h-9 border border-gray-100 shadow-md"
                            onClick={handleAdd}
                        >
                            Add
                        </Button>
                    ) : (
                        <div className="flex items-center justify-between bg-green-600 text-white rounded-md h-9 px-1 shadow-md w-full">
                            <button onClick={handleDecrement} className="w-8 h-full flex items-center justify-center hover:bg-green-700 rounded-l transition-colors"><Minus className="w-4 h-4" /></button>
                            <span className="text-sm font-bold flex-1 text-center">{quantity}</span>
                            <button onClick={handleIncrement} className="w-8 h-full flex items-center justify-center hover:bg-green-700 rounded-r transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                    )}
                </div>
                {/* Gradient overlay for better text contrast/button visibility */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
        </Card>
    )
}
