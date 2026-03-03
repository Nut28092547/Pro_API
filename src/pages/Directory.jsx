import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Users, Briefcase, ChevronLeft, Search, UserCircle, Building2, MapPin, Mail, Phone } from 'lucide-react';

const Directory = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDirectory = async () => {
      try {
        const res = await api.get('/auth/directory');
        setUsers(res.data);
      } catch (error) {
        console.error('Failed to fetch directory:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDirectory();
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.department?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-10 md:p-14 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        <Users className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 pointer-events-none transform -rotate-12 hidden lg:block" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl mb-6 transform -rotate-3">
              <Building2 className="w-10 h-10 text-blue-200" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3 leading-tight drop-shadow-md">
              ทำเนียบบุคลากร
            </h1>
            <p className="text-blue-100/90 max-w-xl text-lg font-medium leading-relaxed">
              ค้นหาและเชื่อมต่อกับเพื่อนร่วมงานของคุณ ครอบคลุมทุกแผนกในองค์กร
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full md:w-96 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative">
               <input 
                 type="text"
                 placeholder="ค้นหารายชื่อ, แผนก, หรือตำแหน่ง..."
                 className="w-full bg-white/10 backdrop-blur-xl border border-white/30 text-white placeholder:text-blue-200/70 rounded-2xl py-4 pl-14 pr-6 font-medium outline-none transition-all focus:bg-white/20 focus:border-white/50 shadow-inner"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats/Filter Bar */}
      <div className="flex items-center justify-between px-2">
         <span className="text-sm font-bold text-gray-500 bg-gray-100 px-4 py-2 rounded-xl shadow-inner border border-gray-200">
            พบข้อมูลทั้งหมด <strong className="text-blue-600 text-base">{filteredUsers.length}</strong> รายการ
         </span>
         
         {/* Could add filters here in the future */}
         <div className="flex gap-2 hidden md:flex">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
         </div>
      </div>

      {/* Grid Content */}
      {loading ? (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center space-y-4 animate-pulse h-64">
               <div className="w-20 h-20 rounded-full bg-gray-200/70"></div>
               <div className="h-4 bg-gray-200 rounded w-3/4"></div>
               <div className="h-3 bg-gray-200 rounded w-1/2"></div>
               <div className="w-full mt-4 h-8 bg-gray-100 rounded-xl"></div>
            </div>
          ))}
         </div>
      ) : filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredUsers.map((u, index) => (
            <div 
              key={u.id} 
              className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(30,58,138,0.15)] hover:-translate-y-2 transition-all duration-300 flex flex-col relative text-center items-center p-8"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Decorative top border */}
              <div className={`absolute top-0 left-0 w-full h-1.5 transition-all duration-300 ${
                  u.role === 'ADMIN' ? 'bg-gradient-to-r from-red-400 to-rose-500 group-hover:h-2' :
                  u.role === 'EVALUATOR' ? 'bg-gradient-to-r from-blue-400 to-indigo-500 group-hover:h-2' :
                  'bg-gradient-to-r from-emerald-400 to-teal-500 group-hover:h-2'
               }`}></div>
              
              {/* Profile Image/Avatar */}
              <div className="relative mb-6">
                 <div className={`absolute inset-0 rounded-full blur-md opacity-40 group-hover:opacity-100 transition-opacity duration-500 ${
                     u.role === 'ADMIN' ? 'bg-red-500' :
                     u.role === 'EVALUATOR' ? 'bg-blue-500' :
                     'bg-emerald-500'
                 }`}></div>
                 <div className="relative w-24 h-24 rounded-full bg-white flex items-center justify-center border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                   {u.profileImage ? (
                      <img src={u.profileImage} alt={u.name} className="w-full h-full object-cover" />
                   ) : (
                      <div className={`w-full h-full flex items-center justify-center ${
                           u.role === 'ADMIN' ? 'bg-red-50 text-red-600' :
                           u.role === 'EVALUATOR' ? 'bg-blue-50 text-blue-600' :
                           'bg-emerald-50 text-emerald-600'
                      }`}>
                         <UserCircle className="w-14 h-14" />
                      </div>
                   )}
                 </div>
                 
                 {/* Role Badge */}
                 <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 border-white shadow-md z-10 ${
                     u.role === 'ADMIN' ? 'bg-red-500 text-white' :
                     u.role === 'EVALUATOR' ? 'bg-blue-500 text-white' :
                     'bg-emerald-500 text-white'
                 }`}>
                    {u.role}
                 </div>
              </div>

              {/* Info */}
              <h3 className="font-black text-xl text-gray-800 leading-tight mb-2 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                {u.name}
              </h3>
              
              <div className="flex items-center justify-center text-sm text-gray-500 font-bold mb-6 bg-gray-50/50 w-full py-2 rounded-xl border border-gray-100">
                <Briefcase className="w-4 h-4 mr-2 text-gray-400" />
                <span className="truncate max-w-[180px]">{u.department?.name || 'General Department'}</span>
              </div>
              
              {/* Mock Contact Info - can be removed or wired to real data */}
              <div className="w-full flex justify-between items-center mt-auto border-t border-gray-50 pt-6">
                 <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors tooltip relative group/btn">
                    <Mail className="w-4 h-4" />
                 </button>
                 <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                    <Phone className="w-4 h-4" />
                 </button>
                 <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 text-gray-400 hover:bg-purple-50 hover:text-purple-600 transition-colors">
                    <MapPin className="w-4 h-4" />
                 </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-sm w-full">
           <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
             <Search className="w-10 h-10 text-gray-300" />
           </div>
           <h3 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">ไม่พบรายชื่อบุคลากร</h3>
           <p className="text-gray-500 font-medium text-lg">ลองค้นหาด้วยคำอื่น เช่น เปลี่ยนชื่อหรือชื่อแผนก</p>
        </div>
      )}
    </div>
  );
};

export default Directory;
