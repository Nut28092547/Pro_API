import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
  Users, 
  ClipboardCheck, 
  FileText, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Mail,
  Activity,
  Sparkles
} from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    evaluations: 0,
    evaluators: 0,
    evaluatees: 0,
    assigned: 0,
    myEvaluations: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user.role === 'ADMIN') {
          const res = await api.get('/admin/stats');
          setStats({
            evaluations: res.data.evaluations,
            evaluators: res.data.evaluators,
            evaluatees: res.data.evaluatees
          });
        } else if (user.role === 'EVALUATOR') {
          const res = await api.get('/evaluator/stats');
          setStats({ assigned: res.data.assigned });
        } else {
          const res = await api.get('/me/stats');
          setStats({ myEvaluations: res.data.myEvaluations });
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
  }, [user]);

  const renderAdminDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 w-full">
      <StatCard 
        icon={<Activity className="w-8 h-8 text-blue-500" />}
        label="รอบการประเมิน"
        value={stats.evaluations}
        gradient="from-blue-500/10 to-indigo-500/10"
        border="border-blue-500/20"
        textColor="text-blue-600"
        onClick={() => navigate('/admin/evaluations')}
      />
      <StatCard 
        icon={<UserCheck className="w-8 h-8 text-emerald-500" />}
        label="ผู้ประเมิน"
        value={stats.evaluators}
        gradient="from-emerald-500/10 to-teal-500/10"
        border="border-emerald-500/20"
        textColor="text-emerald-600"
        onClick={() => navigate('/admin/users')}
      />
      <StatCard 
        icon={<Users className="w-8 h-8 text-orange-500" />}
        label="ผู้รับการประเมิน"
        value={stats.evaluatees}
        gradient="from-orange-500/10 to-red-500/10"
        border="border-orange-500/20"
        textColor="text-orange-600"
        onClick={() => navigate('/admin/users')}
      />
    </div>
  );

  const renderEvaluatorDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 w-full">
      <StatCard 
        icon={<ClipboardCheck className="w-8 h-8 text-blue-500" />}
        label="งานประเมินที่ได้รับมอบหมาย"
        value={stats.assigned}
        gradient="from-blue-500/10 to-indigo-500/10"
        border="border-blue-500/20"
        textColor="text-blue-600"
        onClick={() => navigate('/evaluator/evaluations')}
      />
      <div className="group relative bg-gradient-to-br from-eval-red-500/10 to-orange-500/10 border border-eval-red-500/30 rounded-[2rem] p-8 flex flex-col justify-center overflow-hidden transition-all duration-300 hover:shadow-[0_15px_30px_-10px_rgba(239,68,68,0.3)] hover:-translate-y-2">
        <div className="absolute top-0 right-0 w-32 h-32 bg-eval-red-500/10 rounded-full blur-2xl group-hover:bg-eval-red-500/20 transition-all duration-500"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-3 h-3 rounded-full bg-eval-red-500 animate-pulse"></div>
            <h3 className="font-black text-2xl text-eval-red-600 tracking-tight">งานค้าง!</h3>
          </div>
          <p className="text-eval-red-700/80 font-medium text-lg mb-6 leading-relaxed">คุณมีรายการประเมินที่ต้องดำเนินการให้คะแนน</p>
          <button 
            onClick={() => navigate('/evaluator/evaluations')}
            className="inline-flex items-center space-x-2 bg-eval-red-600 hover:bg-eval-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-[0_5px_15px_rgba(239,68,68,0.4)] hover:shadow-[0_8px_20px_rgba(239,68,68,0.6)]"
          >
            <span>ดำเนินการทันที</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderEvaluateeDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 w-full">
      <StatCard 
        icon={<Sparkles className="w-8 h-8 text-amber-500" />}
        label="ผลการประเมินของฉัน"
        value={stats.myEvaluations}
        gradient="from-amber-500/10 to-yellow-500/10"
        border="border-amber-500/20"
        textColor="text-amber-600"
        onClick={() => navigate('/me/evaluations')}
      />
      <div className="group relative border border-white/10 rounded-[2rem] p-8 flex flex-col overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(30,58,138,0.5)] bg-premium-gradient text-white hover:-translate-y-2">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700 pointer-events-none"></div>
         <div className="relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20">
                <ShieldCheck className="w-8 h-8 text-blue-300" />
              </div>
            </div>
            <h3 className="font-black text-2xl tracking-tight mb-2">ข้อมูลเพิ่มเติม</h3>
            <p className="text-blue-100/80 font-medium leading-relaxed mb-8 flex-1">มีรอบการประเมินที่กำลังใช้งาน โปรดอัปโหลดหลักฐานประกอบการให้ครบถ้วน</p>
            <button 
              onClick={() => navigate('/me/evaluations')}
              className="inline-flex items-center justify-center space-x-2 bg-white text-eval-blue-900 font-bold px-6 py-4 rounded-xl transition-all hover:bg-blue-50 w-full shadow-[0_5px_15px_rgba(255,255,255,0.2)]"
            >
              <span>ตรวจสอบและอัปโหลด</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
         </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12 w-full max-w-7xl mx-auto">
      
      {/* Premium Hero Intro */}
      <div className="relative rounded-[3rem] bg-white p-10 md:p-14 border border-gray-100/50 shadow-[0_2px_40px_rgba(0,0,0,0.03)] overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-eval-blue-100/50 to-indigo-100/50 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-blue-50/50 to-cyan-100/50 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-black text-xs uppercase tracking-widest mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse mr-2"></span>
              ระบบประเมินผลบุคลากร
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
              สวัสดีคุณ, <span className="text-transparent bg-clip-text bg-gradient-to-r from-eval-blue-600 to-indigo-600">{user.name}</span>
            </h1>
            <p className="text-gray-500 mt-4 font-medium text-lg leading-relaxed max-w-2xl">
              ยินดีต้อนรับสู่แดชบอร์ดจัดการภาพรวมระบบประเมินผล ตรวจสอบสถานะและดำเนินการต่างๆ อย่างรวดเร็วผ่านจุดเดียว
            </p>
          </div>
          
          <div className="flex-shrink-0 bg-white/80 backdrop-blur-md p-2 rounded-3xl shadow-sm border border-gray-100">
             <div className="bg-gradient-to-br from-gray-50 to-gray-100 px-6 py-4 rounded-2xl border border-gray-200/50 flex flex-col items-center">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">สิทธิ์การใช้งาน</span>
               <span className="font-black text-xl text-gray-800 tracking-tight">{user.role}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Main Stats Area */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
           <div className="flex items-center space-x-4">
             <div className="p-3 bg-gradient-to-br from-eval-blue-500 to-indigo-600 rounded-2xl text-white shadow-lg shadow-blue-500/20 transform -rotate-6">
               <TrendingUp className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-black text-gray-800 tracking-tight">System Overview</h2>
           </div>
        </div>

        {user.role === 'ADMIN' && renderAdminDashboard()}
        {user.role === 'EVALUATOR' && renderEvaluatorDashboard()}
        {user.role === 'EVALUATEE' && renderEvaluateeDashboard()}
      </div>
      
      {/* Quick Links Section */}
      <div className="pt-8">
        <h3 className="text-xl font-black text-gray-800 mb-6 px-2 tracking-tight">Quick Shortcuts</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <QuickLink icon={<Mail className="w-7 h-7" />} label="ข้อความแจ้งเตือน" color="text-blue-500" bgColor="bg-blue-50" onClick={() => navigate('/messages')} />
          <QuickLink icon={<FileText className="w-7 h-7" />} label="แนวทางปฏิบัติ" color="text-emerald-500" bgColor="bg-emerald-50" onClick={() => navigate('/guidelines')} />
          <QuickLink icon={<Users className="w-7 h-7" />} label="ทำเนียบบุคลากร" color="text-orange-500" bgColor="bg-orange-50" onClick={() => navigate('/directory')} />
          <QuickLink icon={<ShieldCheck className="w-7 h-7" />} label="ความช่วยเหลือ" color="text-indigo-500" bgColor="bg-indigo-50" onClick={() => navigate('/support')} />
        </div>
      </div>
      
    </div>
  );
};

