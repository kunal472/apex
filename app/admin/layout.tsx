import { SignedIn, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { LayoutDashboard, Users, Activity, Settings, LogOut } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 dark:border-white/10 p-6 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="mb-8">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
              Apex Admin
            </h1>
          </div>
          
          <nav className="space-y-2">
            <Link href="/admin" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link href="/admin/tenants" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
              <Users size={20} />
              <span>Tenants</span>
            </Link>
             <Link href="/admin/analytics" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
              <Activity size={20} />
              <span>Analytics</span>
            </Link>
             <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </Link>
          </nav>
        </div>

        <div>
            <div className="flex items-center gap-3 px-4 py-2">
                <SignedIn>
                    <UserButton />
                    <div className="text-sm">
                        <p className="font-medium">Admin User</p>
                        <p className="text-xs text-gray-500">Super Admin</p>
                    </div>
                </SignedIn>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
