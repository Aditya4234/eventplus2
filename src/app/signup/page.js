"use client";

import Link from "next/link";
import { Mail, Lock, User, ArrowRight, Github } from "lucide-react";
import Button from "../../component/Button";
import { motion } from "framer-motion";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row-reverse">
      {/* Right Side: Branding (reversed for Signup) */}
      <div className="hidden md:flex md:w-1/2 bg-purple-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <Link href="/" className="flex items-center gap-2 relative z-10">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <span className="text-purple-600 font-bold text-xl">E</span>
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Event<span className="text-purple-200">plus</span>
          </span>
        </Link>

        <div className="relative z-10">
          <h2 className="text-5xl font-black text-white mb-6 leading-tight">
            Create Events <br />That Matter.
          </h2>
          <p className="text-purple-100 text-lg max-w-md">
            The all-in-one platform to plan, promote, and sell tickets and manage your events efficiently.
          </p>
        </div>

        <div className="relative z-10 text-purple-200 text-sm">
          © 2026 Eventplus Inc.
        </div>
      </div>

      {/* Left Side: Form */}
      <div className=" flex items-center justify-center p-8 md:p-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-black text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-500 font-medium">Join us and start exploring amazing events.</p>
          </div>

          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 px-1 py-4">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-600" />
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                I agree to the <Link href="#" className="text-purple-600 font-bold hover:underline">Terms of Service</Link> and <Link href="#" className="text-purple-600 font-bold hover:underline">Privacy Policy</Link>.
              </p>
            </div>

            <Button className="w-full py-4 text-lg font-bold bg-purple-600 hover:bg-purple-700">
              Create Account
              <ArrowRight className="w-5 h-5" />
            </Button>
          </form>

          <p className="text-center mt-10 text-gray-500 font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-purple-600 font-bold hover:underline">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
