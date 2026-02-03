import React, { useState } from 'react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Clock, ChefHat, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const recipes = [
    { id: 1, title: 'Soft Sharbati Roti', category: 'Roti', time: '20 min', difficulty: 'Easy', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2871&auto=format&fit=crop' },
    { id: 2, title: 'Multigrain Paratha', category: 'Roti', time: '30 min', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=2787&auto=format&fit=crop' },
    { id: 3, title: 'Besan Chilla', category: 'Snacks', time: '15 min', difficulty: 'Easy', image: 'https://plus.unsplash.com/premium_photo-1695297516676-e109f2258aa5?q=80&w=2940&auto=format&fit=crop' },
    { id: 4, title: 'Wheat Halwa', category: 'Dessert', time: '40 min', difficulty: 'Hard', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=2874&auto=format&fit=crop' },
    { id: 5, title: 'Whole Wheat Momos', category: 'Snacks', time: '60 min', difficulty: 'Hard', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=2787&auto=format&fit=crop' }, // Placeholder image
    { id: 6, title: 'Puri Bhaji', category: 'Roti', time: '45 min', difficulty: 'Medium', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2940&auto=format&fit=crop' },
];

const categories = ['All', 'Roti', 'Snacks', 'Dessert'];

export function Recipes() {
    const [filter, setFilter] = useState('All');

    const filteredRecipes = filter === 'All' ? recipes : recipes.filter(r => r.category === filter);

    return (
        <div className="pt-20 pb-20 min-h-screen bg-background">
            <section className="py-12 bg-secondary/10 mb-12">
                <Container className="text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Recipes from the Heart</h1>
                    <p className="text-lg text-muted-foreground">Discover delicious traditional recipes using our fresh flours.</p>
                </Container>
            </section>

            <Container>
                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            variant={filter === cat ? 'default' : 'outline'}
                            onClick={() => setFilter(cat)}
                            className="rounded-full"
                        >
                            {cat}
                        </Button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredRecipes.map((recipe) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                key={recipe.id}
                                className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                            >
                                <div className="aspect-video overflow-hidden">
                                    <img
                                        src={recipe.image}
                                        alt={recipe.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">{recipe.category}</span>
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <Clock className="w-3 h-3" /> {recipe.time}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold font-serif mb-3 group-hover:text-primary transition-colors">{recipe.title}</h3>
                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1"><ChefHat className="w-4 h-4" /> {recipe.difficulty}</span>
                                        <Button variant="link" size="sm" className="p-0 h-auto">View Recipe</Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </Container>
        </div>
    );
}
