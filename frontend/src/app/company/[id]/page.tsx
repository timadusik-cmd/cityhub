"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Star, MapPin, Clock, Phone, Heart, Share2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { MockModal } from "@/components/MockModal";
import { apiFetch } from "@/lib/api";
import { calculateRating } from "@/lib/utils";
import { useUserData } from "@/hooks/useUserData";

interface CompanyDetail {
  id: string;
  name: string;
  description: string;
  category?: { name: string };
  products?: { id: string; name: string; description: string; price: number; imageUrl?: string }[];
  reviews?: { id: string; rating: number; text?: string; comment?: string; user?: { name: string } }[];
}

export default function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { userData, userId } = useUserData();
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [modalState, setModalState] = useState<{ isOpen: boolean; title: string; description: string }>({
    isOpen: false,
    title: "",
    description: ""
  });

  useEffect(() => {
    apiFetch(`companies/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        setCompany(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load company:", err);
        setLoading(false);
      });
  }, [resolvedParams.id]);

  useEffect(() => {
    if (userId) {
      // Check if this company is in user's favorites
      apiFetch(`favorites/${userId}`)
        .then(r => r.json())
        .then(favs => {
          if (favs.some((f: any) => f.companyId === resolvedParams.id)) {
            setIsFavorite(true);
          }
        })
        .catch(console.error);
    }
  }, [userId, resolvedParams.id]);

  const submitReview = async () => {
    if (!userId) return alert("Пожалуйста, войдите в систему, чтобы оставить отзыв.");
    if (!reviewText) return;
    setIsSubmitting(true);
    
    try {
      const res = await apiFetch("reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          text: reviewText,
          companyId: resolvedParams.id,
          userId
        })
      });
      
      if (res.ok) {
        const newReview = await res.json();
        // Временно добавляем отзыв в стейт, чтобы он сразу появился
        setCompany(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            reviews: [newReview, ...(prev.reviews || [])]
          };
        });
        setShowReviewForm(false);
        setReviewText("");
        setRating(5);
      } else {
        alert("Ошибка при добавлении отзыва");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFavorite = async () => {
    if (!userId) return alert("Пожалуйста, войдите в систему, чтобы добавлять в Избранное.");
    
    // Optimistic toggle
    setIsFavorite(!isFavorite);
    
    try {
      await apiFetch("favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, companyId: resolvedParams.id })
      });
    } catch (err) {
      console.error(err);
      setIsFavorite(isFavorite); // Revert on error
    }
  };

  const handleMessageClick = async () => {
    if (!userId) return alert("Пожалуйста, войдите в систему, чтобы написать сообщение.");
    try {
      const res = await apiFetch("chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, companyId: resolvedParams.id })
      });
      if (res.ok) {
        router.push("/profile/chats");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>;
  }

  if (!company) {
    return <div className="min-h-screen flex items-center justify-center">Компания не найдена</div>;
  }
  
  return (
    <div className="min-h-screen bg-[#fafbfc] pb-32">
      
      {/* Premium Cover Photo / Header */}
      <div className="relative w-full h-[300px] md:h-[450px]">
        {/* В MVP картинка статичная заглушка */}
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80" alt={company.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
        
        {/* Top Navigation */}
        <div className="absolute top-0 w-full p-4 md:p-6 flex items-center justify-between z-10">
          <Link href="/" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition">
            <ChevronLeft size={24} />
          </Link>
          <div className="flex gap-3">
             <button className="w-10 h-10 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/20 transition">
              <Share2 size={20} />
            </button>
            <button 
              className={`w-10 h-10 backdrop-blur rounded-full flex items-center justify-center transition ${isFavorite ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-white/10 text-white hover:bg-white/20'}`}
              onClick={toggleFavorite}
            >
              <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Company Info floating on image */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-6">
           <div className="flex-1 w-full text-white">
              <div className="flex items-center gap-2 mb-2">
                 <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-lg">
                    <ShieldCheck size={14} /> Проверено
                 </span>
                 <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                    {company.category?.name || "Бизнес"}
                 </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">{company.name}</h1>
              <p className="text-lg text-slate-200 font-medium max-w-2xl">{company.description}</p>
           </div>
           
           <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-full md:w-80 shrink-0 shadow-2xl">
              <div className="flex items-center justify-between mb-4 text-white">
                 <div className="flex items-center gap-2">
                    <div className="text-4xl font-black">{calculateRating(company.reviews) > 0 ? calculateRating(company.reviews).toFixed(1) : "5.0"}</div>
                    <div className="flex flex-col">
                       <div className="flex text-amber-400"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
                       <div className="text-xs text-slate-300">{company.reviews?.length || 0} отзывов</div>
                    </div>
                 </div>
              </div>
              <button className="w-full bg-white text-slate-900 font-bold text-lg rounded-2xl py-3.5 shadow-xl hover:scale-105 transition-transform duration-300 mb-3">
                 Записаться / Бронь
              </button>
              <button onClick={handleMessageClick} className="w-full bg-blue-600/90 text-white font-bold text-lg rounded-2xl py-3.5 shadow-xl hover:scale-105 transition-transform duration-300">
                 Написать сообщение
              </button>
           </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-8">
         
         <div className="flex-1 space-y-10">
            {/* Quick Info */}
            <section className="bg-white rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-wrap gap-8 items-center justify-between">
               <div className="flex items-center gap-5 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer group">
                 <div className="w-14 h-14 bg-slate-50 group-hover:bg-blue-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-blue-600 transition-colors"><MapPin size={28} /></div>
                 <div>
                   <p className="font-bold text-lg text-slate-900">Кокшетау</p>
                   <p className="text-sm font-medium text-slate-500">Смотреть на карте</p>
                 </div>
               </div>
               <div className="flex items-center gap-5 text-slate-700">
                 <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500"><Clock size={28} /></div>
                 <div>
                   <p className="font-bold text-lg text-slate-900">09:00 - 22:00</p>
                   <p className="text-sm text-green-500 font-bold">Открыто</p>
                 </div>
               </div>
               <div className="flex items-center gap-5 text-slate-700 hover:text-green-600 transition-colors cursor-pointer group">
                 <div className="w-14 h-14 bg-slate-50 group-hover:bg-green-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-green-600 transition-colors"><Phone size={28} /></div>
                 <div>
                   <p className="font-bold text-lg text-slate-900">+7 777 000 00 00</p>
                   <p className="text-sm font-medium text-slate-500">Позвонить</p>
                 </div>
               </div>
            </section>

             {/* Menu/Products */}
            <section>
              <div className="flex flex-col mb-8">
                <h2 className="text-3xl font-black tracking-tighter">Услуги и Товары</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {company.products && company.products.length > 0 ? company.products.map(product => (
                    <div key={product.id} className="bg-white rounded-[2rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 flex gap-5 transition-all duration-300 cursor-pointer hover:-translate-y-1">
                       <div className="w-28 h-28 rounded-2xl bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                         {product.imageUrl ? (
                           <img src={`http://localhost:3001${product.imageUrl}`} alt={product.name} className="w-full h-full object-cover" />
                         ) : (
                           <span className="text-4xl">🛍️</span>
                         )}
                       </div>
                       <div className="flex flex-col justify-center py-1">
                          <h4 className="font-bold text-lg text-slate-900 leading-tight mb-2">{product.name}</h4>
                          <p className="text-sm text-slate-500 mb-3 line-clamp-2">{product.description}</p>
                          <p className="font-black text-blue-600 text-xl mt-auto">{product.price} ₸</p>
                       </div>
                    </div>
                 )) : (
                    <div className="text-slate-500 bg-slate-50 rounded-2xl p-8 text-center font-medium border border-dashed border-slate-200">
                      У этой компании пока нет добавленных товаров или услуг.
                    </div>
                 )}
              </div>
            </section>

            {/* Reviews */}
            <section>
               <div className="flex items-center justify-between mb-6">
                 <h2 className="text-2xl font-black tracking-tight">Отзывы клиентов</h2>
                 {!showReviewForm && (
                   <button 
                     onClick={() => setShowReviewForm(true)}
                     className="text-blue-600 font-bold text-sm bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition"
                   >
                     Оставить отзыв
                   </button>
                 )}
               </div>
               
               {showReviewForm && (
                 <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
                   <h3 className="font-bold mb-4">Новый отзыв</h3>
                   <div className="flex items-center gap-2 mb-4">
                     {[1,2,3,4,5].map(num => (
                       <button key={num} onClick={() => setRating(num)} className="text-2xl hover:scale-110 transition">
                         <Star size={24} fill={num <= rating ? "#fbbf24" : "none"} className={num <= rating ? "text-amber-400" : "text-slate-300"} />
                       </button>
                     ))}
                   </div>
                   <textarea
                     value={reviewText}
                     onChange={(e) => setReviewText(e.target.value)}
                     className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 mb-4"
                     placeholder="Напишите ваш отзыв здесь..."
                     rows={3}
                   ></textarea>
                   <div className="flex gap-3">
                     <button 
                       onClick={submitReview}
                       disabled={isSubmitting || !userId}
                       className="bg-blue-600 text-white font-bold py-2 px-6 rounded-xl hover:bg-blue-700 disabled:opacity-50"
                     >
                       {isSubmitting ? "Отправка..." : "Опубликовать"}
                     </button>
                     <button 
                       onClick={() => setShowReviewForm(false)}
                       className="bg-slate-100 text-slate-700 font-bold py-2 px-6 rounded-xl hover:bg-slate-200"
                     >
                       Отмена
                     </button>
                   </div>
                   {!userId && session && <p className="text-xs text-amber-500 mt-3">Пожалуйста, войдите в систему.</p>}
                 </div>
               )}
               
               <div className="space-y-4">
                 {company.reviews && company.reviews.length > 0 ? company.reviews.map(review => (
                   <div key={review.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                     <div className="flex items-center justify-between mb-4">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">{review.user?.name?.[0] || 'A'}</div>
                         <div>
                           <div className="font-bold text-slate-900 flex items-center gap-2">{review.user?.name || 'Аноним'} <CheckCircle2 size={14} className="text-blue-500" /></div>
                         </div>
                       </div>
                       <div className="flex text-amber-400">
                         {Array.from({length: review.rating}).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                       </div>
                     </div>
                     <p className="text-slate-700 leading-relaxed">{review.text || review.comment}</p>
                   </div>
                 )) : (
                   <div className="text-slate-500 italic py-4">Пока нет отзывов</div>
                 )}
               </div>
            </section>
         </div>

         {/* Sidebar Widget (Map & Promotions) */}
         <aside className="w-full md:w-[350px] shrink-0 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
               <h3 className="font-bold text-lg mb-4">Карта и адрес</h3>
               <div className="w-full h-48 rounded-2xl mb-4 relative overflow-hidden flex items-center justify-center border border-slate-200 shadow-inner">
                 <MapGLWidget />
               </div>
               <button className="w-full py-3 bg-slate-100 text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition">Проложить маршрут</button>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 shadow-premium text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
               <div className="inline-block px-2 py-1 bg-white/20 backdrop-blur rounded text-xs font-bold mb-3 uppercase tracking-wider">Кэшбек 5%</div>
               <h3 className="font-black text-2xl leading-tight mb-2">Оплати через<br/>CityHub</h3>
               <p className="text-white/80 text-sm mb-6">Получи моментальный кэшбек на свой счет при оплате через приложение.</p>
               <button 
                 onClick={() => setModalState({ isOpen: true, title: "Сканирование QR", description: "Функция камеры для сканирования QR-кодов заведений находится в разработке." })}
                 className="w-full py-3 bg-white text-indigo-600 font-black rounded-xl hover:scale-105 transition shadow-lg"
               >
                 Сканировать QR
               </button>
            </div>
         </aside>
      </main>

      <MockModal 
        isOpen={modalState.isOpen} 
        onClose={() => setModalState(prev => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        description={modalState.description}
      />
    </div>
  );
}
