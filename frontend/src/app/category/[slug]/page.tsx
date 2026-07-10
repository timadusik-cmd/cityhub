"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, SlidersHorizontal, MapPin, Star, Heart, Clock } from "lucide-react";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";
import { calculateRating } from "@/lib/utils";

interface Company {
  id: string;
  name: string;
  description: string;
  category: { id: string; name: string };
  reviews: any[];
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const { data: session } = useSession();
  const [userId, setUserId] = useState<string | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  
  const categoryName = slug === 'auto' ? 'Авто' : slug === 'food' ? 'Еда' : slug === 'services' ? 'Услуги' : 'Еще';

  useEffect(() => {
    apiFetch("companies")
      .then(res => res.json())
      .then((data: Company[]) => {
        const filtered = data.filter(c => c.category?.name === categoryName);
        setCompanies(filtered);
        setFilteredCompanies(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка:", err);
        setLoading(false);
      });
  }, [categoryName]);

  useEffect(() => {
    if (session?.user?.email) {
      apiFetch(`users/email/${session.user.email}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.id) {
            setUserId(data.id);
            // Fetch user favorites
            apiFetch(`favorites/${data.id}`)
              .then(r => r.json())
              .then(favs => {
                const favIds = new Set<string>(favs.map((f: any) => f.companyId));
                setFavorites(favIds);
              })
              .catch(console.error);
          }
        })
        .catch(console.error);
    }
  }, [session]);

  const applyFilter = (filter: string) => {
    setActiveFilter(filter);
    let result = [...companies];

    if (filter === "rating") {
      result.sort((a, b) => {
        const ratingA = calculateRating(a.reviews);
        const ratingB = calculateRating(b.reviews);
        return ratingB - ratingA;
      });
    } else if (filter === "nearby") {
      // Имитация случайной выборки для MVP
      result = result.sort(() => Math.random() - 0.5).slice(0, Math.max(1, Math.floor(result.length / 2)));
    } else if (filter === "open") {
      // Имитация открытых заведений (просто обрезаем)
      result = result.slice(0, Math.max(1, result.length - 1));
    }

    setFilteredCompanies(result);
  };

  const toggleFavorite = async (e: React.MouseEvent, companyId: string) => {
    e.preventDefault();
    if (!userId) {
      alert("Войдите в систему, чтобы добавлять в Избранное.");
      return;
    }
    
    // Optimistic UI update
    const newFavs = new Set(favorites);
    if (newFavs.has(companyId)) {
      newFavs.delete(companyId);
    } else {
      newFavs.add(companyId);
    }
    setFavorites(newFavs);

    try {
      await apiFetch("favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, companyId })
      });
    } catch (err) {
      console.error(err);
      // Revert on error
      setFavorites(favorites);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold tracking-tight capitalize">{categoryName}</h1>
          <button className="p-2 -mr-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Filters Row */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
           <button onClick={() => applyFilter('all')} className={`px-4 py-2 rounded-full text-sm font-bold shrink-0 transition ${activeFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'}`}>Все</button>
           <button onClick={() => applyFilter('nearby')} className={`px-4 py-2 rounded-full text-sm font-bold shrink-0 transition ${activeFilter === 'nearby' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'}`}>Рядом</button>
           <button onClick={() => applyFilter('rating')} className={`px-4 py-2 rounded-full text-sm font-bold shrink-0 transition ${activeFilter === 'rating' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'}`}>С высоким рейтингом</button>
           <button onClick={() => applyFilter('open')} className={`px-4 py-2 rounded-full text-sm font-bold shrink-0 transition ${activeFilter === 'open' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'}`}>Открыто сейчас</button>
        </div>

        <p className="text-sm font-medium text-slate-500 mb-6">Найдено {filteredCompanies.length} заведений</p>

        {loading ? (
          <div className="py-12 text-center text-slate-500 font-medium">Загрузка заведений...</div>
        ) : filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCompanies.map((company) => {
              const isFavorite = favorites.has(company.id);
              const rating = calculateRating(company.reviews);
              return (
              <Link href={`/company/${company.id}`} key={company.id} className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-premium transition-all duration-300 overflow-hidden flex flex-col">
                <div className="h-48 relative overflow-hidden bg-slate-100">
                  <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80" alt={company.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button 
                    className={`absolute top-4 right-4 w-8 h-8 backdrop-blur rounded-full flex items-center justify-center transition shadow-sm z-10 ${isFavorite ? 'bg-red-50 text-red-500' : 'bg-white/90 text-slate-400 hover:text-red-500'}`} 
                    onClick={(e) => toggleFavorite(e, company.id)}
                  >
                    <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                  </button>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                       <h3 className="font-bold text-xl mb-2 group-hover:text-blue-600 transition-colors">{company.name}</h3>
                       <div className="flex items-center gap-1 bg-amber-50 px-2 py-1.5 rounded-lg text-amber-500 font-bold text-sm">
                         <Star size={14} fill="currentColor" /> {rating > 0 ? rating.toFixed(1) : "Новое"}
                       </div>
                    </div>
                  
                  <p className="text-xs text-slate-500 mb-4">{company.reviews?.length || 0} отзывов</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="px-2 py-1 bg-slate-50 text-slate-500 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {company.category?.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 pt-4 border-t border-slate-100 mt-auto">
                    <div className="flex items-center gap-1.5 truncate pr-2">
                      <MapPin size={14} className="shrink-0" />
                      <span className="truncate">Кокшетау</span>
                    </div>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-slate-500 font-medium">Нет заведений в данной категории</div>
        )}

      </main>
    </div>
  );
}
