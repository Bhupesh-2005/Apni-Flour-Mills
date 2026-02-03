import React from 'react';
import { Container } from '@/components/ui/container';
import { FreshnessTracker } from '@/components/quality/FreshnessTracker';
import { motion } from 'framer-motion';

const steps = [
    { id: 1, title: 'Ethical Sourcing', desc: 'Directly from organic farmers in MP.' },
    { id: 2, title: 'Rigorous Cleaning', desc: '3-stage electronic sorting system.' },
    { id: 3, title: 'Slow Stone Grinding', desc: 'Traditional Chakki at low RPM (Cold Press).' },
    { id: 4, title: 'Quality Assurance', desc: 'Lab tested for gluten and purity.' },
    { id: 5, title: 'Hygienic Packing', desc: 'Touch-free automated packaging.' },
];

export function Quality() {
    return (
        <div className="pt-20 bg-background min-h-screen">
            <section className="bg-primary/5 py-16">
                <Container className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Quality You Can Trace</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Transparency is our promise. Track your pack's journey or learn about our traditional process.
                    </p>
                </Container>
            </section>

            <Container className="py-20 lg:grid lg:grid-cols-2 lg:gap-20 items-start">

                {/* Freshness Tracker Side */}
                <div className="mb-16 lg:mb-0 space-y-8">
                    <div className="bg-secondary/5 rounded-2xl p-8 border border-secondary/10">
                        <h2 className="text-2xl font-serif font-bold mb-4 text-center">Verify Your Pack</h2>
                        <FreshnessTracker />
                        <p className="text-xs text-center text-muted-foreground mt-4">Try checking 'BATCH001'</p>
                    </div>
                </div>

                {/* Process Animation Side */}
                <div>
                    <h2 className="text-3xl font-serif font-bold mb-8">Our Process</h2>
                    <div className="relative border-l-2 border-primary/20 ml-4 space-y-12 pl-8 py-4">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-0 h-6 w-6 rounded-full bg-primary border-4 border-background flex items-center justify-center text-[10px] text-primary-foreground font-bold font-sans">
                                    {step.id}
                                </span>
                                <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                                <p className="text-muted-foreground">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    );
}
