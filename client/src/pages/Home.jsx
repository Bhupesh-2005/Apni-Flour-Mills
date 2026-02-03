import React from 'react';
import { Hero } from '@/components/home/Hero';
import { TrustBadges } from '@/components/home/TrustBadges';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';

export function Home() {
    return (
        <div className="space-y-0">
            <Hero />
            <TrustBadges />
            <FeaturedProducts />
            {/* More sections to come */}
        </div>
    );
}
