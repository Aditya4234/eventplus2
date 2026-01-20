"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import RatingStars from "./RatingStars";

export default function EventCard({ event }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
        >
            <Link href={`/events/${event.id}`} className="relative h-56 overflow-hidden block">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{event.category}</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-3 py-1 rounded-lg font-bold">
                    ${event.price}
                </div>
            </Link>

            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                    <RatingStars rating={event.rating} />
                </div>

                <Link href={`/events/${event.id}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition-colors line-clamp-2">
                        {event.title}
                    </h3>
                </Link>

                <div className="space-y-3 mb-6 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <Calendar className="w-4 h-4 text-indigo-500" />
                        <span>{event.date} • {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <MapPin className="w-4 h-4 text-indigo-500" />
                        <span className="truncate">{event.location}</span>
                    </div>
                </div>

                <Link
                    href={`/events/${event.id}`}
                    className="flex items-center justify-between text-indigo-600 font-bold group mt-auto"
                >
                    <span>View Details</span>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                </Link>
            </div>
        </motion.div>
    );
}
