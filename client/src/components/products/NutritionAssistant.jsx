import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, ArrowRight, Check } from 'lucide-react';

// Since I haven't created a Shadcn Dialog component, I'll build a custom simple modal here or implement Dialog.
// For speed and robustness, I'll build a custom Modal wrapper inside this file or assume a simple implementation.

const questions = [
    {
        id: 1,
        question: "What are you planning to cook?",
        options: [
            { label: "Daily Roti / Indian Bread", next: 2, value: "roti" },
            { label: "Bakery Items (Cake, Biscuits)", next: 3, value: "bakery" },
            { label: "Deep Fried Snacks / Pakoras", next: 3, value: "snacks" },
            { label: "Healthy / fibrous Diet", next: 3, value: "diet" },
        ]
    },
    {
        id: 2,
        question: "What kind of Roti do you prefer?",
        options: [
            { label: "Soft and Fluffy", recommend: "Sharbati Atta" },
            { label: "Crispy / Tandoori", recommend: "Premium Chakki Atta" },
        ]
    }
];

const recommendations = {
    "Sharbati Atta": { name: "Premium Sharbati Atta", reason: "Harvested from Sehore, this flour absorbs more water, making Rotis softer for longer.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2944&auto=format&fit=crop" },
    "Premium Chakki Atta": { name: "Traditional Chakki Atta", reason: "Perfect coarse texture for Tandoori Roti and Parathas.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2944&auto=format&fit=crop" },
    "Maida": { name: "Fine Maida", reason: "Refined wheat flour ideal for cakes, biscuits, and naan.", image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=2600&auto=format&fit=crop" },
    "Besan": { name: "Gram Flour (Besan)", reason: "Made from Chana Dal, perfect for binding pakoras and cheelas.", image: "https://plus.unsplash.com/premium_photo-1671130295823-78f170465794?q=80&w=2600&auto=format&fit=crop" },
    "Multigrain": { name: "Multigrain Flour", reason: "A blend of 7 grains for high fiber and digestion.", image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=2890&auto=format&fit=crop" }
};

export function NutritionAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [history, setHistory] = useState([]); // to go back
    const [result, setResult] = useState(null);

    const handleSelect = (option) => {
        if (option.recommend) {
            setResult(recommendations[option.recommend]);
            setStep('result');
            return;
        }

        // Quick Mapping logic for simplicity if next is 3 (direct recommendation)
        if (option.value === "bakery") {
            setResult(recommendations["Maida"]);
            setStep('result');
        } else if (option.value === "snacks") {
            setResult(recommendations["Besan"]);
            setStep('result');
        } else if (option.value === "diet") {
            setResult(recommendations["Multigrain"]);
            setStep('result');
        } else {
            setStep(option.next);
        }
    };

    const reset = () => {
        setStep(1);
        setResult(null);
    };

    if (!isOpen) {
        return (
            <Button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 rounded-full h-14 w-14 shadow-2xl bg-gradient-to-tr from-primary to-orange-400 hover:scale-110 transition-transform"
            >
                <ChefHat className="h-6 w-6 text-white" />
            </Button>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-background w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-border"
            >
                <div className="p-6 border-b border-border flex justify-between items-center bg-secondary/5">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/20 rounded-full"><ChefHat className="h-5 w-5 text-primary" /></div>
                        <h2 className="font-serif font-bold text-lg">Flour Assistant</h2>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">X</button>
                </div>

                <div className="p-6 min-h-[300px] flex flex-col">
                    {step === 'result' && result ? (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-center space-y-4 flex-1 flex flex-col justify-center"
                        >
                            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-primary/20 shadow-inner">
                                <img src={result.image} alt={result.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-primary">{result.name}</h3>
                                <p className="text-sm text-muted-foreground mt-2">{result.reason}</p>
                            </div>
                            <div className="pt-4 space-y-2">
                                <Button className="w-full">View Product</Button>
                                <Button variant="ghost" onClick={reset}>Start Over</Button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex-1 flex flex-col"
                        >
                            <h3 className="text-xl font-medium mb-6">{questions.find(q => q.id === step)?.question}</h3>
                            <div className="space-y-3">
                                {questions.find(q => q.id === step)?.options.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSelect(opt)}
                                        className="w-full text-left p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-between group"
                                    >
                                        <span>{opt.label}</span>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
