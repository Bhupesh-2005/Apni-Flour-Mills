import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, CreditCard } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useNavigate } from 'react-router-dom';

export function ProductCard({ product }) {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        addToCart(product);
    };

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/checkout');
    };

    return (
        <div className="group relative bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
            {/* Image Container */}
            <div className="aspect-[4/5] overflow-hidden bg-gray-100 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="p-5 space-y-3 flex-1 flex flex-col">
                <div className="space-y-1 flex-1">
                    <p className="text-xs text-primary font-medium tracking-wider uppercase">{product.category}</p>
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <p className="text-muted-foreground text-sm">1kg</p>
                    {/* Price hidden as requested */}
                </div>

                {/* Buttons - Always visible as per request "under each product" */}
                <div className="pt-4 grid grid-cols-2 gap-2">
                    <Button variant="outline" className="w-full" size="sm" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 h-4 w-4" /> Add
                    </Button>
                    <Button className="w-full" size="sm" onClick={handleBuyNow}>
                        Buy Now
                    </Button>
                </div>
            </div>
        </div>
    );
}
