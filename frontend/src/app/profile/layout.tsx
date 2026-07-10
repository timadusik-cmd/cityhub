"use client";

import React from "react";
import Link from "next/link";
import { User, Heart, Clock, Settings, Gift, Ticket, QrCode, LogOut, ChevronLeft, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

const MENU_ITEMS = [
  { href: "/profile", icon: User, label: "Профиль" },
  { href: "/profile/chats", icon: MessageCircle, label: "Сообщения" },
  { href: "#", icon: Heart, label: "Избранное (Ниже)" },
  { href: "#", icon: Clock, label: "История заказов" },
  { href: "#", icon: Gift, label: "Бонусы CityHub" },
  { href: "#", icon: Ticket, label: "Купоны" },
  { href: "#", icon: QrCode, label: "Мой QR-код" },
  { href: "#", icon: Settings, label: "Настройки" },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition font-medium">
            <ChevronLeft size={20} />
            На главную
          </Link>
          <h1 className="text-xl font-bold tracking-tight">Личный кабинет</h1>
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-72 shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                А
              </div>
              <div>
                <h2 className="font-bold text-lg leading-tight">Алихан Т.</h2>
                <p className="text-sm text-slate-500">+7 (701) 123-45-67</p>
              </div>
            </div>

            <nav className="flex flex-col gap-1">
              {MENU_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                      isActive 
                        ? "bg-blue-50 text-blue-600" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <item.icon size={20} className={isActive ? "text-blue-600" : "text-slate-400"} />
                    {item.label}
                  </Link>
                );
              })}
              
              <button className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-red-500 hover:bg-red-50 mt-4">
                <LogOut size={20} />
                Выйти
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          {children}
        </main>

      </div>
    </div>
  );
}
