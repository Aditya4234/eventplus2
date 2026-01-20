"use client";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

export default function Button({
    children,
    variant = "primary",
    className,
    onClick,
    ...props
}) {
    const variants = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md",
        secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50",
        outline: "bg-transparent text-indigo-600 border border-indigo-600 hover:bg-indigo-50",
        ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
        danger: "bg-red-600 text-white hover:bg-red-700 shadow-md",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={twMerge(
                "px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
}
