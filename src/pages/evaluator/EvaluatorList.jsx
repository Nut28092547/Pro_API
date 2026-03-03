import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { ClipboardList, Users, ArrowRight, ChevronLeft, Calendar, FileCheck, Search, Activity } from 'lucide-react';

const EvaluatorList = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        const res = await api.get('/evaluator/evaluations');
        setEvaluations(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvaluations();
  }, []);

  const filteredEvaluations = evaluations.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      
      {/* Premium Header */}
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
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight flex items-center gap-4 text-shadow-sm">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-inner">
                <FileCheck className="w-8 h-8 text-blue-200" />
              </div>
              My Assignments
            </h1>
            <p className="text-blue-100/90 mt-4 text-lg font-medium max-w-2xl leading-relaxed">
              จัดการรายชื่อผู้รับการประเมิน ตรวจสอบหลักฐาน และให้คะแนนตามตัวชี้วัดในแต่ละรอบการประเมิน
            </p>
          </div>

          <div className="flex-shrink-0 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-lg text-center min-w-[180px]">
             <span className="block text-[11px] font-black uppercase tracking-widest text-blue-200 mb-2">รอบประเมินทั้งหมด</span>
             <div className="text-5xl font-black text-white">{evaluations.length}</div>
             <span className="text-sm font-bold text-blue-300 mt-1 block">รายการ</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-2">
         <div className="relative w-full md:w-[400px]">
            <input 
              type="text" 
              placeholder="ค้นหารอบการประเมิน..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200/80 rounded-2xl py-3.5 pl-12 pr-4 text-sm font-bold shadow-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:font-medium placeholder:text-gray-400"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
         </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
           <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
           <p className="mt-4 font-bold text-gray-400 animate-pulse">กำลังโหลดข้อมูลรอบการประเมิน...</p>
        </div>
      ) : filteredEvaluations.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-sm">
           <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
             <ClipboardList className="w-10 h-10 text-gray-300" />
           </div>
           <h3 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">ไม่พบรอบการประเมิน</h3>
           <p className="text-gray-500 font-medium text-lg">คุณยังไม่มีภารกิจการประเมินที่ได้รับมอบหมายในขณะนี้</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvaluations.map((item, index) => (
            <div 
              key={item.id} 
              className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col relative"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="h-2 w-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500"></div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm border border-blue-100/50 transform group-hover:rotate-6 group-hover:scale-110 transition-all">
                     <ClipboardList className="w-6 h-6" />
                   </div>
                   <span className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-100 text-gray-500 text-[10px] font-black uppercase tracking-widest shadow-inner border border-gray-150">
                     ID: EVL-{item.id}
                   </span>
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight mb-4 group-hover:text-eval-blue-600 transition-colors line-clamp-2">
                  {item.name}
                </h3>
                
                <div className="mt-auto space-y-4 mb-8">
                   <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="bg-white p-2 rounded-lg shadow-sm mr-3">
                         <Users className="w-4 h-4 text-emerald-500" />
                      </div>
                      <div>
                         <span className="block text-[10px] uppercase font-black tracking-widest text-gray-400">ผู้รับการประเมิน</span>
                         <span className="text-sm font-bold text-gray-700">{item.assignedCount} รายการ</span>
                      </div>
                   </div>
                </div>
                
                <button 
                  onClick={() => navigate(`/evaluator/evaluations/${item.id}`)}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-900 text-white py-4 rounded-xl font-black shadow-lg shadow-gray-200 hover:shadow-xl hover:bg-black group-hover:shadow-[0_10px_20px_-10px_rgba(30,58,138,0.4)] group-hover:bg-eval-blue-700 transition-all relative overflow-hidden"
                >
                  <span className="relative z-10 mr-2">จัดการรายชื่อผู้รับการประเมิน</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default EvaluatorList;
