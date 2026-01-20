"use client";

import Link from "next/link";
import { Mail, Lock, ArrowRight, Github } from "lucide-react";
import Button from "../../component/Button";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side: Branding */}
      <div className="hidden md:flex md:w-1/2 bg-indigo-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <Link href="/" className="flex items-center gap-2 relative z-10">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <span className="text-indigo-600 font-bold text-xl">E</span>
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Event<span className="text-indigo-200">plus</span>
          </span>
        </Link>

        <div className="relative z-10">
          <h2 className="text-5xl font-black text-white mb-6 leading-tight">
            Experience the <br />Future of Events.
          </h2>
          <p className="text-indigo-100 text-lg max-w-md">
            Join our community of millions to discover and host world-class experiences.
          </p>
        </div>

        <div className="relative z-10 text-indigo-200 text-sm">
          © 2026 Eventplus Inc.
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex-grow flex items-center justify-center p-8 md:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-gray-700">Password</label>
                <Link href="#" className="text-sm font-bold text-indigo-600 hover:text-indigo-700">Forgot Password?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <Button className="w-full py-4 text-lg font-bold">
              Sign In
              <ArrowRight className="w-5 h-5" />
            </Button>
          </form>

          <div className="my-10 flex items-center gap-4">
            <div className="h-px bg-gray-100 flex-grow"></div>
            <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">or continue with</span>
            <div className="h-px bg-gray-100 flex-grow"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 border border-gray-100 py-3 rounded-2xl hover:bg-gray-50 transition-all font-bold text-gray-700">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.48 10.92v3.28h7.84c-.24 1.84-.90 3.16-1.82 4.12-1.14 1.14-2.94 2.4-6.02 2.4-4.82 0-8.6-3.9-8.6-8.72s3.78-8.72 8.6-8.72c2.6 0 4.5 1.02 5.9 2.34l2.3-2.3c-1.9-1.9-4.7-3.22-8.2-3.22-6.52 0-11.72 5.2-11.72 11.72s5.2 11.72 11.72 11.72c3.52 0 6.16-1.16 8.24-3.32 2.12-2.12 2.82-5.12 2.82-7.8 0-.54-.04-1.06-.12-1.54h-10.94z" />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-gray-100 py-3 rounded-2xl hover:bg-gray-50 transition-all font-bold text-gray-700">
              <Github className="w-5 h-5" />
              GitHub
            </button>
          </div>

          <p className="text-center mt-10 text-gray-500 font-medium">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-indigo-600 font-bold hover:underline">Create Account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
