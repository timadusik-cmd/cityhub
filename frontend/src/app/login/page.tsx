"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Lock, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      email,
      redirect: false,
    });

    if (res?.ok) {
      if (email === "business@cityhub.kz") {
        router.push("/business");
      } else if (email === "admin@cityhub.kz") {
        router.push("/admin");
      } else {
        router.push("/profile");
      }
    } else {
      alert("Неверный email. Используйте admin@cityhub.kz, business@cityhub.kz или user@cityhub.kz");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link href="/" className="absolute -top-12 left-0 flex items-center text-slate-500 hover:text-slate-900 transition font-medium">
           <ChevronLeft size={20} /> На главную
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
           <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto shadow-lg flex items-center justify-center text-white mb-4">
              <Lock size={32} />
           </div>
           <h2 className="text-center text-3xl font-black tracking-tight text-slate-900">
             Вход в CityHub
           </h2>
           <p className="mt-2 text-center text-sm text-slate-500 font-medium">
             Единый аккаунт для всех сервисов города
           </p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-premium rounded-3xl sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700">
                Email адрес
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full pl-10 px-3 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm font-medium transition"
                  placeholder="Введите email (business@cityhub.kz)"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98]"
              >
                Войти в аккаунт <ArrowRight size={18} className="ml-2" />
              </button>
            </div>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm font-medium">
              <span className="px-3 bg-white text-slate-500">
                Или войдите через
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3">
             <button onClick={() => signIn("google")} className="w-full bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition shadow-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
             </button>
             <button onClick={() => signIn("apple")} className="w-full bg-slate-900 border border-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition shadow-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.365 14.368c-.021-2.58 2.106-3.834 2.203-3.896-1.196-1.758-3.056-1.996-3.72-2.034-1.584-.16-3.09.938-3.895.938-.806 0-2.046-.897-3.355-.87-1.705.023-3.27 1-4.148 2.535-1.782 3.106-.456 7.712 1.282 10.23.854 1.233 1.866 2.617 3.18 2.563 1.264-.055 1.748-.823 3.28-.823 1.531 0 1.964.823 3.28.823 1.341 0 2.222-1.252 3.07-2.483.985-1.442 1.393-2.84 1.41-2.912-.03-.013-2.735-1.05-2.756-4.08M14.643 6.442c.698-.846 1.168-2.023 1.04-3.197-1.018.04-2.234.678-2.95 1.536-.57.674-1.135 1.876-.988 3.023 1.136.088 2.197-.512 2.898-1.362"/>
                </svg>
                Apple
             </button>
             <button className="w-full bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition shadow-sm">
                Войти по номеру телефона
             </button>
          </div>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm font-medium">
              <span className="px-3 bg-white text-slate-500">
                Тестовые аккаунты (MVP)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-2 mt-6">
             <button onClick={() => setEmail("business@cityhub.kz")} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 rounded-xl font-bold text-xs hover:bg-slate-100 transition">Бизнес</button>
             <button onClick={() => setEmail("user@cityhub.kz")} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 rounded-xl font-bold text-xs hover:bg-slate-100 transition">Клиент</button>
             <button onClick={() => setEmail("admin@cityhub.kz")} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 rounded-xl font-bold text-xs hover:bg-slate-100 transition text-red-500">Админ</button>
          </div>
        </div>
      </motion.div>
      
      {/* Background blobs for premium feel */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </div>
  );
}
