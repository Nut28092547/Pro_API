import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ChevronLeft, Inbox, Send, Bell } from 'lucide-react';

const Messages = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      <button 
        onClick={() => navigate('/home')}
        className="group flex items-center text-gray-500 hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm w-fit font-bold"
      >
        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        กลับไปยังแดชบอร์ด
      </button>
      
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-12 md:p-20 text-center text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10 group">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none transition-transform duration-1000 group-hover:scale-110"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-white/20 rounded-full blur-xl animate-pulse"></div>
            <div className="w-28 h-28 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl relative z-10 transform transition-transform group-hover:scale-105 group-hover:rotate-3 duration-500">
              <Mail className="w-12 h-12 text-white" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full border-2 border-blue-900 flex items-center justify-center shadow-lg">
                 <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                 <span className="absolute w-1.5 h-1.5 bg-white rounded-full"></span>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4 drop-shadow-md">
            ระบบข้อความใหม่
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 mt-2 text-3xl md:text-5xl">กำลังพัฒนา</span>
          </h1>
          
          <p className="text-blue-100/90 max-w-xl mx-auto mt-4 text-lg font-medium leading-relaxed mb-12">
            เรากำลังสร้างช่องทางการสื่อสารที่รวดเร็วและปลอดภัยยิ่งขึ้น 
            เตรียมพบกับกล่องข้อความอัจฉริยะที่ให้คุณติดต่อกับผู้ประเมินได้โดยตรง เร็วๆ นี้!
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center justify-center space-x-3 border border-white/10 shadow-lg text-white/50 cursor-not-allowed">
              <Inbox className="w-5 h-5" />
              <span className="font-bold tracking-widest text-sm uppercase">กล่องจดหมาย (0)</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center justify-center space-x-3 border border-white/10 shadow-lg text-white/50 cursor-not-allowed">
              <Send className="w-5 h-5" />
              <span className="font-bold tracking-widest text-sm uppercase">ส่งแล้ว</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center justify-center space-x-3 border border-white/10 shadow-lg text-white/50 cursor-not-allowed sm:col-span-2 md:col-span-1">
              <Bell className="w-5 h-5" />
              <span className="font-bold tracking-widest text-sm uppercase">การแจ้งเตือน</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
