"use client";

import Header from "../components/Header";
import { Search } from "lucide-react";

export default function TrackingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-2xl text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Track Your Shipment</h1>
                    <p className="text-slate-400 mb-10 text-lg">
                        Enter your tracking ID to see the current status of your package.
                    </p>

                    <div className="relative max-w-xl mx-auto">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-slate-500" />
                        </div>
                        <input
                            type="text"
                            placeholder="Enter Tracking ID (e.g., FS-123456)"
                            className="w-full pl-12 pr-32 py-4 bg-zinc-900 border border-zinc-700 rounded-full text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-600"
                        />
                        <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-primary-foreground font-bold rounded-full hover:bg-blue-600 transition-colors">
                            Track
                        </button>
                    </div>

                    <p className="mt-6 text-sm text-slate-500">
                        For advanced tracking or support, please contact our team.
                    </p>
                </div>
            </main>
        </div>
    );
}
