"use client"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRight, Layout, Shield, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/20 blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/20 blur-[120px] animate-pulse-slow delay-1000" />
      </div>

      {/* Navigation */}
      <nav className="w-full max-w-5xl flex justify-between items-center mb-16 animate-fade-in">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          Apex
        </div>
        <div>
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition backdrop-blur-sm border border-white/10">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative flex flex-col items-center text-center z-10 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6"
        >
          Build Faster.<br />Scale infinite.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl text-gray-400 mb-10 max-w-2xl"
        >
          The ultimate white-label SaaS platform with multi-tenancy, real-time events, and enterprise-grade security built-in.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
           className="flex gap-4"
        >
            <Link href="/tenants/company2.localhost:3000">
              <button className="group flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-500/25">
                Visit Demo Tenant <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
             <Link href="https://github.com/your-repo">
              <button className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all backdrop-blur-sm">
                View on GitHub
              </button>
            </Link>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-3 lg:text-left gap-6 mt-32">
        <GlassCard>
            <div className="flex flex-col gap-4">
                <div className="p-3 rounded-xl bg-blue-500/20 w-fit text-blue-400">
                    <Layout className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold">Multi-Tenancy</h3>
                <p className="text-gray-400 text-sm">
                    Automatic subdomain resolution and middleware-based routing for infinite tenants.
                </p>
            </div>
        </GlassCard>

        <GlassCard>
             <div className="flex flex-col gap-4">
                <div className="p-3 rounded-xl bg-purple-500/20 w-fit text-purple-400">
                    <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold">Data Isolation</h3>
                <p className="text-gray-400 text-sm">
                    Row-Level Security (RLS) ensures one tenant never sees another&apos;s data.
                </p>
            </div>
        </GlassCard>

         <GlassCard>
             <div className="flex flex-col gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20 w-fit text-amber-400">
                    <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold">Real-time Events</h3>
                <p className="text-gray-400 text-sm">
                    Built-in event bus using Pusher for instant updates across the platform.
                </p>
            </div>
        </GlassCard>
      </div>
    </div>
  );
}
