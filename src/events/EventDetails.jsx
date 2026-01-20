"use client";

import Image from "next/image";
import { Calendar, MapPin, Clock, ShieldCheck, Share2, Heart, Award } from "lucide-react";
import RatingStars from "./RatingStars";
import TicketBox from "./TicketBox";
import ReviewList from "./ReviewList";
import { motion } from "framer-motion";

export default function EventDetails({ event }) {
    if (!event) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-[50vh] min-h-[400px] w-full">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 py-12">
                    <div className="container mx-auto px-4 md:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-4xl"
                        >
                            <div className="flex flex-wrap gap-3 mb-4">
                                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {event.category}
                                </span>
                                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                                    <Award className="w-3 h-3" />
                                    Featured Event
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                                {event.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-6 text-white/90">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-indigo-400" />
                                    <span className="font-bold">{event.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-indigo-400" />
                                    <span className="font-bold">{event.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-indigo-400" />
                                    <span className="font-bold">{event.location}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="absolute top-8 right-8 flex gap-4">
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
                        <Share2 className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-red-500 hover:text-white transition-all">
                        <Heart className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Content */}
                    <div className="lg:w-2/3">
                        <div className="mb-12">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center font-bold text-gray-400">
                                        ORG
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-tighter">Organized by</p>
                                        <h3 className="text-xl font-bold text-gray-900">{event.organizer}</h3>
                                    </div>
                                </div>
                                <button className="px-6 py-2 border-2 border-indigo-600 text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
                                    Follow
                                </button>
                            </div>
                            <div className="h-px bg-gray-100"></div>
                        </div>

                        <section className="mb-12">
                            <h2 className="text-3xl font-black text-gray-900 mb-6">About this event</h2>
                            <p className="text-gray-600 leading-relaxed text-lg mb-8">
                                {event.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="flex items-start gap-4 p-6 bg-indigo-50 rounded-3xl">
                                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <ShieldCheck className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Health & Safety</h4>
                                        <p className="text-sm text-gray-600">The event follows all local safety protocols and guidelines.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-6 bg-indigo-50 rounded-3xl">
                                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Duration</h4>
                                        <p className="text-sm text-gray-600">The event is expected to last approximately 3-4 hours.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mb-12">
                            <ReviewList />
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-1/3">
                        <TicketBox price={event.price} />
                    </div>
                </div>
            </div>
        </div>
    );
}
