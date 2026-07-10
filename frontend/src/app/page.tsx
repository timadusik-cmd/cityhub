"use client";

import React, { useState, useEffect } from "react";
import { Search, MapPin, Menu, Bell, User, ChevronRight, Star, Heart, TrendingUp, Sparkles, Navigation, QrCode } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { MockModal } from "@/components/MockModal";
import { apiFetch } from "@/lib/api";
import { calculateRating } from "@/lib/utils";

const CATEGORIES = [
  { id: 1, name: "Авто", icon: "🚗", color: "from-blue-400 to-blue-600" },
  { id: 2, name: "Недвижимость", icon: "🏠", color: "from-orange-400 to-orange-600" },
  { id: 3, name: "Еда", icon: "🍔", color: "from-red-400 to-red-600" },
  { id: 4, name: "Услуги", icon: "🔧", color: "from-slate-600 to-slate-800" },
  { id: 5, name: "Красота", icon: "✂️", color: "from-pink-400 to-pink-600" },
  { id: 6, name: "Спорт", icon: "🏋️", color: "from-green-400 to-green-600" },
  { id: 7, name: "Здоровье", icon: "💊", color: "from-teal-400 to-teal-600" },
  { id: 8, name: "Еще", icon: "✨", color: "from-purple-400 to-purple-600" },
];

interface Company {
  id: string;
  name: string;
  description: string;
  category: { id: string; name: string };
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [banners, setBanners] = useState<any[]>([]);
  const [modalState, setModalState] = useState<{ isOpen: boolean; title: string; description: string; type: 'qr' | null }>({
    isOpen: false,
    title: "",
    description: "",
    type: null
  });
  
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const { data: session } = useSession();

  useEffect(() => {
    // Load Categories
    apiFetch("categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Failed to load categories:", err));

    // Load Companies
    apiFetch("companies")
      .then(res => res.json())
      .then(data => setCompanies(data))
      .catch(err => console.error("Failed to load companies:", err));

    // Load Banners
    apiFetch("banners")
      .then(res => res.json())
      .then(data => setBanners(data))
      .catch(console.error);

    // Load News
    apiFetch("news")
      .then(res => res.json())
      .then(data => setNews(data))
      .catch(console.error);

    // Load Events
    apiFetch("events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 selection:bg-blue-200 overflow-x-hidden">
      
      {/* Premium Glassmorphism Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-500 rounded-full ${isScrolled ? 'bg-white/70 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 px-6 h-16' : 'bg-transparent px-2 h-20'}`}>
            
            {/* Logo */}
            <div className="flex items-center gap-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-black tracking-tighter flex items-center gap-1"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <span className="text-white text-lg">C</span>
                </div>
                <span className="text-slate-900">City<span className="text-blue-600">Hub</span></span>
              </motion.div>
              
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md rounded-full cursor-pointer hover:bg-white border border-slate-200/50 transition shadow-sm">
                <MapPin size={16} className="text-blue-600" />
                <span className="text-sm font-semibold text-slate-700">Кокшетау</span>
              </div>
            </div>

            {/* Centered Search (Only visible when scrolled) */}
            <motion.div 
              initial={false}
              animate={{ opacity: isScrolled ? 1 : 0, y: isScrolled ? 0 : -10, scale: isScrolled ? 1 : 0.95 }}
              className="hidden lg:flex flex-1 max-w-lg mx-8 relative pointer-events-none"
            >
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Поиск по городу..."
                className="w-full bg-white/50 backdrop-blur-md border border-slate-200 rounded-full py-2.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all shadow-sm placeholder:text-slate-400 pointer-events-auto"
              />
            </motion.div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link href={session ? "/profile/chats" : "/login"} className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/50 hover:bg-white backdrop-blur border border-slate-200/50 transition shadow-sm relative">
                <Bell size={20} className="text-slate-600" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </Link>
              {session ? (
                <Link href={session.user?.email === "business@cityhub.kz" ? "/business" : "/profile"} className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition shadow-[0_8px_20px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.18)] hover:-translate-y-0.5 duration-300">
                  <User size={18} />
                  <span>Профиль</span>
                </Link>
              ) : (
                <Link href="/login" className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition shadow-[0_8px_20px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.18)] hover:-translate-y-0.5 duration-300">
                  <User size={18} />
                  <span>Войти</span>
                </Link>
              )}
              <button className="p-2.5 rounded-full hover:bg-slate-100 transition md:hidden">
                <Menu size={24} className="text-slate-900" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="pb-32 pt-24">
        
