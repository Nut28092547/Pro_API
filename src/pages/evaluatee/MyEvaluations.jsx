import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { FileText, User, ChevronRight, ChevronLeft, ShieldCheck, Flag, BarChart, Calendar } from 'lucide-react';

const MyEvaluations = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyEvaluations = async () => {
      try {
        const res = await api.get('/me/evaluations');
        setEvaluations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyEvaluations();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      
      {/* Premium Header Container */}
      <div className="relative rounded-[3rem] bg-premium-gradient p-10 md:p-14 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <button 
              onClick={() => navigate('/home')}
              className="group flex items-center text-blue-200 hover:text-white transition-all text-sm font-bold mb-6 bg-white/5 hover:bg-white/15 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm w-fit shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              กลับไปยังหน้าหลัก
            </button>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-inner">
                <FileText className="w-8 h-8 text-blue-200" />
              </div>
              My Performance Reviews
            </h1>
            <p className="text-blue-100/90 mt-4 text-lg font-medium max-w-2xl leading-relaxed">
              ติดตามความก้าวหน้าทางวิชาชีพของคุณ อัปโหลดหลักฐานประกอบการประเมิน 
              และตรวจสอบผลการให้คะแนนจากคณะกรรมการ
            </p>
          </div>
          
          <div className="flex-shrink-0 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-lg text-center min-w-[180px]">
            <span className="block text-[11px] font-black uppercase tracking-widest text-blue-200 mb-2">จำนวนรอบทั้งหมด</span>
            <div className="text-5xl font-black text-white">{evaluations.length}</div>
            <span className="text-sm font-bold text-blue-300 mt-1 block">รอบการประเมิน</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div>
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center">
            รายการประเมินของคุณ
          </h2>
          <div className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm border border-blue-100">
             รอบปัจจุบัน
          </div>
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm">
             <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
             <p className="mt-4 font-bold text-gray-400 animate-pulse">กำลังโหลดข้อมูลการประเมิน...</p>
          </div>
        ) : evaluations.length === 0 ? (
          <div className="bg-white w-full border border-gray-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-sm">
             <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
               <ShieldCheck className="w-10 h-10 text-gray-300" />
             </div>
             <h3 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">ไม่พบการประเมินที่เกี่ยวข้อง</h3>
             <p className="text-gray-500 font-medium text-lg">คุณยังไม่มีรายชื่อในการประเมินรอบใดๆ ในขณะนี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {evaluations.map((item, index) => (
              <div 
                key={item.id} 
                className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Card Header (Gradient) */}
                <div className="h-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-full relative overflow-hidden">
                   <div className="absolute inset-0 bg-white/20 w-1/2 group-hover:translate-x-[200%] skew-x-12 transition-transform duration-700 ease-in-out"></div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-100 text-gray-500 text-xs font-black uppercase tracking-widest shadow-inner border border-gray-150">
                      ID-{100 + index}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm border border-blue-100/50 transform group-hover:rotate-6 transition-transform">
                      <BarChart className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight mb-2 group-hover:text-eval-blue-600 transition-colors">
                    {item.name}
                  </h3>
                  
                  <div className="flex items-center text-gray-500 text-sm font-medium mt-1 mb-6">
                    <Calendar className="w-4 h-4 mr-1.5 text-gray-400" />
                    สิ้นสุด {new Date(item.endAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </div>
                  
                  <div className="mt-auto">
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
                       <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">ประเมินโดย</span>
                       <div className="flex items-center space-x-3">
                         <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 font-black border border-gray-200">
                           {item.primaryEvaluator ? item.primaryEvaluator.charAt(0) : <User className="w-4 h-4" />}
                         </div>
                         <span className="text-sm font-bold text-gray-800 truncate">{item.primaryEvaluator || 'คณะกรรมการประเมิน'}</span>
                       </div>
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/me/evaluations/${item.id}`)}
                      className="w-full bg-gray-900 text-white px-6 py-4 rounded-xl font-black flex items-center justify-center shadow-lg shadow-gray-200 hover:shadow-xl hover:bg-black transition-all group-hover:shadow-[0_10px_20px_-10px_rgba(30,58,138,0.4)] group-hover:bg-eval-blue-700"
                    >
                      <span className="mr-2">ดูรายละเอียดและแนบหลักฐาน</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyEvaluations;
