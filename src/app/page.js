"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, TrendingUp, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { events, categories } from "../data/Event";
import EventCard from "../events/EventCard";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import Button from "../component/Button";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = activeCategory === "All" 
    ? events 
    : events.filter(event => event.category === activeCategory);
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-50 rounded-full blur-3xl opacity-50 translate-y-1/4 -translate-x-1/4"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold mb-8"
            >
              <Sparkles className="w-4 h-4" />
              <span>Discover the Extraordinary</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tighter"
            >
              Unforgettable <span className="text-transparent bg-clip-text  from-indigo-600 to-purple-600">Experiences</span> Start Here
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Browse and book tickets for the world&apos;s most sought-after events. From underground jazz to global tech conferences, we&apos;ve got you covered.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="#events">
                <Button size="lg" className="px-10 py-4 text-lg">Browse Events</Button>
              </Link>
              <Link href="/create-event">
                <Button variant="secondary" size="lg" className="px-10 py-4 text-lg">Host an Event</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories & Filter */}
      <section className="py-12  border-y border-gray-50 flex sticky top-16 z-40 backdrop-blur-md bg-white/80">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gray-900 text-white shadow-lg"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section id="events" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:row items-baseline justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 font-black text-sm uppercase tracking-widest mb-2">
                <TrendingUp className="w-4 h-4" />
                Trending Now
              </div>
              <h2 className="text-4xl font-black text-gray-900">Featured Events</h2>
            </div>
            <p className="text-gray-500 max-w-md">
              Hand-picked experiences that are gaining traction globally. Book your spot before they&apos;re gone!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          {filteredEvents.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-500">Try changing your category or searching for something else.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto text-white">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to create your own event?</h2>
            <p className="text-indigo-100 text-lg mb-12 leading-relaxed">
              Join thousands of organizers who use Eventplus to host workshops, conferences, and festivals worldwide.
            </p>
            <Link href="/create-event">
              <Button variant="secondary" className="px-12 py-5 text-xl bg-white text-indigo-600 hover:bg-gray-100">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
