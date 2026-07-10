"use client";

import React, { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";
import { io, Socket } from "socket.io-client";
import { motion } from "framer-motion";
import { Send, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BusinessChatsPage() {
  const { data: session } = useSession();
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [chats, setChats] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  // Load chats
  useEffect(() => {
    if (companyId) {
      apiFetch(`chats/company/${companyId}`)
        .then(res => res.json())
        .then(data => setChats(data))
        .catch(console.error);
    }
  }, [companyId]);

  // Connect to websocket
  useEffect(() => {
    const newSocket = io("http://localhost:3001");
    setSocket(newSocket);

    newSocket.on("newMessage", (msg: any) => {
      setMessages((prev) => [...prev, msg]);
      
      // Update last message in chats list
      setChats(prevChats => prevChats.map(c => {
        if (c.id === msg.chatId) {
          return { ...c, messages: [msg], updatedAt: msg.createdAt };
        }
        return c;
      }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
    });

    return () => {
      newSocket.close();
    };
  }, []);

  // Join active chat room
  useEffect(() => {
    if (socket && activeChat) {
      socket.emit("joinChat", { chatId: activeChat.id });
      // Fetch history
      apiFetch(`chats/${activeChat.id}/messages`)
        .then(res => res.json())
        .then(data => setMessages(data))
        .catch(console.error);
    }
  }, [socket, activeChat]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat || !socket || !session?.user?.id) return;

    socket.emit("sendMessage", {
      chatId: activeChat.id,
      senderId: session.user.id,
      text: newMessage
    });

    setNewMessage("");
  };

  if (!companyId) {
    return <div className="p-8 text-center text-slate-500">Загрузка или нет привязанной компании...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-slate-900">Диалоги с клиентами</h1>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex h-[600px] overflow-hidden">
        {/* Sidebar */}
        <div className={`w-full md:w-1/3 border-r border-slate-200 flex flex-col ${activeChat ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h2 className="font-bold text-lg">Все чаты</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-sm">
                Пока нет сообщений от клиентов.
              </div>
            ) : (
              chats.map((chat) => (
                <div 
                  key={chat.id} 
                  onClick={() => setActiveChat(chat)}
                  className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition ${activeChat?.id === chat.id ? 'bg-blue-50/50' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold shrink-0">
                      {(chat.user?.name || "K").charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h4 className="font-bold text-slate-900 truncate">{chat.user?.name || "Клиент"}</h4>
                      <p className="text-sm text-slate-500 truncate">
                        {chat.messages?.[0]?.text || "Нет сообщений"}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`w-full md:w-2/3 flex flex-col ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
                <button 
                  className="md:hidden p-2 bg-slate-200 rounded-full mr-2"
                  onClick={() => setActiveChat(null)}
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-700 font-bold">
                  {(activeChat.user?.name || "K").charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{activeChat.user?.name || "Клиент"}</h3>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-slate-50/50 space-y-4">
                {messages.map((msg, i) => {
                  const isMe = msg.senderId === session?.user?.id;
                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={msg.id || i} 
                      className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-900 rounded-bl-none shadow-sm'}`}>
                        <p className="text-sm">{msg.text}</p>
                        <span className={`text-[10px] mt-1 block ${isMe ? 'text-blue-200' : 'text-slate-400'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-slate-200 bg-white">
                <form onSubmit={sendMessage} className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Введите ответ клиенту..."
                    className="flex-1 bg-slate-100 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 transition"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-full flex items-center justify-center transition shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <Send size={18} className="ml-1" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Send size={32} className="text-slate-300" />
              </div>
              <p className="font-medium text-lg text-slate-500">Выберите диалог, чтобы ответить клиенту</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
