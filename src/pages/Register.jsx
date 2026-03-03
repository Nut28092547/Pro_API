import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import Swal from 'sweetalert2';
import { UserPlus, ChevronDown, Sparkles } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'EVALUATEE',
    departmentId: 1 // Default to IT Department from seed
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/auth/register', formData);
      Swal.fire({
        icon: 'success',
        title: 'ลงทะเบียนสำเร็จ',
        text: 'คุณสามารถเข้าสู่ระบบได้แล้ว',
        showConfirmButton: true,
        background: '#0f172a',
        color: '#fff',
        confirmButtonColor: '#3b82f6',
        customClass: {
          popup: 'rounded-3xl border border-blue-500/20 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]'
        }
      });
      navigate('/login');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'ลงทะเบียนล้มเหลว',
        text: error.response?.data?.message || 'เกิดข้อผิดพลาดบางอย่าง',
        background: '#0f172a',
        color: '#fff',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'rounded-3xl border border-red-500/20 shadow-[0_0_40px_-10px_rgba(239,68,68,0.5)]'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-4 selection:bg-blue-500/30 overflow-hidden relative font-sans">
      
      {/* Dynamic Vibrant Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 blur-[140px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-purple-600/20 blur-[130px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="w-full max-w-2xl z-10 relative my-8">
        <div className="bg-[#0A1122]/80 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_-15px_rgba(59,130,246,0.25)] relative">
          
          {/* Inner Glow Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

          {/* Header Section */}
          <div className="relative px-8 pt-14 pb-6 text-center">
            <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 shadow-[0_0_30px_rgba(79,70,229,0.5)] mb-6 transform hover:scale-105 transition-all duration-300">
              <div className="absolute inset-0 bg-white/20 rounded-[2rem] blur-sm mix-blend-overlay"></div>
              <Sparkles className="w-10 h-10 text-white drop-shadow-md relative z-10" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200 tracking-tight mb-2 drop-shadow-sm">
              สร้างบัญชีผู้ใช้งาน
            </h1>
            <p className="text-blue-200/80 font-medium text-base">
              เริ่มต้นใช้งานระบบประเมินผลบุคลากร
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              
              <div className="space-y-3 md:col-span-2">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2 block">ชื่อ-นามสกุล</label>
                <div className="relative group">
                  <input
                    type="text"
                    required
                    className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 placeholder:text-gray-600 shadow-inner"
                    placeholder="ระบุชื่อ และนามสกุล"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2 block">ที่อยู่อีเมล</label>
                <div className="relative group">
                  <input
                    type="email"
                    required
                    className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 placeholder:text-gray-600 shadow-inner"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2 block">รหัสผ่าน</label>
                <div className="relative group">
                  <input
                    type="password"
                    required
                    className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 placeholder:text-gray-600 shadow-inner tracking-widest"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2 block">แผนก / ฝ่าย</label>
                <div className="relative group">
                  <select
                    className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 appearance-none shadow-inner cursor-pointer"
                    value={formData.departmentId}
                    onChange={(e) => setFormData({...formData, departmentId: parseInt(e.target.value)})}
                  >
                    <option value={1} className="bg-[#0f172a]">แผนกไอที (IT)</option>
                    <option value={2} className="bg-[#0f172a]">ฝ่ายทรัพยากรบุคคล (HR)</option>
                    <option value={3} className="bg-[#0f172a]">แผนกบัญชี (Accounting)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2 block">ประเภทผู้ใช้งาน</label>
                <div className="relative group">
                  <select
                    className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 appearance-none shadow-inner cursor-pointer"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="EVALUATEE" className="bg-[#0f172a]">ผู้รับการประเมิน (Evaluatee)</option>
                    <option value="EVALUATOR" className="bg-[#0f172a]">ผู้ประเมิน (Evaluator)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="pt-2 md:col-span-2">
               <button
                 type="submit"
                 disabled={isLoading}
                 className="relative w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed group"
               >
                 <div className="relative z-10 flex items-center justify-center space-x-3">
                   {isLoading ? (
                     <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   ) : (
                     <>
                       <span>ลงทะเบียนผู้ใช้งาน</span>
                       <UserPlus className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                     </>
                   )}
                 </div>
                 {/* Shine Effect */}
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
               </button>
            </div>

            <div className="pt-6 text-center">
              <p className="text-sm text-gray-400 font-medium">
                มีบัญชีพร้อมใช้งานอยู่แล้ว?{' '}
                <Link to="/login" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-black hover:from-blue-300 hover:to-indigo-300 transition-all uppercase tracking-wide ml-1">
                  เข้าสู่ระบบ
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
