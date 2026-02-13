import { GlassCard } from "@/components/ui/GlassCard";
import { Users, Server, Database } from "lucide-react";

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="flex items-center gap-4 dark:bg-blue-500/10 border-blue-500/20">
            <div className="p-3 rounded-full bg-blue-500/20 text-blue-400">
                <Server size={24} />
            </div>
            <div>
                <p className="text-sm text-gray-400">Total Tenants</p>
                <p className="text-2xl font-bold">12</p>
            </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4 dark:bg-purple-500/10 border-purple-500/20">
            <div className="p-3 rounded-full bg-purple-500/20 text-purple-400">
                <Users size={24} />
            </div>
             <div>
                <p className="text-sm text-gray-400">Active Users</p>
                <p className="text-2xl font-bold">1,245</p>
            </div>
        </GlassCard>

         <GlassCard className="flex items-center gap-4 dark:bg-emerald-500/10 border-emerald-500/20">
            <div className="p-3 rounded-full bg-emerald-500/20 text-emerald-400">
                <Database size={24} />
            </div>
             <div>
                <p className="text-sm text-gray-400">Storage Used</p>
                <p className="text-2xl font-bold">45 GB</p>
            </div>
        </GlassCard>
      </div>

      <div className="mt-8">
        <GlassCard>
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-400" />
                            <p className="text-sm">New tenant <span className="font-semibold">Acme Corp</span> created.</p>
                        </div>
                        <span className="text-xs text-gray-500">{i}h ago</span>
                    </div>
                ))}
            </div>
        </GlassCard>
      </div>
    </div>
  );
}
