import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronLeft, HelpCircle, Phone, Globe, MessageSquare, BookOpen, Send, Mail } from 'lucide-react';

const Support = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      <button 
        onClick={() => navigate('/home')}
        className="group flex items-center text-gray-500 hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm w-fit font-bold"
      >
        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        กลับไปยังหน้าหลัก
      </button>

      {/* Premium Header Container */}
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-10 md:p-16 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10 text-center text-shadow-sm">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        <ShieldCheck className="absolute top-4 left-10 w-64 h-64 text-white/5 transform -rotate-12 pointer-events-none hidden md:block" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl mb-8 transform hover:scale-105 transition-transform cursor-pointer">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight drop-shadow-md">
            ศูนย์ช่วยเหลือและการสนับสนุน
          </h1>
          
          <p className="text-blue-100/90 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            สัมผัสประสบการณ์ใช้งานที่ราบรื่น หากคุณพบปัญหา ทีมงานของเราพร้อมให้ความช่วยเหลืออย่างรวดเร็ว
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Action Block */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] p-10 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-blue-100/50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm border border-blue-100">
              <MessageSquare className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none">ติดต่อฝ่ายสนับสนุนทางเทคนิค</h2>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2 block">Technical Support Request</span>
            </div>
          </div>
          
          <p className="text-gray-500 font-medium leading-relaxed mb-10 text-lg">
            หากท่านพบปัญหาในการใช้งานระบบ (บั๊ก/ข้อผิดพลาด), ปัญหาเกี่ยวกับการเข้าสู่ระบบ, 
            หรือมีข้อเสนอแนะในการพัฒนา ท่านสามารถส่งเรื่องให้ทีมผู้รักษาระบบ (IT Support) ได้ทันที
          </p>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">หัวข้อปัญหา</label>
                 <select className="w-full bg-gray-50 border border-gray-200 text-gray-700 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block p-4 font-bold outline-none transition-all hover:border-gray-300">
                   <option>ปัญหาการเข้าสู่ระบบ</option>
                   <option>ระบบไม่อัพเดทข้อมูล</option>
                   <option>พบข้อผิดพลาดขณะอัปโหลดไฟล์</option>
                   <option>ข้อเสนอแนะอื่นๆ</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">ความเร่งด่วน</label>
                 <select className="w-full bg-gray-50 border border-gray-200 text-gray-700 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block p-4 font-bold outline-none transition-all hover:border-gray-300">
                   <option>ปกติ (ภายใน 24 ชม.)</option>
                   <option>ด่วน (ภายใน 4 ชม.)</option>
                   <option>ด่วนมาก (ระบบล่มเข้าไม่ได้)</option>
                 </select>
               </div>
            </div>
            
            <div className="space-y-2">
               <label className="text-xs font-black uppercase tracking-widest text-gray-500 ml-1">รายละเอียด</label>
               <textarea 
                  rows="4" 
                  className="w-full bg-gray-50 border border-gray-200 text-gray-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block p-4 font-medium outline-none transition-all hover:border-gray-300 resize-none"
                  placeholder="อธิบายอาการที่คุณพบโดยละเอียด เพื่อการแก้ไขที่รวดเร็ว..."
               ></textarea>
            </div>
            
            <button type="button" className="w-full bg-gray-900 text-white px-8 py-4 rounded-xl font-black text-lg flex items-center justify-center space-x-3 shadow-lg shadow-gray-200 hover:shadow-xl hover:bg-black hover:-translate-y-1 transition-all duration-300">
               <Send className="w-5 h-5" />
               <span>ส่งเรื่องแจ้งปัญหา</span>
            </button>
          </form>
        </div>

        {/* Info Block */}
        <div className="bg-gray-900 rounded-[2.5rem] border border-gray-800 shadow-2xl p-10 text-white relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div>
            <div className="w-14 h-14 bg-white/10 text-white rounded-2xl flex items-center justify-center shadow-inner border border-white/20 mb-8 backdrop-blur-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            
            <h2 className="text-3xl font-black tracking-tight leading-none mb-10">ช่องทางติดต่ออื่นๆ</h2>

            <div className="space-y-8">
              <div className="flex items-start space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-300 mb-1">สายด่วนให้คำปรึกษา</p>
                  <p className="font-black text-xl tracking-tight">+66 2-123-4567</p>
                  <p className="text-xs text-gray-400 font-medium mt-1">เวลาทำการ: 08:30 - 17:30 น.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2.5 rounded-xl shadow-lg shadow-emerald-500/30">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300 mb-1">อีเมลฝ่ายบุคลากร</p>
                  <p className="font-bold text-gray-200">hr@evaluation-sys.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-purple-300 mb-1">แหล่งข้อมูล (FAQ)</p>
                  <p className="font-bold text-gray-200 group-hover:text-white transition-colors">อ่านคำถามที่พบบ่อย</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Support;
