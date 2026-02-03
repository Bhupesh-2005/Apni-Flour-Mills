import React, { useEffect, useState } from 'react';
import { Container } from '@/components/ui/container';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { fetchProducts } from '@/services/api';
import { Link } from 'react-router-dom';

export function FeaturedProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProducts();
                setProducts(data);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                // Fallback to empty or error state, for now we just show nothing or error
                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    return (
        <section className="py-20 bg-background" id="products">
            <Container>
                <div className="flex items-end justify-between mb-12">
                    <div className="space-y-2">
                        <h2 className="text-4xl font-serif font-bold text-foreground">Our Best Sellers</h2>
                        <p className="text-muted-foreground text-lg max-w-xl">Handpicked grains, ground to perfection for your daily nutrition.</p>
                    </div>
                    <Link to="/products" className="hidden md:block">
                        <Button variant="link" className="text-primary">
                            View All Products <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary h-10 w-10" /></div>
                ) : error ? (
                    <div className="text-center text-red-500 py-10">{error}</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products
                            .filter(p => p.name === "Fresh Chakki Atta" || p.name === "Broken Wheat (Dalia)")
                            .map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                    </div>
                )}

                <div className="mt-12 text-center md:hidden">
                    <Link to="/products">
                        <Button variant="outline">View All Products</Button>
                    </Link>
                </div>
            </Container>
        </section>
    );
}
