"use client";

import React, { useEffect, useState } from "react";
import { Users, Building2, CreditCard, Activity, ArrowUpRight } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    companies: 0,
    revenue: "1 250 000 ₸",
    activeSessions: 12
  });

  useEffect(() => {
    // We will create this endpoint in NestJS soon
    apiFetch("admin/stats")
      .then(res => res.json())
      .then(data => {
        if (data) {
          setStats(prev => ({
            ...prev,
            users: data.users || prev.users,
            companies: data.companies || prev.companies,
          }));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-black mb-8 text-slate-900">Обзор системы</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Users size={24} />
            </div>
            <span className="flex items-center text-emerald-500 text-sm font-bold bg-emerald-50 px-2 py-1 rounded-lg">
              +12% <ArrowUpRight size={16} />
            </span>
          </div>
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Пользователи</h3>
            <p className="text-4xl font-black text-slate-900">{stats.users}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
              <Building2 size={24} />
            </div>
            <span className="flex items-center text-emerald-500 text-sm font-bold bg-emerald-50 px-2 py-1 rounded-lg">
              +5% <ArrowUpRight size={16} />
            </span>
          </div>
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Компании</h3>
            <p className="text-4xl font-black text-slate-900">{stats.companies}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <CreditCard size={24} />
            </div>
          </div>
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Доход (MVP заглушка)</h3>
            <p className="text-4xl font-black text-slate-900">{stats.revenue}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
              <Activity size={24} />
            </div>
          </div>
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Активные сессии</h3>
            <p className="text-4xl font-black text-slate-900">{stats.activeSessions}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center text-slate-500">
        <h3 className="font-bold text-lg text-slate-900 mb-2">Добро пожаловать в Админ-панель</h3>
        <p>Для управления данными перейдите в соответствующие разделы в боковом меню.</p>
      </div>
    </div>
  );
}
