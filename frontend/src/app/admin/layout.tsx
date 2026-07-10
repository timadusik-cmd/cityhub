"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, Building2, ShieldAlert, Settings, LogOut, ChevronLeft } from "lucide-react";

const MENU_ITEMS = [
  { href: "/admin", icon: LayoutDashboard, label: "Дашборд" },
  { href: "/admin/users", icon: Users, label: "Пользователи" },
  { href: "/admin/companies", icon: Building2, label: "Компании" },
  { href: "/admin/moderation", icon: ShieldAlert, label: "Модерация" },
  { href: "/admin/settings", icon: Settings, label: "Настройки" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && (session?.user as any)?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  if (status === "loading" || status === "unauthenticated" || (session?.user as any)?.role !== "ADMIN") {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 font-medium">Проверка прав доступа...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white shrink-0 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-black tracking-tight text-white mb-1">CityHub</h1>
          <div className="text-xs font-bold tracking-widest text-red-500 uppercase">Admin Panel</div>
        </div>

        <nav className="flex-1 px-4 py-4 flex flex-col gap-2">
          {MENU_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? "bg-red-500 text-white" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-slate-400 hover:bg-slate-800 hover:text-white mb-2">
            <ChevronLeft size={20} />
            На сайт
          </Link>
          <button 
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut size={20} />
            Выйти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-tight text-white">CityHub</h1>
            <div className="text-[10px] font-bold tracking-widest text-red-500 uppercase">Admin Panel</div>
          </div>
          <Link href="/" className="text-slate-400">На сайт</Link>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>

    </div>
  );
}
