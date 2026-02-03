import React from 'react';
import { Container } from '@/components/ui/container';
import { Wheat, ShieldCheck, Microscope, Award } from 'lucide-react';

const visibleBadges = [
    { icon: Wheat, title: "100% Sharbati Wheat", desc: "Sourced from MP's finest fields" },
    { icon: Award, title: "Traditional Chakki", desc: "Stone-ground for nutrient retention" },
    { icon: ShieldCheck, title: "No Preservatives", desc: "100% natural and safe" },
    { icon: Microscope, title: "Lab Tested", desc: "Certified for purity & hygiene" },
];

export function TrustBadges() {
    return (
        <section className="py-16 bg-accent/20">
            <Container>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {visibleBadges.map((badge, index) => (
                        <div key={index} className="flex flex-col items-center text-center space-y-3 p-4 bg-background rounded-xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <badge.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="font-serif font-bold text-lg text-foreground">{badge.title}</h3>
                            <p className="text-sm text-muted-foreground">{badge.desc}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
