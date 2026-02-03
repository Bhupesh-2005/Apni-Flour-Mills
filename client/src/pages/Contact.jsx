import React from 'react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapPin, Phone, Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const dealerSchema = z.object({
    name: z.string().min(2, "Name is required"),
    businessName: z.string().min(2, "Business name is required"),
    phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
    email: z.string().email("Invalid email address"),
    city: z.string().min(2, "City is required"),
    message: z.string().optional(),
});

export function Contact() {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [isSuccess, setIsSuccess] = React.useState(false);
    const [errorMsg, setErrorMsg] = React.useState(null);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(dealerSchema),
    });

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setErrorMsg(null);
        try {
            await registerDealer(data);
            setIsSuccess(true);
            reset();
        } catch (err) {
            console.error(err);
            setErrorMsg("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-20 pb-20 bg-background min-h-screen">

            {/* Header */}
            <section className="bg-primary/5 py-16 mb-12">
                <Container className="text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Partner With Us</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Join the Apni Flour Mills family as a distributor or retailer. deliver purity to every home.
                    </p>
                </Container>
            </section>

            <Container>
                <div className="grid lg:grid-cols-2 gap-12 items-start">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                            <h3 className="text-2xl font-serif font-bold mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full shrink-0">
                                        <MapPin className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Head Office</h4>
                                        <p className="text-muted-foreground">123 Grain Market, Industrial Area Phase 1<br />New Delhi, 110001, India</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full shrink-0">
                                        <Phone className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Phone</h4>
                                        <p className="text-muted-foreground">+91 98765 43210 (General)<br />+91 98765 43211 (Sales)</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full shrink-0">
                                        <Mail className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Email</h4>
                                        <p className="text-muted-foreground">hello@apniflourmills.com<br />sales@apniflourmills.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-64 bg-accent/20 rounded-xl flex items-center justify-center border border-border">
                            <span className="text-muted-foreground">Google Map Integration Placeholder</span>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
                        <h3 className="text-2xl font-serif font-bold mb-2">Dealer Inquiry</h3>
                        <p className="text-muted-foreground mb-6">Fill out the form below to register your interest.</p>

                        {isSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-50 border border-green-200 rounded-lg p-6 text-center py-12"
                            >
                                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                                </div>
                                <h4 className="text-xl font-bold text-green-800 mb-2">Thank You!</h4>
                                <p className="text-green-700">We have received your inquiry. Our sales team will contact you within 24 hours.</p>
                                <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>Submit Another</Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Full Name</label>
                                        <input
                                            {...register("name")}
                                            className={cn("w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.name && "border-red-500 focus-visible:ring-red-500")}
                                            placeholder="John Doe"
                                        />
                                        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Business Name</label>
                                        <input
                                            {...register("businessName")}
                                            className={cn("w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.businessName && "border-red-500 focus-visible:ring-red-500")}
                                            placeholder="Apni Traders"
                                        />
                                        {errors.businessName && <p className="text-xs text-red-500">{errors.businessName.message}</p>}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Phone Number</label>
                                        <input
                                            {...register("phone")}
                                            className={cn("w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.phone && "border-red-500 focus-visible:ring-red-500")}
                                            placeholder="9876543210"
                                        />
                                        {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email Address</label>
                                        <input
                                            {...register("email")}
                                            className={cn("w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.email && "border-red-500 focus-visible:ring-red-500")}
                                            placeholder="john@example.com"
                                        />
                                        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">City / Locality</label>
                                    <input
                                        {...register("city")}
                                        className={cn("w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", errors.city && "border-red-500 focus-visible:ring-red-500")}
                                        placeholder="New Delhi"
                                    />
                                    {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Message (Optional)</label>
                                    <textarea
                                        {...register("message")}
                                        className={cn("w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50")}
                                        placeholder="Tell us about your distribution network..."
                                    />
                                </div>

                                <Button type="submit" className="w-full h-12 text-lg" disabled={isSubmitting}>
                                    {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Register as Dealer"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </Container>
        </div>
    );
}
