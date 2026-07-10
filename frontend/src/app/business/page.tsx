"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, Users, Eye, ShoppingBag, ArrowUpRight, ArrowDownRight, PlusCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";

export default function BusinessDashboard() {
  const { data: session } = useSession();
  const [companyId, setCompanyId] = useState<string | null>(null);
  
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (session?.user?.email) {
      apiFetch(`users/email/${session.user.email}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.companies && data.companies.length > 0) {
            setCompanyId(data.companies[0].id);
          }
        })
        .catch(console.error);
    }
  }, [session]);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return alert("Компания не найдена!");
    
    setIsAdding(true);
    try {
      let imageUrl = null;
      if (productImage) {
        const formData = new FormData();
        formData.append("file", productImage);
        
        const uploadRes = await apiFetch("upload", {
          method: "POST",
          body: formData
        });
        
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.url;
        } else {
          alert("Ошибка загрузки фото");
          setIsAdding(false);
          return;
        }
      }

      const res = await apiFetch("products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: productName,
          description: productDesc,
          price: Number(productPrice),
          imageUrl,
          companyId
        })
      });
      
      if (res.ok) {
        alert("Успешно добавлено!");
        setProductName("");
        setProductDesc("");
        setProductPrice("");
        setProductImage(null);
      } else {
        alert("Ошибка добавления");
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка сети");
    } finally {
      setIsAdding(false);
    }
  };

  const stats = [
    { label: "Просмотры профиля", value: "2,451", change: "+12.5%", isPositive: true, icon: Eye, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Новые клиенты", value: "84", change: "+5.2%", isPositive: true, icon: Users, color: "text-green-500", bg: "bg-green-50" },
    { label: "Заказы/Записи", value: "32", change: "-2.1%", isPositive: false, icon: ShoppingBag, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Доход (оценка)", value: "450K ₸", change: "+18.4%", isPositive: true, icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-6">
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {stat.isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Add Product Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
           <div className="flex items-center justify-between mb-6">
             <h3 className="font-bold text-lg">Добавить новый товар/услугу</h3>
           </div>
           
           <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Фотография товара</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setProductImage(e.target.files ? e.target.files[0] : null)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Название товара/услуги</label>
                <input 
                  type="text" 
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Например: Капучино"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition outline-none"
                />
              </div>
              
              <div>
               <label className="block text-sm font-bold text-slate-700 mb-1">Описание (кратко)</label>
               <textarea 
                 value={productDesc}
                 onChange={(e) => setProductDesc(e.target.value)}
                 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                 placeholder="Описание товара или услуги..."
                 rows={3}
               />
             </div>
             
             <div>
               <label className="block text-sm font-bold text-slate-700 mb-1">Цена (₸)</label>
               <input 
                 type="number" 
                 value={productPrice}
                 onChange={(e) => setProductPrice(e.target.value)}
                 required
                 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                 placeholder="5000"
               />
             </div>
             
             <button 
               type="submit" 
               disabled={isAdding || !companyId}
               className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold rounded-xl flex justify-center items-center gap-2 transition"
             >
               <PlusCircle size={20} />
               {isAdding ? "Добавление..." : "Сохранить"}
             </button>
             {!companyId && session && (
               <p className="text-xs text-amber-500 text-center mt-2">Привязанная компания не найдена в базе данных</p>
             )}
           </form>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-1">
          {/* Recent Orders List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-lg mb-6">Последние заявки</h3>
            <div className="space-y-4">
               {[1,2,3,4].map((item) => (
                 <div key={item} className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">A</div>
                   <div className="flex-1 overflow-hidden">
                     <p className="text-sm font-bold truncate">Алихан Т.</p>
                     <p className="text-xs text-slate-500 truncate">Бронь столика на 19:00</p>
                   </div>
                   <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded-md">Ожидает</span>
                 </div>
               ))}
            </div>
            <button className="w-full mt-6 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold text-sm rounded-xl transition-colors">
              Все заявки
            </button>
          </div>

          {/* Ad Order Banner */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <TrendingUp size={24} className="text-white" />
            </div>
            <h3 className="font-black text-xl mb-2">Увеличьте продажи!</h3>
            <p className="text-white/80 text-sm mb-6">Разместите свой баннер на главной странице CityHub и привлеките тысячи клиентов.</p>
            <button className="w-full py-3 bg-white text-indigo-600 font-black rounded-xl hover:shadow-xl hover:scale-105 active:scale-95 transition-all">
              Заказать рекламу
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
