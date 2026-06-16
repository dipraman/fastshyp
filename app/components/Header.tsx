"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="border-b border-white/10 bg-black/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center">
                    <Link href="/" className="block">
                        <Image src="/logo.png" alt="DockData Technologies LLP" width={200} height={50} className="h-12 w-auto object-contain mix-blend-lighten" priority />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
                    <Link href="/features" className="hover:text-primary transition-colors">Features</Link>
                    <Link href="/tracking" className="hover:text-primary transition-colors">Tracking</Link>
                    <Link href="/rates" className="hover:text-primary transition-colors">Rates</Link>
                    <Link href="/book" className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-blue-600 transition-colors">
                        Book a Shipment
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <nav className="md:hidden bg-zinc-900 border-t border-white/10 p-4 flex flex-col gap-4 text-sm font-medium text-slate-300">
                    <Link href="/features" className="hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
                    <Link href="/tracking" className="hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Tracking</Link>
                    <Link href="/rates" className="hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Rates</Link>
                    <Link href="/book" className="block text-center px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-blue-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                        Book a Shipment
                    </Link>
                </nav>
            )}
        </header>
    );
}
