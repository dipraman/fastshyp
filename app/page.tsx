import { ArrowRight, Clock, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Header from "./components/Header";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 px-4 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute top-[30%] right-[20%] w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto text-center max-w-4xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/50 text-blue-400 text-sm font-medium mb-6 border border-blue-900/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              #1 Logistics Partner for Global Trade
            </div>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6">
              Seamless Shipping from <span className="text-primary">China to India</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Door-to-door courier service with customs clearance included. Fast, reliable, and tailored for business and personal packages.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="px-8 py-3 bg-primary text-primary-foreground text-lg font-bold rounded-full hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-blue-900/20">
                Start Booking <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="#features" className="px-8 py-3 bg-transparent text-white border border-white/20 text-lg font-semibold rounded-full hover:bg-white/10 transition-all">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 bg-zinc-950">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Why Choose FastShyp?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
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
                }
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-primary/50 transition-colors">
                  <div className="mb-4 text-primary">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                  <p className="text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 px-4 bg-black">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16 text-white">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

              {[
                {
                  step: "01",
                  title: "Book Online",
                  desc: "Select our international receiving warehouse and Indian Destination Address in our simple booking form and pay the booking amount."
                },
                {
                  step: "02",
                  title: "We Pick Up",
                  desc: "We receive the package once your courier delivers it to our warehouse."
                },
                {
                  step: "03",
                  title: "Delivered",
                  desc: "We handle transit & customs, delivering straight to the receiver in India."
                }
              ].map((item, i) => (
                <div key={i} className="text-center relative z-10 group">
                  <div className="w-20 h-20 rounded-full bg-zinc-900 border-2 border-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-blue-900/20 text-primary">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{item.title}</h3>
                  <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-zinc-900/50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-white">Ready to Ship?</h2>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
              Get the best rates and reliable service for your China-India shipments today.
            </p>
            <Link href="/book" className="px-8 py-3 bg-primary text-primary-foreground text-lg font-bold rounded-full hover:bg-blue-600 transition-all shadow-lg shadow-blue-900/20 inline-flex items-center gap-2">
              Book Your Shipment Now
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-black border-t border-white/10 py-12 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center">
            <Image src="/logo.png" alt="DockData Technologies LLP" width={200} height={50} className="h-10 w-auto object-contain mix-blend-lighten" />
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} FastShyp. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

