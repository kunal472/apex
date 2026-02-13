"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import CreateTenantModal from "@/components/admin/CreateTenantModal";
import { Plus, Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Tenant {
  id: string;
  name: string;
  createdAt: string;
}

export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTenants = async () => {
    const res = await fetch("/api/admin/tenants");
    if (res.ok) {
      const data = await res.json();
      setTenants(data);
    }
  };

  useEffect(() => {
    fetchTenants();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Tenant Management</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={18} />
          Add Tenant
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tenants.map((tenant) => (
          <GlassCard key={tenant.id} className="group hover:border-blue-500/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{tenant.name}</h3>
                <p className="text-sm text-gray-400">{tenant.id}.localhost</p>
              </div>
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-blue-500/20 text-gray-400 group-hover:text-blue-400 transition-colors">
                 <Link href={`http://${tenant.id}.localhost:3000`} target="_blank">
                    <ExternalLink size={18} />
                 </Link>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
              <span className="text-xs text-gray-500">
                Created: {new Date(tenant.createdAt).toLocaleDateString()}
              </span>
              <button className="text-red-400 hover:text-red-300 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      <CreateTenantModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreated={fetchTenants} 
      />
    </div>
  );
}
