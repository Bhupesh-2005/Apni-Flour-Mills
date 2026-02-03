import React, { useState, useEffect } from 'react';
import { Container } from '../ui/container';
import { Button } from '../ui/button';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Our Products', href: '/products' },
    { name: 'Quality', href: '/quality' },
    { name: 'Our Story', href: '/about' },
    { name: 'Recipes', href: '/recipes' },
    { name: 'Contact', href: '/contact' },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || location.pathname !== '/' ? 'bg-background/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
            <Container>
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled || location.pathname !== '/' ? 'text-primary' : 'text-primary'}`}>Apni Flour Mills</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`text-sm font-medium transition-colors ${isScrolled || location.pathname !== '/' ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'}`}
                            >
                                {link.name}
                            </Link>
                        ))}

                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`md:hidden p-2 ${isScrolled || location.pathname !== '/' ? 'text-foreground' : 'text-white'}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </Container>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <Container className="py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className="text-lg font-serif font-medium text-foreground hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}

                        </Container>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
