import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Swal from 'sweetalert2';
import { 
  ChevronLeft, 
  User, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Save,
  Award,
  BarChart,
  Users,
  Check,
  XSquare,
  Search,
  Activity
} from 'lucide-react';

const Scoring = () => {
  const { id: evaluationId } = useParams();
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [scores, setScores] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAssignments();
  }, [evaluationId]);

  const fetchAssignments = async () => {
    try {
      const res = await api.get(`/evaluator/evaluations/${evaluationId}`);
      setAssignments(res.data);
      if (res.data.length > 0) {
        handleSelectAssignment(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    const initialScores = {};
    if (assignment.results) {
      assignment.results.forEach(r => {
        initialScores[r.indicatorId] = r.score;
      });
    }
    setScores(initialScores);
  };

  const handleScoreChange = (indicatorId, score) => {
    setScores(prev => {
      const newScores = { ...prev };
      if (score === '' || score === null || prev[indicatorId] === score) {
        // Toggle off if clicking the same value (for pass/fail) or selecting empty
        delete newScores[indicatorId];
      } else {
        newScores[indicatorId] = parseInt(score);
      }
      return newScores;
    });
  };

  const handleSubmit = async () => {
    if (!selectedAssignment) return;
    setSaving(true);
    try {
      const originalScores = {};
      if (selectedAssignment.results) {
        selectedAssignment.results.forEach(r => {
          originalScores[r.indicatorId] = r.score;
        });
      }

      const promises = [];

      // Check for scores to submit/update
      Object.entries(scores).forEach(([indicatorId, score]) => {
         promises.push(
           api.post(`/evaluator/assignments/${selectedAssignment.id}/score`, {
              indicatorId: parseInt(indicatorId),
              score: parseInt(score)
           })
         );
      });

      // Check for scores to delete (existed originally but now removed)
      Object.keys(originalScores).forEach(indicatorId => {
        if (scores[indicatorId] === undefined) {
           promises.push(
             api.delete(`/evaluator/assignments/${selectedAssignment.id}/score/${indicatorId}`)
           );
        }
      });

      await Promise.all(promises);
      
      Swal.fire({
        icon: 'success',
        title: 'บันทึกสำเร็จ',
        text: 'บันทึกผลการให้คะแนนเรียบร้อยแล้ว',
        confirmButtonColor: '#3b82f6',
        timer: 1500,
        showConfirmButton: false,
        background: '#0f172a',
        color: '#fff',
        customClass: { popup: 'rounded-3xl border border-blue-500/20' }
      });
      
      // Re-fetch to update progress and UI
      await fetchAssignments();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: err.response?.data?.message || 'ไม่สามารถบันทึกผลการให้คะแนนได้ อาจจะยังไม่ได้แนบหลักฐานสำหรับตัวชี้วัดที่ต้องการ',
        confirmButtonColor: '#ef4444',
        background: '#0f172a',
        color: '#fff',
        customClass: { popup: 'rounded-3xl border border-red-500/20' }
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm max-w-7xl mx-auto my-8">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="mt-4 font-bold text-gray-400 animate-pulse">กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  const evaluationInfo = assignments[0]?.evaluation;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      <button 
        onClick={() => navigate('/evaluator/evaluations')} 
        className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm w-fit"
      >
        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> 
        กลับไปยังหน้ารายการ
      </button>

      {/* Premium Header */}
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-10 md:p-14 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        <Award className="hidden lg:block absolute -right-10 -bottom-10 w-64 h-64 text-white/5 pointer-events-none transform -rotate-12" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 font-bold text-xs uppercase tracking-widest shadow-sm mb-3 backdrop-blur-md">
            ระบบให้คะแนนและตรวจสอบ (Scoring System)
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {evaluationInfo?.name || 'รอบการประเมิน'}
          </h1>
          <p className="text-blue-200 font-medium text-lg flex items-center max-w-xl">
            <Activity className="w-5 h-5 mr-2 opacity-70" />
            โปรดเลือกรายการผู้รับการประเมิน ตรวจสอบหลักฐาน และให้คะแนนตามตัวชี้วัดที่กำหนด
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar: Evaluatee List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] sticky top-[80px]">
            <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-3">
               <div className="p-2 bg-blue-100/50 text-blue-600 rounded-xl">
                 <Users className="w-5 h-5" />
               </div>
               ผู้รับการประเมิน
               <span className="ml-auto bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs">{assignments.length}</span>
            </h3>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {assignments.map(assign => {
                const isSelected = selectedAssignment?.id === assign.id;
                // Calculate total indicators for this assignment
                const totalIndicators = assign.evaluation.topics.reduce((acc, topic) => acc + topic.indicators.length, 0);
                const scoredCount = assign.results ? assign.results.length : 0;
                const isComplete = totalIndicators > 0 && scoredCount === totalIndicators;

                return (
                  <div 
                    key={assign.id}
                    onClick={() => handleSelectAssignment(assign)}
                    className={`p-4 rounded-2xl cursor-pointer border-2 transition-all duration-300 relative overflow-hidden ${
                      isSelected 
                        ? 'bg-blue-50/50 border-blue-500 shadow-[0_10px_20px_-10px_rgba(59,130,246,0.3)]' 
                        : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black shadow-sm ${
                        isSelected ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {assign.evaluatee.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-bold truncate ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                          {assign.evaluatee.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded-md border ${
                            isComplete 
                              ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                              : 'bg-orange-50 text-orange-600 border-orange-200'
                          }`}>
                            {isComplete ? 'ครบถ้วน' : 'รอดำเนินการ'}
                          </span>
                          <span className="text-xs font-bold text-gray-400">
                            {scoredCount}/{totalIndicators}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main Content: Scoring Form */}
        <div className="lg:col-span-8">
          {selectedAssignment ? (
            <div className="space-y-6">
              
              {/* Profile Card */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] p-6 md:p-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 flex items-center justify-center shadow-inner border border-white">
                    <User className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{selectedAssignment.evaluatee.name}</h2>
                    <p className="text-gray-500 font-medium mt-1">{selectedAssignment.evaluatee.email}</p>
                  </div>
                </div>
              </div>

              {/* Topics & Indicators */}
              {selectedAssignment.evaluation.topics.map((topic, index) => {
                const totalIndicators = topic.indicators.length;
                if (totalIndicators === 0) return null;

                return (
                  <div key={topic.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                         <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                            <BarChart className="w-6 h-6" />
                         </div>
                         <div>
                            <h2 className="text-2xl font-black text-gray-800 tracking-tight">{topic.name}</h2>
                            <p className="text-sm font-medium text-gray-400 mt-1 uppercase tracking-widest">{totalIndicators} ตัวชี้วัด</p>
                         </div>
                      </div>
                    </div>
                    
                    <div className="p-0 overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead className="bg-white border-b border-gray-100">
                          <tr>
                            <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">ตัวชี้วัด</th>
                            <th className="px-6 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center w-32">หลักฐาน</th>
                            <th className="px-6 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center w-28">น้ำหนัก(%)</th>
                            <th className="px-8 py-5 text-[11px] font-black text-blue-500 uppercase tracking-widest bg-blue-50/30 w-72 rounded-tl-3xl">การให้คะแนน</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {topic.indicators.map(indicator => {
                            const val = scores[indicator.id] ?? '';
                            
                            return (
                              <tr key={indicator.id} className="group hover:bg-gray-50/50 transition-colors">
                                <td className="px-8 py-6">
                                   <span className="font-bold text-gray-800 text-sm leading-snug block">{indicator.name}</span>
                                </td>
                                <td className="px-6 py-6 text-center">
                                  {indicator.requireEvidence ? (
                                     (() => {
                                        const evidence = selectedAssignment.evidences?.find(ev => ev.indicatorId === indicator.id);
                                        if (evidence) {
                                          const baseUrl = api.defaults.baseURL.replace('/api', '');
                                          const fileUrl = `${baseUrl}/${evidence.filePath.replace(/\\/g, '/')}`;
                                          return (
                                            <a 
                                              href={fileUrl} 
                                              target="_blank" 
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center justify-center p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-500 hover:text-white hover:shadow-lg transition-all"
                                              title="คลิกเพื่อดู/ดาวน์โหลดหลักฐาน"
                                            >
                                              <Download className="w-4 h-4 mr-1.5" />
                                              <span className="text-[11px] font-black uppercase tracking-wider">ดูหลักฐาน</span>
                                            </a>
                                          );
                                        }
                                        return (
                                          <div className="flex flex-col items-center group/tooltip relative">
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-50 text-orange-500 border border-orange-200 shadow-sm cursor-help">
                                              <AlertTriangle className="w-4 h-4" />
                                            </span>
                                            <span className="text-[10px] text-orange-600 font-bold uppercase tracking-widest mt-1.5 bg-orange-100/50 px-2 py-0.5 rounded-md">รอหลักฐาน</span>
                                          </div>
                                        );
                                     })()
                                  ) : (
                                    <span className="inline-block px-3 py-1.5 bg-gray-50 rounded-lg text-gray-400 font-bold text-[10px] uppercase tracking-widest border border-gray-100">
                                      -
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-6 text-center">
                                   <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 text-gray-600 font-black text-base border border-gray-100 shadow-inner">
                                     {indicator.weight}
                                   </div>
                                </td>
                                <td className="px-8 py-6 bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors border-l border-blue-50/50">
                                  {indicator.type === 'SCALE_1_4' ? (
                                    <div className="relative flex items-center gap-2">
                                      <div className="relative flex-1">
                                        <select 
                                          value={val}
                                          onChange={(e) => handleScoreChange(indicator.id, e.target.value)}
                                          className="w-full bg-white border border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block p-3.5 font-bold shadow-sm outline-none appearance-none transition-all hover:border-gray-300 cursor-pointer"
                                        >
                                          <option value="" disabled>-- ประเมินคะแนน --</option>
                                          <option value="4">4 - ดีเยี่ยม (Excellent)</option>
                                          <option value="3">3 - ดี (Good)</option>
                                          <option value="2">2 - พอใช้ (Fair)</option>
                                          <option value="1">1 - ปรับปรุง (Poor)</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                                           <ChevronLeft className="w-4 h-4 transform -rotate-90" />
                                        </div>
                                      </div>
                                      {val !== '' && (
                                        <button 
                                          title="ยกเลิกการให้คะแนน"
                                          onClick={() => handleScoreChange(indicator.id, '')} 
                                          className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                        >
                                          <XSquare className="w-5 h-5" />
                                        </button>
                                      )}
                                    </div>
                                  ) : (
                                    <div className="flex bg-gray-100/50 p-1.5 rounded-2xl border border-gray-200/50 relative">
                                      <button 
                                        onClick={() => handleScoreChange(indicator.id, 1)}
                                        className={`flex-1 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all z-10 ${val === 1 ? 'text-white bg-emerald-500 shadow-md' : 'text-gray-400 hover:text-emerald-500'}`}
                                      >
                                        Pass
                                      </button>
                                      <button 
                                        onClick={() => handleScoreChange(indicator.id, 0)}
                                        className={`flex-1 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all z-10 ${val === 0 ? 'text-white bg-red-500 shadow-md' : 'text-gray-400 hover:text-red-500'}`}
                                      >
                                        Fail
                                      </button>
                                    </div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {/* Action Footer */}
              <div className="sticky bottom-6 z-40 mt-8 bg-gray-900/95 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6 transform transition-all hover:-translate-y-1">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 text-blue-400">
                    <Save className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-lg">ตรวจสอบและบันทึกคะแนน</h4>
                    <p className="text-gray-400 text-sm font-medium">คะแนนที่ระบุจะถูกบันทึกเข้าระบบทันทีและสามารถกลับมาแก้ไขได้</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleSubmit}
                  disabled={saving}
                  className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-10 py-4 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 shadow-[0_10px_20px_-10px_rgba(59,130,246,0.5)] hover:shadow-[0_15px_30px_-5px_rgba(79,70,229,0.5)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>ยืนยันข้อมูล</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-[3rem] h-[600px] flex flex-col items-center justify-center text-center shadow-sm">
               <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
                 <User className="w-16 h-16 text-gray-300" />
               </div>
               <h3 className="text-2xl font-black text-gray-800 mb-2">โปรดเลือกผู้รับการประเมิน</h3>
               <p className="text-gray-500 font-medium text-lg">คลิกที่รายชื่อด้านซ้ายเพื่อเริ่มต้นให้คะแนน</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Scoring;
