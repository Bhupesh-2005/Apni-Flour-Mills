import React from 'react';
import { Container } from '@/components/ui/container';
import { NutritionAssistant } from '@/components/products/NutritionAssistant';

export function Products() {
    return (
        <div className="pt-20">
            <NutritionAssistant />
            <section className="bg-primary/10 py-12">
                <Container>
                    <h1 className="text-5xl font-serif font-bold text-primary mb-4">Our Products</h1>
                    <p className="text-lg text-muted-foreground">Explore our range of premium flours and grains.</p>
                </Container>
            </section>
            <AllProductsList />
        </div>
    );
}

import { useEffect, useState } from 'react';
import { ProductCard } from '@/components/products/ProductCard';
import { fetchProducts } from '@/services/api';
import { Loader2 } from 'lucide-react';

function AllProductsList() {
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
                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary h-10 w-10" /></div>;
    if (error) return <div className="text-center text-red-500 py-10">{error}</div>;

    return (
        <section className="py-12">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
