"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, Calendar, MapPin, DollarSign, ArrowRight, Save, Image as ImageIcon } from "lucide-react";
import Button from "../../component/Button";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import { motion } from "framer-motion";

export default function CreateEventPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Create Your Event</h1>
              <p className="text-gray-500 font-medium text-lg leading-relaxed">
                Fill in the details below to publish your event. You can always edit these later.
              </p>
            </div>

            {/* Stepper */}
            <div className="flex items-center gap-4 mb-16">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-4 flex-grow">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= s ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-400"
                  }`}>
                    {s}
                  </div>
                  {s < 3 && <div className={`h-1 flex-grow rounded-full transition-all ${
                    step > s ? "bg-indigo-600" : "bg-gray-100"
                  }`}></div>}
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-gray-50/50 rounded-[2.5rem] border border-gray-100 p-8 md:p-12">
              <div className="space-y-10">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-indigo-600 pl-4">Basic Information</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Event Title</label>
                        <input type="text" placeholder="e.g. Annual Tech Conference 2026" className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">Category</label>
                          <select className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900">
                            <option>Technology</option>
                            <option>Music</option>
                            <option>Food</option>
                            <option>Business</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">Organizer Name</label>
                          <input type="text" placeholder="Your brand or name" className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-indigo-600 pl-4">Location & Time</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Venue / Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input type="text" placeholder="Find address..." className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">Date</label>
                          <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input type="date" className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">Start Time</label>
                          <input type="time" className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-indigo-600 pl-4">Media & Pricing</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Event Poster</label>
                        <div className="border-2 border-dashed border-gray-200 rounded-[2rem] bg-white p-12 text-center hover:border-indigo-600 transition-all cursor-pointer">
                          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600">
                            <ImageIcon className="w-8 h-8" />
                          </div>
                          <p className="text-gray-900 font-bold mb-1">Click to upload poster</p>
                          <p className="text-gray-400 text-sm">SVG, PNG, JPG (max. 800x400px)</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Ticket Price ($)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input type="number" placeholder="0.00" className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Footer Controls */}
                <div className="flex items-center justify-between pt-10 border-t border-gray-100 mt-10">
                  <button 
                    onClick={() => step > 1 && setStep(step - 1)}
                    disabled={step === 1}
                    className="px-8 py-3 text-gray-500 font-bold hover:text-gray-900 transition-all disabled:opacity-30"
                  >
                    Back
                  </button>
                  {step < 3 ? (
                    <Button onClick={() => setStep(step + 1)} className="px-10 py-4">
                      Next Step
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  ) : (
                    <Button className="px-12 py-4 shadow-xl shadow-indigo-200">
                      Publish Event
                      <Save className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
