"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, ShoppingBag, BarChart3, Settings, Bell, MessageSquare, ChevronLeft, Building } from "lucide-react";

const MENU_ITEMS = [
  { href: "/business", icon: LayoutDashboard, label: "Дашборд" },
  { href: "/business/orders", icon: ShoppingBag, label: "Заказы" },
  { href: "/business/crm", icon: Users, label: "CRM Клиентов" },
  { href: "/business/chats", icon: MessageSquare, label: "Сообщения" },
  { href: "/business/analytics", icon: BarChart3, label: "Аналитика" },
  { href: "/business/settings", icon: Settings, label: "Настройки компании" },
];

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
           <Link href="/" className="flex items-center gap-2 text-blue-600 font-black tracking-tight text-xl">
              <Building size={24} /> CityHub Бизнес
           </Link>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="mb-6 px-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Основное меню</p>
            <nav className="flex flex-col gap-1">
              {MENU_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm ${
                      isActive 
                        ? "bg-blue-600 text-white shadow-md" 
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <item.icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold">GT</div>
              <div className="overflow-hidden">
                 <p className="text-sm font-bold truncate">GastroBar Кокшетау</p>
                 <p className="text-xs text-slate-500 truncate">Администратор</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="md:hidden flex items-center gap-4">
             <Link href="/" className="text-slate-500"><ChevronLeft size={24} /></Link>
             <h1 className="font-bold text-lg">CityHub Бизнес</h1>
          </div>
          
          <div className="hidden md:block">
            <h1 className="font-bold text-lg">Рабочий стол</h1>
          </div>

          <div className="flex items-center gap-4">
             <Link href="/business/chats" className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
               <Bell size={20} />
               <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </Link>
             <button className="text-sm font-medium text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-slate-800 transition shadow-sm">
               Создать акцию
             </button>
          </div>
        </header>

        <main className="p-6 flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      
    </div>
  );
}
