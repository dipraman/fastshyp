"use client";

import { useState } from "react";
import { ArrowLeft, Box, Check, MapPin, Truck, User } from "lucide-react";
import Link from "next/link";

export default function BookingPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        senderName: "",
        senderPhone: "",
        senderAddress: "",
        receiverName: "",
        receiverPhone: "",
        receiverAddress: "",
        weight: "",
        contents: "",
        description: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [trackingId, setTrackingId] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const generatedId = formData.senderPhone.slice(-6) || Math.floor(Math.random() * 1000000).toString();
        setTrackingId(generatedId);
        console.log("Booking Submitted:", formData);
        setIsSubmitted(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="h-8 w-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Received!</h2>
                    <p className="text-slate-600 mb-6">
                        Your shipment has been booked successfully. Our team will contact you shortly to coordinate the pickup.
                    </p>
                    <div className="bg-slate-50 p-4 rounded-lg text-left mb-6 text-sm">
                        <p><span className="font-semibold">Tracking ID:</span> FS-{trackingId}</p>
                        <p><span className="font-semibold">From:</span> {formData.senderName}</p>
                        <p><span className="font-semibold">To:</span> {formData.receiverName}</p>
                    </div>
                    <Link href="/" className="block w-full py-3 bg-primary text-primary-foreground rounded-full hover:bg-blue-700 transition-colors font-semibold">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="container mx-auto max-w-3xl">
                <div className="mb-8 flex items-center gap-4">
                    <Link href="/" className="p-2 bg-white rounded-full hover:bg-slate-100 transition-colors shadow-sm">
                        <ArrowLeft className="h-6 w-6 text-slate-600" />
                    </Link>
                    <h1 className="text-2xl font-bold text-slate-900">Book New Shipment</h1>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Progress Steps */}
                    <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
                        <div className={`flex flex-col items-center gap-2 ${step >= 1 ? "text-primary" : "text-slate-500"}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 1 ? "border-primary bg-primary text-white" : "border-slate-500"}`}>
                                <User className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase">Sender</span>
                        </div>
                        <div className="flex-1 h-0.5 bg-slate-700 mx-4"></div>
                        <div className={`flex flex-col items-center gap-2 ${step >= 2 ? "text-primary" : "text-slate-500"}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 2 ? "border-primary bg-primary text-white" : "border-slate-500"}`}>
                                <MapPin className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase">Receiver</span>
                        </div>
                        <div className="flex-1 h-0.5 bg-slate-700 mx-4"></div>
                        <div className={`flex flex-col items-center gap-2 ${step >= 3 ? "text-primary" : "text-slate-500"}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${step >= 3 ? "border-primary bg-primary text-white" : "border-slate-500"}`}>
                                <Box className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold uppercase">Details</span>
                        </div>
                    </div>

                    <div className="p-8">
                        {step === 1 && (
                            <div className="space-y-6 animate-in slide-in-from-right duration-300">
                                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                                    <User className="h-5 w-5 text-primary" /> Sender Details (China)
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                                        <input
                                            name="senderName"
                                            required
                                            value={formData.senderName}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="Sender Name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                        <input
                                            name="senderPhone"
                                            required
                                            value={formData.senderPhone}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="+86 123 4567 8900"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700">Pickup Address</label>
                                        <textarea
                                            name="senderAddress"
                                            required
                                            value={formData.senderAddress}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all min-h-[100px]"
                                            placeholder="Full address within China"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <button type="button" onClick={() => setStep(2)} className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                                        Next Step
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6 animate-in slide-in-from-right duration-300">
                                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                                    <MapPin className="h-5 w-5 text-primary" /> Receiver Details (India)
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                                        <input
                                            name="receiverName"
                                            required
                                            value={formData.receiverName}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="Receiver Name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                        <input
                                            name="receiverPhone"
                                            required
                                            value={formData.receiverPhone}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700">Delivery Address</label>
                                        <textarea
                                            name="receiverAddress"
                                            required
                                            value={formData.receiverAddress}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all min-h-[100px]"
                                            placeholder="Full address within India"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <button type="button" onClick={() => setStep(1)} className="text-slate-600 hover:text-slate-900 font-medium px-4">
                                        Back
                                    </button>
                                    <button type="button" onClick={() => setStep(3)} className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                                        Next Step
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-in slide-in-from-right duration-300">
                                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                                    <Box className="h-5 w-5 text-primary" /> Package Details
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Estimated Weight (kg)</label>
                                        <input
                                            name="weight"
                                            type="number"
                                            required
                                            value={formData.weight}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="e.g. 5"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Content Type</label>
                                        <input
                                            name="contents"
                                            required
                                            value={formData.contents}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            placeholder="e.g. Electronics, Documents"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700">Description of Items</label>
                                        <textarea
                                            name="description"
                                            required
                                            value={formData.description}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all min-h-[100px]"
                                            placeholder="Detailed description for customs clearance"
                                        />
                                    </div>
                                </div>
                                <div className="pt-4 flex justify-between items-center">
                                    <button type="button" onClick={() => setStep(2)} className="text-slate-600 hover:text-slate-900 font-medium px-4">
                                        Back
                                    </button>
                                    <button type="submit" className="bg-primary text-primary-foreground text-lg font-bold px-8 py-3 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
                                        <Truck className="h-5 w-5" /> Submit Booking
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
