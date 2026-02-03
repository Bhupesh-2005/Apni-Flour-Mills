import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Search, Calendar, User, MapPin } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

export function FreshnessTracker() {
    const [code, setCode] = useState('');
    const [batch, setBatch] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleCheck = async (e) => {
        e.preventDefault();
        if (!code) return;

        setLoading(true);
        setError(null);
        setBatch(null);

        try {
            // Direct axios call or use service. Using direct for simplicity here or import api
            const { data } = await axios.get(`http://localhost:5000/api/batches/${code}`);
            setBatch(data);
        } catch (err) {
            setError("Invalid Batch Code. Please try 'BATCH001' or 'BATCH002'.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white border border-border rounded-xl p-8 shadow-lg max-w-lg mx-auto">
            <h3 className="text-2xl font-serif font-bold mb-2 text-center text-primary">Freshness Tracker</h3>
            <p className="text-center text-muted-foreground mb-6">Enter the batch code found on your pack.</p>

            <form onSubmit={handleCheck} className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="e.g. BATCH001"
                    className="flex-1 h-12 rounded-md border border-input px-4 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring uppercase tracking-widest"
                />
                <Button type="submit" size="lg" disabled={loading || !code}>
                    {loading ? <Loader2 className="animate-spin" /> : <Search className="w-4 h-4" />}
                </Button>
            </form>

            <AnimatePresence mode="wait">
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-center text-sm bg-red-50 p-3 rounded"
                    >
                        {error}
                    </motion.div>
                )}

                {batch && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4 border-t border-dashed border-gray-200 pt-4"
                    >
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <Calendar className="h-5 w-5" />
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">Milling Date</span>
                                <span className="font-bold">{new Date(batch.millingDate).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">Origin</span>
                                <span className="font-bold">{batch.origin}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                <User className="h-5 w-5" />
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">Farmer</span>
                                <span className="font-bold">{batch.farmerName}</span>
                            </div>
                        </div>

                        <div className="pt-2 text-center">
                            <Button variant="outline" size="sm" className="text-xs w-full">View Lab Report</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
