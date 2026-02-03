import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

// Simple Input component if ui/input doesn't exist, but purely based on imports in other files it might.
// However, I haven't checked components/ui/input. I will assume standard HTML or standard tailwind classes just in case, 
// to avoid errors if Input is not exported. But ProductCard used Button from ui/button so likely a shadcn-like setup.
// I will use standard inputs with tailwind classes for safety or check files?
// Let's use check first? No, I'll write standard styled inputs to be safe.

export function Checkout() {
    const { cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        phone: '',
    });

    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate Order Placement
        alert(`Order placed successfully via ${paymentMethod}! Total: ₹${total}`);
        clearCart();
        navigate('/');
    };

    if (cartItems.length === 0) {
        return (
            <Container>
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-bold">Cart is empty</h2>
                    <Button onClick={() => navigate('/products')} className="mt-4">Go to Products</Button>
                </div>
            </Container>
        );
    }

    return (
        <section className="py-20 bg-background">
            <Container>
                <h1 className="text-4xl font-serif font-bold mb-8">Checkout</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <div className="space-y-8">
                        <div className="bg-card p-6 rounded-lg border">
                            <h2 className="text-xl font-bold mb-4">Shipping Details</h2>
                            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Full Name</label>
                                    <input required name="name" onChange={handleChange} className="w-full p-2 border rounded bg-background" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email</label>
                                    <input required type="email" name="email" onChange={handleChange} className="w-full p-2 border rounded bg-background" />
                                </div>

                                {paymentMethod !== 'takeaway' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Address</label>
                                            <input required name="address" onChange={handleChange} className="w-full p-2 border rounded bg-background" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">City</label>
                                            <input required name="city" onChange={handleChange} className="w-full p-2 border rounded bg-background" />
                                        </div>
                                    </>
                                )}

                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone</label>
                                    <input required name="phone" onChange={handleChange} className="w-full p-2 border rounded bg-background" />
                                </div>
                            </form>
                        </div>

                        <div className="bg-card p-6 rounded-lg border">
                            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                            <div className="space-y-3">
                                <label className="flex items-center space-x-3 p-3 border rounded cursor-pointer hover:bg-accent">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="upi"
                                        checked={paymentMethod === 'upi'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>UPI / NetBanking</span>
                                </label>
                                <label className="flex items-center space-x-3 p-3 border rounded cursor-pointer hover:bg-accent">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>Cash on Delivery (COD)</span>
                                </label>
                                <label className="flex items-center space-x-3 p-3 border rounded cursor-pointer hover:bg-accent">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="takeaway"
                                        checked={paymentMethod === 'takeaway'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>Takeaway From Shop</span>
                                </label>
                            </div>
                            {paymentMethod === 'takeaway' && (
                                <div className="mt-4 p-4 bg-muted/50 rounded text-sm">
                                    Please collect your order within 24 hours from: <br />
                                    <strong>Apni Flour Mills</strong><br />
                                    123 Market Road, City Center
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <div className="bg-card p-6 rounded-lg border sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="space-y-4 max-h-96 overflow-auto mb-4">
                                {cartItems.map((item) => (
                                    <div key={item._id} className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-3">
                                            <img src={item.image} alt={item.name} className="h-10 w-10 object-cover rounded" />
                                            <span>{item.name} x {item.qty}</span>
                                        </div>
                                        <span>₹{item.price * item.qty}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t pt-4 font-bold text-lg flex justify-between">
                                <span>Total Payable</span>
                                <span>₹{total}</span>
                            </div>

                            <Button type="submit" form="checkout-form" className="w-full mt-6" size="lg">
                                {paymentMethod === 'cod' ? 'Place Order' : paymentMethod === 'takeaway' ? 'Book Takeaway' : 'Pay Now'}
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
