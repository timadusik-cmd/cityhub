"use client";

import React, { useEffect, useState } from "react";
import { CreditCard, Package, Star, ArrowRight, MessageSquare, Briefcase, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MockModal } from "@/components/MockModal";
import { useUserData } from "@/hooks/useUserData";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  companies?: any[];
  reviews?: { id: string; rating: number; text: string; createdAt: string; company: { name: string, id: string } }[];
  favorites?: { id: string; createdAt: string; company: { name: string, id: string } }[];
}

export default function ProfileDashboard() {
  const router = useRouter();
  const { session, userData: userProfile, loading, status } = useUserData();
  const [modalState, setModalState] = useState<{ isOpen: boolean; title: string; description: string; type: 'orders' | 'bonus' | 'kaspi' | null }>({
    isOpen: false,
    title: "",
    description: "",
    type: null
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (loading || status === "loading") {
    return <div className="flex justify-center items-center h-64">Загрузка профиля...</div>;
  }

  const name = userProfile?.name || session?.user?.name || "Пользователь";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-black tracking-tight">Добро пожаловать, {name}!</h2>
        
        {userProfile?.companies && userProfile.companies.length > 0 && (
          <Link href="/business" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2 text-sm shadow-md shadow-blue-500/20">
            <Briefcase size={18} /> Управление бизнесом
          </Link>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div 
          onClick={() => setModalState({ isOpen: true, title: "Активные заказы", description: "У вас пока нет активных заказов. Закажите что-нибудь вкусное прямо сейчас!", type: 'orders' })}
          whileHover={{ y: -4 }} 
          className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-start gap-4 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package size={24} />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 mb-1">0</div>
            <div className="text-sm font-medium text-slate-500">Активных заказов</div>
          </div>
        </motion.div>

        <motion.div 
          onClick={() => setModalState({ isOpen: true, title: "Ваши бонусы", description: "У вас 450 CityHub Бонусов. Покажите этот QR-код на кассе для списания.", type: 'bonus' })}
          whileHover={{ y: -4 }} 
          className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-start gap-4 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <Star size={24} />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 mb-1">450</div>
            <div className="text-sm font-medium text-slate-500">CityHub Бонусов</div>
          </div>
        </motion.div>

        <motion.div 
          onClick={() => setModalState({ isOpen: true, title: "Kaspi Pay / Apple Pay", description: "Интеграция с платежными системами находится в разработке. Сейчас оплата происходит напрямую через терминал или наличными.", type: 'kaspi' })}
          whileHover={{ y: -4 }} 
          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 shadow-premium flex flex-col justify-between cursor-pointer group text-white"
        >
          <div className="flex items-center justify-between w-full">
             <CreditCard size={24} className="text-slate-400" />
             <div className="w-12 h-8 bg-white/20 backdrop-blur rounded-md flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-red-500 opacity-80 -mr-1"></div>
                <div className="w-4 h-4 rounded-full bg-orange-500 opacity-80"></div>
             </div>
          </div>
          <div className="mt-8">
            <div className="text-sm font-medium text-slate-400 mb-1">Kaspi Pay / Apple Pay</div>
            <div className="text-xl font-bold tracking-widest">•••• 4209</div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-lg">Недавние действия</h3>
          <button className="text-blue-600 font-medium text-sm hover:underline flex items-center gap-1">
            Смотреть все <ArrowRight size={16} />
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {userProfile?.reviews && userProfile.reviews.length > 0 ? userProfile.reviews.map((review) => (
            <Link href={`/company/${review.company.id}`} key={review.id} className="block hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                     <MessageSquare size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Оставил(а) отзыв на "{review.company.name}"</h4>
                    <p className="text-sm text-slate-500">{new Date(review.createdAt).toLocaleDateString("ru-RU", { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
                <div className="flex items-center text-amber-500 font-bold gap-1 bg-amber-50 px-2.5 py-1 rounded-lg">
                  {review.rating} <Star size={14} fill="currentColor" />
                </div>
              </div>
            </Link>
          )) : (
            <div className="px-6 py-8 text-center text-slate-500">
              У вас пока нет недавних действий. Оставьте отзыв о любимом заведении!
            </div>
          )}
        </div>
      </div>
      {/* Favorites List */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mt-6">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-lg text-red-500 flex items-center gap-2">
            <Heart size={20} fill="currentColor" /> Моё Избранное
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {userProfile?.favorites && userProfile.favorites.length > 0 ? userProfile.favorites.map((fav) => (
            <Link href={`/company/${fav.company.id}`} key={fav.id} className="block hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                     <Heart size={20} className="text-red-500" fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{fav.company.name}</h4>
                    <p className="text-sm text-slate-500">Добавлено {new Date(fav.createdAt).toLocaleDateString("ru-RU", { day: 'numeric', month: 'long' })}</p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-slate-300" />
              </div>
            </Link>
          )) : (
            <div className="px-6 py-8 text-center text-slate-500">
              Вы еще ничего не добавили в избранное.
            </div>
          )}
        </div>
      </div>

      <MockModal 
        isOpen={modalState.isOpen} 
        onClose={() => setModalState(prev => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        description={modalState.description}
        icon={modalState.type === 'bonus' ? (
          <div className="w-48 h-48 bg-white border-2 border-slate-100 rounded-2xl p-4 shadow-sm mb-2 relative overflow-hidden flex justify-center items-center">
             <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=cityhub-bonus-12345" alt="QR Code" className="w-full h-full" />
             <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
          </div>
        ) : undefined}
      />
    </div>
  );
}
