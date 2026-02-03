import React from 'react';
import { Container } from '../ui/container';
import { Wheat, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-16">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Wheat className="h-8 w-8 text-primary" />
                            <span className="text-2xl font-serif font-bold text-primary">Apni Flour Mills</span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                            Bringing the purest, traditionally ground flour from the finest farms to your kitchen. Taste the tradition of quality.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-serif font-semibold mb-6 text-primary">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Our Story</a></li>
                            <li><a href="#products" className="text-muted-foreground hover:text-white transition-colors">Products</a></li>
                            <li><a href="#recipes" className="text-muted-foreground hover:text-white transition-colors">Recipes</a></li>
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Quality Check</a></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-xl font-serif font-semibold mb-6 text-primary">Our Products</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Sharbati Atta</a></li>
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Multigrain Atta</a></li>
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Besan (Gram Flour)</a></li>
                            <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Maida</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-serif font-semibold mb-6 text-primary">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-muted-foreground">
                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                                <span>123 Grain Market, Industrial Area<br />New Delhi, India 110001</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Mail className="h-5 w-5 text-primary shrink-0" />
                                <span>hello@apniflourmills.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-16 pt-8 text-center text-muted-foreground text-sm">
                    <p>© {new Date().getFullYear()} Apni Flour Mills. All rights reserved. | <a href="#" className="hover:text-white">Privacy Policy</a></p>
                </div>
            </Container>
        </footer>
    );
}