const StatCard = ({ icon, label, value, gradient, border, textColor, onClick }) => (
  <div 
    onClick={onClick}
    className={`group relative bg-white border border-gray-100/80 rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-2`}
  >
    <div className={`absolute -right-8 -top-8 w-40 h-40 rounded-full bg-gradient-to-br ${gradient} blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none`}></div>
    
    <div className="relative z-10">
      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${gradient} border ${border} mb-6 transform group-hover:-rotate-6 transition-transform duration-300`}>
        {icon}
      </div>
      <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{label}</p>
      <div className="flex items-baseline space-x-2">
        <p className={`text-6xl font-black tracking-tighter ${textColor}`}>{value}</p>
        <span className="text-sm font-bold text-gray-400">รายการ</span>
      </div>
    </div>
    
    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gray-100">
       <div className={`h-full bg-gradient-to-r ${gradient} w-0 group-hover:w-full transition-all duration-700`}></div>
    </div>
  </div>
);

const QuickLink = ({ icon, label, color, bgColor, onClick }) => (
  <div 
    onClick={onClick}
    className="group relative bg-white border border-gray-100/80 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:shadow-lg transition-all duration-500 hover:-translate-y-1 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className={`relative z-10 w-16 h-16 rounded-2xl ${bgColor} ${color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}>
      {icon}
    </div>
    <span className="relative z-10 text-sm font-black text-gray-700 tracking-tight group-hover:text-eval-blue-600 transition-colors">{label}</span>
  </div>
);

export default Home;
