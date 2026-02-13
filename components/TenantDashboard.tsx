"use client";

import { OrganizationSwitcher, SignedIn, UserButton } from "@clerk/nextjs";
import ActivityFeed from "@/components/ActivityFeed";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

export default function TenantDashboard({ site }: { site: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 md:p-24 relative overflow-hidden">
        {/* Ambient Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-teal-500/10 blur-[100px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[100px] animate-pulse-slow delay-1000" />
      </div>

      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400 mb-8"
      >
        Tenant: {site}
      </motion.h1>

      <GlassCard className="w-full max-w-3xl">
        <SignedIn>
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-4 w-full justify-between border-b border-white/10 pb-4">
                 <div className="flex items-center gap-4">
                    <UserButton />
                    <div>
                        <p className="text-sm font-medium">Welcome back!</p>
                        <p className="text-xs text-gray-400">Manage your organization</p>
                    </div>
                 </div>
                 <OrganizationSwitcher hidePersonal />
            </div>
            
            <div className="w-full mt-4">
               <ActivityFeed tenantId={site} />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow"
              onClick={() => {
                fetch("/api/events", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    action: "Manual Trigger",
                    details: "User clicked the button",
                  }),
                });
              }}
            >
              Trigger Test Event
            </motion.button>
          </div>
        </SignedIn>
      </GlassCard>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8 text-sm text-gray-500"
      >
        Powered by Apex Multi-Tenant Engine
      </motion.p>
    </div>
  );
}
