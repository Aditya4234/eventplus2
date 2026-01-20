"use client";

import Link from "next/link";
import { Search, User, Menu, Bell } from "lucide-react";
import Button from "./Button";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
            }`}>
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">E</span>
                    </div>
                    <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-gray-900" : "text-gray-900"}`}>
                        Event<span className="text-indigo-600">plus</span>
                    </span>
                </Link>

                {/* Desktop Search */}
                <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
                    <Search className="w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search events, organizers..."
                        className="bg-transparent border-none focus:outline-none ml-2 w-full text-sm text-gray-700"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>

                    <div className="hidden md:flex items-center gap-2">
                        <Link href="/create-event">
                            <Button variant="ghost">Create Event</Button>
                        </Link>
                        <Link href="/login">
                            <Button>
                                <User className="w-4 h-4" />
                                Sign In
                            </Button>
                        </Link>
                    </div>

                    <button className="md:hidden p-2 text-gray-600">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
