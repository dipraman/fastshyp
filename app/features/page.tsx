"use client";

import Header from "../components/Header";
import { Clock, MapPin, ShieldCheck, Truck, Globe, Headphones } from "lucide-react";

export default function FeaturesPage() {
    const features = [
        {
            icon: <Clock className="h-10 w-10 text-primary" />,
            title: "Fast Delivery",
            desc: "Express shipping options with delivery in 3-5 business days to major Indian cities."
        },
        {
            icon: <ShieldCheck className="h-10 w-10 text-primary" />,
            title: "Customs Clearance",
            desc: "We handle all customs documentation and clearance processes for a hassle-free experience."
        },
        {
            icon: <MapPin className="h-10 w-10 text-primary" />,
            title: "Real-time Tracking",
            desc: "Track your shipment at every step of the journey, from pickup in China to doorstep in India."
        },
        {
            icon: <Truck className="h-10 w-10 text-primary" />,
            title: "Door to Door",
            desc: "We pick up from your supplier's warehouse in China and deliver directly to your address in India."
        },
        {
            icon: <Globe className="h-10 w-10 text-primary" />,
            title: "Global Network",
            desc: "Leveraging our extensive logistics network to ensure your package takes the most efficient route."
        },
        {
            icon: <Headphones className="h-10 w-10 text-primary" />,
            title: "24/7 Support",
            desc: "Dedicated customer support team available round the clock to answer your queries."
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 py-12 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Comprehensive shipping solutions designed for simplicity, speed, and reliability.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((feature, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-primary/50 transition-colors">
                                <div className="mb-6 p-3 bg-zinc-950 rounded-xl inline-block border border-zinc-800">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
