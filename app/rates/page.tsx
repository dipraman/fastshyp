"use client";

import Header from "../components/Header";
import { Plane, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RatesPage() {
    const rates = [
        {
            origin: "China",
            destination: "India",
            price: "1650",
            currency: "₹"
        },
        {
            origin: "Hong Kong",
            destination: "India",
            price: "1500",
            currency: "₹"
        },
        {
            origin: "USA",
            destination: "India",
            price: "1900",
            currency: "₹"
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 py-12 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-white mb-4">Shipping Rates</h1>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Transparent pricing for all your international logistics needs. No hidden fees.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {rates.map((rate, i) => (
                            <div key={i} className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-primary/50 transition-all hover:bg-zinc-800/50">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950 border border-zinc-800 p-3 rounded-xl">
                                    <Plane className="h-6 w-6 text-primary" />
                                </div>

                                <div className="mt-4 text-center">
                                    <div className="flex items-center justify-center gap-2 text-slate-300 font-medium mb-2">
                                        <span>{rate.origin}</span>
                                        <ArrowRight className="h-4 w-4 text-slate-500" />
                                        <span>{rate.destination}</span>
                                    </div>
                                    <div className="flex items-baseline justify-center gap-1 my-6">
                                        <span className="text-lg text-slate-400 font-medium">{rate.currency}</span>
                                        <span className="text-5xl font-bold text-white">{rate.price}</span>
                                        <span className="text-slate-500 text-sm">/kg</span>
                                    </div>

                                    <Link href="/book" className="block w-full py-3 bg-zinc-800 text-white font-semibold rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all text-center">
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 text-center">
                        <h3 className="text-xl font-bold text-white mb-2">Need a Custom Quote?</h3>
                        <p className="text-slate-400 mb-6">
                            For bulk shipments or special requirements, get in touch with our sales team.
                        </p>
                        <button className="text-primary font-medium hover:text-blue-400 transition-colors">
                            Contact Sales &rarr;
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
