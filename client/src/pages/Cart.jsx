import React from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
    const { cartItems, removeFromCart, updateQty } = useCart();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    return (
        <section className="py-20 bg-background min-h-[60vh]">
            <Container>
                <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Your Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-xl text-muted-foreground mb-4">Your cart is empty.</p>
                        <Link to="/products">
                            <Button>Continue Shopping</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item._id} className="flex gap-4 p-4 border rounded-lg bg-card">
                                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="font-medium text-lg">{item.name}</h3>
                                                <p className="text-sm text-muted-foreground">{item.category}</p>
                                            </div>
                                            <p className="font-bold">₹{item.price}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQty(item._id, item.qty - 1)} disabled={item.qty <= 1}>
                                                    <Minus className="h-3 w-3" />
                                                </Button>
                                                <span className="w-8 text-center">{item.qty}</span>
                                                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQty(item._id, item.qty + 1)}>
                                                    <Plus className="h-3 w-3" />
                                                </Button>
                                            </div>
                                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive/90" onClick={() => removeFromCart(item._id)}>
                                                <Trash2 className="h-4 w-4 mr-2" /> Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="lg:col-span-1">
                            <div className="p-6 border rounded-lg bg-card sticky top-24">
                                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>₹{total}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>
                                </div>
                                <Link to="/checkout">
                                    <Button className="w-full" size="lg">Proceed to Checkout</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </Container>
        </section>
    );
}