        {/* Banners Slider */}
        {banners.length > 0 && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 mb-8">
            <div className="relative w-full h-[200px] md:h-[350px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] group">
              <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory hide-scrollbar">
                {banners.map((banner, index) => (
                  <div key={banner.id} className="w-full h-full shrink-0 snap-center relative cursor-pointer">
                    <img src={banner.imageUrl} alt={`Banner ${index}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                    {banner.link && (
                      <div className="absolute bottom-6 left-6">
                        <Link href={banner.link} className="bg-white/20 backdrop-blur-md text-white font-bold px-6 py-2 rounded-full hover:bg-white hover:text-slate-900 transition-colors">
                          Подробнее
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {/* Custom scrollbar hiding in css or global.css should be handled, or standard tailwind plugins */}
            <style jsx>{`
              .hide-scrollbar::-webkit-scrollbar { display: none; }
              .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
          </section>
        )}

        {/* Dynamic Hero Section */}
        <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-20">
          {/* Animated Background Blob */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-tr from-blue-400/30 via-indigo-500/20 to-purple-400/30 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
          
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="flex flex-col items-center text-center pt-14 pb-20"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-8"
            >
              <Sparkles size={16} className="text-amber-500" />
              <span className="text-sm font-semibold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Новый уровень городской жизни</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter text-slate-900 mb-6 leading-[1.05]">
              Весь город <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 drop-shadow-sm">в твоем кармане</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-500 font-medium max-w-3xl mb-12 leading-relaxed tracking-tight">
              От заказа любимой еды до поиска работы и услуг. CityHub объединяет жителей и лучший бизнес Кокшетау в одном премиальном приложении.
            </p>

            {/* Giant Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
              className="w-full max-w-4xl relative group"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-700"></div>
              <div className="relative flex items-center w-full h-20 md:h-24 bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] border border-white overflow-hidden pr-3 pl-8">
                <Search className="text-blue-500 w-6 h-6 md:w-8 md:h-8 mr-4" />
                <input 
                  type="text" 
                  placeholder="Что ищете? Напр: 'Автосервис', 'Пицца', 'Ремонт'" 
                  className="flex-1 bg-transparent border-none outline-none text-xl md:text-2xl font-medium placeholder:text-slate-300 text-slate-800"
                />
                <button className="hidden sm:block h-12 md:h-16 px-8 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-lg transition shadow-md hover:shadow-lg">
                  Найти
                </button>
                <button className="sm:hidden h-12 w-12 bg-slate-900 text-white rounded-full flex items-center justify-center">
                  <Search size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Categories Bento Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-4xl font-black tracking-tighter mb-2 text-slate-900">Сервисы</h2>
              <p className="text-lg text-slate-500 font-medium">Все что нужно для комфортной жизни</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {CATEGORIES.map((cat, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.04, translateY: -6 }}
                whileTap={{ scale: 0.98 }}
                key={cat.id} 
                className="relative bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-slate-100 cursor-pointer overflow-hidden group transition-all duration-300"
              >
                <div className={`absolute -bottom-10 -right-10 w-48 h-48 bg-gradient-to-br ${cat.color} rounded-full blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity duration-700`}></div>
                
                <div className="relative z-10 flex flex-col items-start gap-6">
                  <div className={`w-16 h-16 rounded-[1.5rem] bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl shadow-lg shadow-slate-200 group-hover:shadow-xl transition-all duration-500 group-hover:scale-110`}>
                    <span className="drop-shadow-sm">{cat.icon}</span>
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <span className="text-xl font-black text-slate-800 tracking-tight">{cat.name}</span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center transition-colors">
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Bento Layout (Apple Style) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
              
              {/* Main Feature - Map */}
              <motion.div 
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.96 }}
                className="md:col-span-2 relative rounded-[3rem] overflow-hidden bg-slate-900 shadow-[0_20px_50px_rgba(15,_23,_42,_0.3)] group cursor-pointer border border-slate-800 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 mix-blend-luminosity"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-8 md:p-14 w-full flex flex-col md:flex-row justify-between items-end gap-6 z-10">
                  <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/30 border border-blue-400/40 text-blue-300 text-sm font-bold mb-6 backdrop-blur-xl">
                      <MapPin size={16} /> Интеграция 2GIS
                    </div>
                    <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-4 tracking-tight">Компании<br/>на карте города</h3>
                    <p className="text-slate-300 font-medium max-w-md text-lg">Находите ближайшие рестораны, СТО и аптеки в реальном времени.</p>
                  </div>
                  <button className="h-16 px-10 bg-white text-slate-900 rounded-full font-black text-lg shadow-2xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-3 shrink-0">
                    <Navigation size={24} />
                    Открыть карту
                  </button>
                </div>
              </motion.div>

              {/* Side Feature - Kaspi QR Style */}
              <motion.div 
                onClick={() => setModalState({ isOpen: true, title: "Ваш QR-код", description: "Покажите этот QR-код на кассе для начисления и списания бонусов CityHub.", type: 'qr' })}
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.96 }}
                className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 shadow-[0_20px_50px_rgba(79,_70,_229,_0.3)] p-8 md:p-12 flex flex-col justify-between group cursor-pointer transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-[80px] group-hover:opacity-20 transition-opacity duration-700"></div>
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-bold mb-6 backdrop-blur-xl">
                    Бонусы CityHub
                  </div>
                  <h3 className="text-4xl font-black text-white leading-tight tracking-tight">Ваш личный<br/>QR-код</h3>
                </div>
                
