import React from 'react';
import { Container } from '@/components/ui/container';
import { motion } from 'framer-motion';

export function About() {
    return (
        <div className="bg-background min-h-screen">
            {/* About Hero */}
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2874&auto=format&fit=crop')" }} // Market/Grains
                >
                    <div className="absolute inset-0 bg-black/60" />
                </div>
                <Container className="relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-4"
                    >
                        Our Journey
                    </motion.h1>
                    <p className="text-xl max-w-2xl mx-auto text-gray-200">
                        From a small village chakki to your kitchen - preserving tradition since 1995.
                    </p>
                </Container>
            </section>

            {/* Story Section */}
            <section className="py-20">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-serif font-bold text-primary">Rooted in Tradition</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                At Apni Flour Mills, we believe that good health starts with pure ingredients. Our journey began three decades ago with a single stone grinder (Chakki) and a mission: to provide flour that tastes like it used to.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Today, we partner with over 500 organic farmers across Madhya Pradesh to source the finest Sharbati wheat. We ensure fair prices for farmers and the highest quality for you.
                            </p>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2882&auto=format&fit=crop"
                                alt="Farmer in wheat field"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Timeline Placeholder */}
            <section className="py-20 bg-accent/10">
                <Container className="text-center">
                    <h2 className="text-3xl font-serif font-bold mb-10">From Farm to Fork</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {['Sourcing', 'Cleaning', 'Stone Grinding', 'Packing'].map((step, i) => (
                            <div key={i} className="bg-background p-6 rounded-lg shadow-sm border border-border">
                                <span className="text-4xl font-bold text-primary/20 block mb-2">0{i + 1}</span>
                                <h3 className="text-xl font-bold">{step}</h3>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
