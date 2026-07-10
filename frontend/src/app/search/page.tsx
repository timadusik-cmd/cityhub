"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ChevronLeft, ChevronRight, ArrowRight, MapPin, Star, History, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { apiFetch } from "@/lib/api";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query || query.trim() === "") {
      setResults([]);
      return;
    }
    setLoading(true);
    const delayDebounce = setTimeout(() => {
      apiFetch(`companies/search?q=${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
          setResults(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  return (
    <div className="min-h-screen bg-white">
      
      {/* Search Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm py-4 px-4 sm:px-6 lg:px-8">
         <div className="max-w-4xl mx-auto flex items-center gap-4">
            <Link href="/" className="text-slate-500 hover:text-slate-900 transition p-2 bg-slate-50 rounded-full">
               <ChevronLeft size={24} />
            </Link>
            
            <div className="flex-1 relative flex items-center">
               <Search size={20} className="absolute left-4 text-blue-500" />
               <input 
                 autoFocus
                 type="text" 
                 value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 placeholder="Найти услуги, товары, компании..." 
                 className="w-full h-14 pl-12 pr-4 bg-slate-100 border-none rounded-2xl outline-none text-lg font-medium text-slate-900 placeholder:text-slate-400 focus:bg-slate-50 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-inner"
               />
               {query && (
                 <button onClick={() => setQuery("")} className="absolute right-4 text-xs font-bold text-slate-400 bg-slate-200 px-2 py-1 rounded">ESC</button>
               )}
            </div>
         </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {!query ? (
          <div className="space-y-8">
             {/* Recent Searches */}
             <div>
                <h3 className="font-bold text-slate-400 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                   <History size={16} /> История поиска
                </h3>
                <div className="flex flex-wrap gap-2">
                   {["Автомойка", "Доставка пиццы", "Ремонт iPhone", "Фитнес зал"].map(term => (
                      <button key={term} className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-700 rounded-full text-sm font-medium transition">
                         {term}
                      </button>
                   ))}
                </div>
             </div>

             {/* Recommendations */}
             <div>
                <h3 className="font-bold text-slate-400 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                   <Sparkles size={16} /> Популярное сейчас
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                   {[
                     { name: "Шиномонтаж", desc: "Сезонная смена шин", icon: "🚗" },
                     { name: "Суши и Роллы", desc: "С быстрой доставкой", icon: "🍣" },
                     { name: "Маникюр", desc: "Запись на сегодня", icon: "💅" },
                     { name: "Цветы", desc: "Круглосуточные магазины", icon: "💐" },
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:shadow-md hover:border-blue-100 cursor-pointer transition group">
                         <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl group-hover:bg-blue-50 transition">{item.icon}</div>
                         <div>
                            <div className="font-bold text-slate-900 group-hover:text-blue-600 transition">{item.name}</div>
                            <div className="text-xs text-slate-500">{item.desc}</div>
                         </div>
                         <ArrowRight size={16} className="ml-auto text-slate-300 group-hover:text-blue-500 transition -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100" />
                      </div>
                   ))}
                </div>
             </div>
          </div>
        ) : (
          <div className="space-y-2">
             <p className="text-sm font-medium text-slate-500 mb-4 px-2">Результаты по запросу «{query}»</p>
             
             {loading ? (
                <div className="p-4 text-slate-500">Поиск...</div>
             ) : results.length > 0 ? results.map((result, i) => (
               <Link href={`/company/${result.id}`} key={result.id}>
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.05 }}
                   className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 cursor-pointer transition group"
                 >
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600`}>
                      <MapPin size={20} />
                   </div>
                   <div className="flex-1">
                      <div className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition">{result.name}</div>
                      <div className="text-sm text-slate-500 flex items-center gap-2">
                         <span className="flex items-center text-amber-500"><Star size={12} fill="currentColor" className="mr-0.5" /> 4.9</span>
                         {result.category?.name || "Компания"}
                      </div>
                   </div>
                   <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-500" />
                 </motion.div>
               </Link>
             )) : (
                <div className="p-4 text-slate-500 text-center py-10 bg-slate-50 rounded-2xl">
                   Ничего не найдено. Попробуйте другой запрос.
                </div>
             )}
          </div>
        )}

      </main>
    </div>
  );
}
