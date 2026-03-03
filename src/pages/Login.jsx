import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { LogIn, ShieldCheck, UserCircle, Briefcase, Zap, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      Swal.fire({
        icon: 'success',
        title: 'เข้าสู่ระบบสำเร็จ',
        text: 'ยินดีต้อนรับเข้าอย่างเป็นทางการ',
        showConfirmButton: false,
        timer: 2000,
        background: '#0f172a',
        color: '#fff',
        iconColor: '#3b82f6',
        customClass: {
          popup: 'rounded-3xl border border-blue-500/20 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]'
        }
      });
      navigate('/home');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'เข้าสู่ระบบล้มเหลว',
        text: error.response?.data?.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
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

  const handleQuickLogin = (role) => {
    const creds = {
      ADMIN: 'admin123@gmail.com',
      EVALUATOR: 'evaluator@example.com',
      EVALUATEE: 'evaluatee@example.com'
    };
    setEmail(creds[role]);
    setPassword('1234');
  };

  const getRoleCardStyle = (role, targetEmail) => {
    const isActive = email === targetEmail;
    if (role === 'ADMIN') {
       return isActive 
         ? 'bg-gradient-to-br from-rose-500 to-red-600 border-red-400 shadow-[0_0_20px_rgba(225,29,72,0.4)] text-white scale-105 z-10' 
         : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-red-500/50 text-gray-400 hover:text-red-400';
    }
    if (role === 'EVALUATOR') {
       return isActive 
         ? 'bg-gradient-to-br from-blue-500 to-indigo-600 border-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white scale-105 z-10' 
         : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-indigo-400';
    }
    if (role === 'EVALUATEE') {
       return isActive 
         ? 'bg-gradient-to-br from-emerald-500 to-teal-600 border-teal-400 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white scale-105 z-10' 
         : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-teal-500/50 text-gray-400 hover:text-teal-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-4 selection:bg-blue-500/30 overflow-hidden relative font-sans">
      
      {/* Dynamic Vibrant Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-blue-600/20 blur-[140px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 blur-[130px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-emerald-500/15 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="w-full max-w-lg z-10 relative">
        <div className="bg-[#0A1122]/80 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_-15px_rgba(59,130,246,0.25)] relative">
          
          {/* Inner Glow Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

          {/* Header Section */}
          <div className="relative px-8 pt-14 pb-8 text-center">
            <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 shadow-[0_0_30px_rgba(79,70,229,0.5)] mb-8 transform hover:scale-105 hover:-rotate-3 transition-all duration-300">
              <div className="absolute inset-0 bg-white/20 rounded-[2rem] blur-sm mix-blend-overlay"></div>
              <Sparkles className="w-12 h-12 text-white drop-shadow-md relative z-10" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200 tracking-tight mb-3 drop-shadow-sm">
              เข้าสู่ระบบ
            </h1>
            <p className="text-blue-200/80 font-medium text-lg">
              Performance Evaluation System
            </p>
          </div>

          <div className="px-8 mb-6">
            <div className="flex items-center justify-center mb-4">
              <Zap className="w-4 h-4 text-amber-400 mr-2" />
              <span className="text-xs font-black uppercase tracking-[0.15em] text-amber-400 flex-1">Quick Access</span>
              <div className="h-px bg-gradient-to-l from-white/10 to-amber-500/50 w-2/3"></div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[
                { role: 'ADMIN', email: 'admin123@gmail.com', label: 'ผู้ดูแลระบบ', icon: ShieldCheck },
                { role: 'EVALUATOR', email: 'evaluator@example.com', label: 'ผู้ประเมิน', icon: Briefcase },
                { role: 'EVALUATEE', email: 'evaluatee@example.com', label: 'ผู้รับประเมิน', icon: UserCircle }
              ].map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleQuickLogin(item.role)}
                  className={`group relative flex flex-col items-center p-4 rounded-2xl transition-all duration-300 border backdrop-blur-md ${getRoleCardStyle(item.role, item.email)}`}
                >
                  <item.icon className="w-6 h-6 mb-2" />
                  <span className="text-[10px] md:text-xs font-black tracking-widest uppercase">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center px-10 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/10"></div>
            <span className="px-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">ข้อมูลเข้าสู่ระบบ</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/10"></div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-12 space-y-6">
            <div className="space-y-3">
              <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em] ml-2">ที่อยู่อีเมล</label>
              <div className="relative group">
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 placeholder:text-gray-600 shadow-inner"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center ml-2 mr-2">
                <label className="text-[11px] font-black text-blue-200/70 uppercase tracking-[0.15em]">รหัสผ่าน</label>
                <Link to="/forgot-password" size="sm" className="text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-widest">
                  ลืมรหัสผ่าน?
                </Link>
              </div>
              <div className="relative group">
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-[#03060D]/50 border border-white/10 text-white rounded-2xl p-4 font-bold outline-none transition-all focus:bg-[#0A1122] focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 placeholder:text-gray-600 shadow-inner tracking-widest"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-2">
               <button
                 type="submit"
                 disabled={isLoading}
                 className="relative w-full py-4.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed group"
               >
                 <div className="relative z-10 flex items-center justify-center space-x-3">
                   {isLoading ? (
                     <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   ) : (
                     <>
                       <span>เข้าสู่ระบบ</span>
                       <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                     </>
                   )}
                 </div>
                 {/* Shine Effect */}
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
               </button>
            </div>

            <div className="pt-4 text-center">
              <p className="text-sm text-gray-400 font-medium">
                ยังไม่มีบัญชีผู้ใช้งานใช่ไหม?{' '}
                <Link to="/register" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-black hover:from-blue-300 hover:to-indigo-300 transition-all uppercase tracking-wide ml-1">
                  ติดต่อฝ่ายบุคคล
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
};

export default Login;
