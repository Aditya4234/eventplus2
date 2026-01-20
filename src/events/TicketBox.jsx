"use client";

import { useState } from "react";
import { Ticket, Users, ShieldCheck, ArrowRight } from "lucide-react";
import Button from "../component/Button";

export default function TicketBox({ price }) {
    const [quantity, setQuantity] = useState(1);
    const tax = price * 0.1;
    const total = (price * quantity) + tax;

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl sticky top-24">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <span className="text-gray-500 text-sm font-medium">Tickets starting from</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold text-gray-900">${price}</span>
                        <span className="text-gray-500 text-sm">/person</span>
                    </div>
                </div>
                <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Best Value
                </div>
            </div>

            <div className="space-y-6 mb-8">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            <Users className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">Quantity</p>
                            <p className="text-xs text-gray-500">Max 10 tickets</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50"
                        >
                            -
                        </button>
                        <span className="font-bold text-gray-900">{quantity}</span>
                        <button
                            onClick={() => setQuantity(Math.min(10, quantity + 1))}
                            className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white hover:bg-indigo-700"
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between text-sm text-gray-600 font-medium">
                        <span>Ticket Price</span>
                        <span>${price} x {quantity}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 font-medium">
                        <span>Service Fee & Tax (10%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="h-px bg-gray-100 my-4"></div>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">Total Price</span>
                        <span className="text-2xl font-black text-indigo-600">${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <Button className="w-full py-4 text-lg" size="lg">
                Book Tickets Now
                <ArrowRight className="w-5 h-5" />
            </Button>

            <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                    <span>Secure checkout & instant confirmation</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <Ticket className="w-5 h-5 text-indigo-500 transition-transform rotate-12" />
                    <span>Refundable up to 24h before event</span>
                </div>
            </div>
        </div>
    );
}