                <div className="w-full aspect-square bg-white rounded-[2rem] mt-8 flex items-center justify-center shadow-2xl group-hover:scale-[1.05] group-hover:rotate-3 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-3 border-[3px] border-dashed border-slate-200 rounded-[1.5rem]"></div>
                  <QrCode size={120} className="text-indigo-600 drop-shadow-md" />
                </div>
              </motion.div>

           </div>
        </section>

        {/* Hot Promotions Horizontal Scroll */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-500 shadow-inner">
                <TrendingUp size={24} />
              </span>
              Горячие предложения
            </h2>
            <button className="text-blue-600 font-bold flex items-center gap-1 hover:underline bg-blue-50 px-4 py-2 rounded-full">
              Все акции <ChevronRight size={18} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {companies.length > 0 ? companies.map((company) => {
              const rating = calculateRating(company.reviews);
              return (
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                key={company.id} 
                className="bg-white rounded-[2.5rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 group cursor-pointer flex flex-col transition-all duration-300"
              >
                <Link href={`/company/${company.id}`} className="flex flex-col h-full">
                <div className="h-64 rounded-[2rem] overflow-hidden relative mb-5 bg-slate-100">
                  <div className="absolute inset-0 bg-slate-900/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                  {/* Заглушка для изображения, так как в MVP фото не хранятся */}
                  <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" alt={company.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <span className="bg-blue-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg tracking-wide">
                      {company.category?.name || "Бизнес"}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors shadow-lg">
                    <Heart size={18} />
                  </div>
                </div>

                <div className="px-2 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{company.name}</h3>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1.5 rounded-lg text-amber-500 font-bold text-sm shadow-sm">
                      <Star size={14} fill="currentColor" /> {rating > 0 ? rating.toFixed(1) : "Новое"}
                    </div>
                  </div>
                  
                  <p className="text-slate-500 font-medium text-sm line-clamp-2 mb-4">
                    {company.description}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <MapPin size={14} /> Открыто
                    </div>
                    <span className="text-blue-600 font-bold flex items-center gap-1 text-sm group-hover:translate-x-1 transition-transform">
                      Подробнее <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
                </Link>
              </motion.div>
            )}) : (
               <div className="col-span-3 text-center py-12 text-slate-500 font-medium">Загрузка компаний... (Убедитесь, что backend запущен на порту 3001)</div>
            )}
          </div>
        </section>

        {/* City News & Events Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* News Feed */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black tracking-tight text-slate-900">Новостная лента</h2>
                <button className="text-blue-600 font-bold hover:underline text-sm">Все новости</button>
              </div>
              <div className="flex flex-col gap-6">
                {news.length > 0 ? news.map((item) => (
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    key={item.id} 
                    className="flex gap-4 p-4 bg-white rounded-3xl shadow-sm border border-slate-100 cursor-pointer group"
                  >
                    <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-slate-100">
                      {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />}
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-xs font-bold text-slate-400 mb-1">{new Date(item.createdAt).toLocaleDateString()}</span>
                      <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-1">{item.content}</p>
                    </div>
                  </motion.div>
                )) : <div className="text-slate-500 p-6 bg-slate-50 rounded-3xl">Загрузка новостей...</div>}
              </div>
            </div>

            {/* Events Board */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black tracking-tight text-slate-900">Афиша мероприятий</h2>
                <button className="text-blue-600 font-bold hover:underline text-sm">Вся афиша</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {events.length > 0 ? events.map((event) => (
                  <motion.div 
                    whileHover={{ y: -5 }}
                    key={event.id} 
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer group"
                  >
                    <div className="h-40 bg-slate-100 relative overflow-hidden">
                      {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />}
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl text-center shadow-sm">
                        <div className="text-xs font-bold text-red-500 uppercase">{new Date(event.date).toLocaleString('ru-RU', { month: 'short' })}</div>
                        <div className="text-xl font-black text-slate-900 leading-none">{new Date(event.date).getDate()}</div>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{event.title}</h3>
                      <div className="flex flex-col gap-2 text-sm text-slate-500">
                        <div className="flex items-center gap-2 font-medium">
                          <MapPin size={14} className="text-slate-400" /> {event.location}
                        </div>
                        <div className="flex items-center gap-2 font-medium">
                          <span className="w-3 h-3 rounded-full bg-emerald-400"></span> Скоро
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )) : <div className="text-slate-500 p-6 bg-slate-50 rounded-3xl col-span-2">Загрузка мероприятий...</div>}
              </div>
            </div>

          </div>
        </section>

      </main>

      <MockModal 
        isOpen={modalState.isOpen} 
        onClose={() => setModalState(prev => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        description={modalState.description}
        icon={modalState.type === 'qr' ? (
          <div className="w-48 h-48 bg-white border-2 border-slate-100 rounded-2xl p-4 shadow-sm mb-2 relative overflow-hidden flex justify-center items-center">
             <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=cityhub-bonus-12345" alt="QR Code" className="w-full h-full" />
             <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
          </div>
        ) : undefined}
      />
    </div>
  );
}
