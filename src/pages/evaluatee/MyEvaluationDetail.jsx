import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Swal from 'sweetalert2';
import { 
  FileUp, 
  BarChart3, 
  ChevronLeft, 
  Layout, 
  CheckCircle,
  FileText,
  Clock,
  ExternalLink,
  User,
  ShieldCheck,
  Check,
  Upload,
  Trash2
} from 'lucide-react';

const MyEvaluationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upload');
  const [evaluation, setEvaluation] = useState(null);
  
  const [results, setResults] = useState(null);
  const [resultsLoading, setResultsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/me/evaluations/${id}`);
        setEvaluation(res.data);
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'ข้อผิดพลาด',
          text: 'ไม่สามารถโหลดรายละเอียดการประเมินได้',
          confirmButtonColor: '#ef4444'
        });
        navigate('/me/evaluations');
      }
    };
    fetchDetail();
  }, [id, navigate]);

  useEffect(() => {
    if (activeTab === 'results') {
      const fetchResults = async () => {
        setResultsLoading(true);
        setErrorMsg('');
        try {
          const res = await api.get(`/reports/evaluation/${id}/result`);
          if (res.data && res.data.length > 0) {
            setResults(res.data[0]); // evaluatee only gets their own
          }
        } catch (err) {
          console.error(err);
          setErrorMsg(err.response?.data?.message || 'กระบวนการให้คะแนนยังไม่เสร็จสมบูรณ์');
          setResults(null);
        } finally {
          setResultsLoading(false);
        }
      };
      fetchResults();
    }
  }, [activeTab, id]);

  if (!evaluation) return (
    <div className="flex flex-col items-center justify-center p-24 space-y-4">
      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="font-bold text-gray-500 animate-pulse">กำลังโหลดการประเมินของคุณ...</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      
      {/* Header Area */}
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-10 md:p-14 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        <Layout className="hidden lg:block absolute -right-10 -bottom-10 w-64 h-64 text-white/5 pointer-events-none transform -rotate-12" />
        
        <div className="relative z-10">
          <button 
            onClick={() => navigate('/me/evaluations')}
            className="group flex items-center text-blue-200 hover:text-white transition-all text-sm font-bold mb-8 bg-white/5 hover:bg-white/15 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm w-fit"
          >
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            กลับไปยังรายการประเมิน
          </button>
          
          <div className="flex flex-col md:flex-row justify-between items-start lg:items-end gap-6">
            <div className="max-w-3xl">
               <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 font-bold text-xs uppercase tracking-widest shadow-sm mb-4 backdrop-blur-md">
                 รอบการประเมิน #{evaluation.id}
               </div>
               <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
                 {evaluation.name}
               </h1>
               
               <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  <div className="flex items-center px-4 py-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
                    <Clock className="w-4 h-4 mr-2 text-blue-300" />
                    <span>จะสิ้นสุดในอีก 12 วัน</span>
                  </div>
                  <div className="flex items-center px-4 py-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
                    <User className="w-4 h-4 mr-2 text-blue-300" />
                    <span>ผู้ประเมิน: <strong className="text-white ml-1">{evaluation.primaryEvaluator}</strong></span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex flex-wrap p-2 bg-white rounded-3xl shadow-sm border border-gray-100 gap-2 sticky top-[80px] z-30">
        <TabButton 
          active={activeTab === 'upload'} 
          onClick={() => setActiveTab('upload')}
          icon={<FileUp className="w-5 h-5" />}
          label="ส่งงานและแนบหลักฐาน"
          color="blue"
        />
        <TabButton 
          active={activeTab === 'results'} 
          onClick={() => setActiveTab('results')}
          icon={<BarChart3 className="w-5 h-5" />}
          label="ผลการประเมินของฉัน"
          color="emerald"
        />
      </div>

      <div className="mt-8 animate-in slide-in-from-bottom-8 duration-700">
        {activeTab === 'upload' ? (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm gap-4">
              <div className="flex items-center space-x-4">
                 <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                    <FileUp className="w-6 h-6" />
                 </div>
                 <div>
                   <h3 className="text-xl font-black text-gray-800 tracking-tight">หัวข้อที่ต้องแนบหลักฐานประกอบ</h3>
                   <p className="text-sm font-medium text-gray-500 mt-1">อัปโหลดไฟล์เอกสาร (PDF) หรือรูปภาพที่แสดงถึงผลการปฏิบัติงานของคุณ</p>
                 </div>
              </div>
            </div>

            {evaluation.topics?.map((topic, index) => {
              const indicatorsWithEvidence = topic.indicators?.filter(i => i.requireEvidence) || [];
              if (indicatorsWithEvidence.length === 0) return null;
              
              return (
                <div 
                  key={topic.id} 
                  className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-[0_2px_15px_rgba(0,0,0,0.02)]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-2 h-8 bg-gradient-to-b from-blue-400 to-indigo-600 rounded-full"></div>
                    <h3 className="text-xl font-black text-gray-800 tracking-tight">{topic.name}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {indicatorsWithEvidence.map(indicator => (
                      <IndicatorCard 
                        key={indicator.id} 
                        indicator={indicator} 
                        evaluationId={id} 
                        hasEvidence={evaluation.evidences?.some(e => e.indicatorId === indicator.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
            
            {evaluation.topics?.every(t => !t.indicators?.some(i => i.requireEvidence)) && (
               <div className="bg-white border border-gray-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
                   <CheckCircle className="w-10 h-10 text-emerald-400" />
                 </div>
                 <h3 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">ไม่พบหัวข้อที่ต้องการหลักฐานเพิ่มเติม</h3>
                 <p className="text-gray-500 font-medium text-lg">การพิจารณาให้คะแนนในรอบนี้ จะขึ้นอยู่กับดุลพินิจของผู้ประเมินโดยตรง</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {resultsLoading ? (
               <div className="flex flex-col items-center justify-center p-24 space-y-4 bg-white border border-gray-100 rounded-[3rem] shadow-sm">
                 <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                 <p className="font-bold text-gray-500 animate-pulse">กำลังโหลดผลคะแนน...</p>
               </div>
            ) : results ? (
               <div className="space-y-6">
                 {/* Total Score Card */}
                 <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[3rem] p-10 md:p-14 text-white shadow-[0_20px_50px_-12px_rgba(16,185,129,0.5)] relative overflow-hidden flex flex-col items-center text-center border border-white/10">
                   <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
                   <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none"></div>
                   
                   <div className="relative z-10">
                     <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-emerald-50 font-bold text-xs uppercase tracking-widest shadow-sm mb-6 backdrop-blur-md">
                       สรุปผลคะแนนรวม
                     </div>
                     <div className="text-8xl font-black tracking-tighter mb-2 drop-shadow-lg text-white font-mono">
                       {results.totalScore?.toFixed(1) || '0.0'}
                     </div>
                     <p className="text-emerald-100 text-xl font-medium tracking-wide">คะแนนที่ได้รับจาก <strong className="text-white">100.0</strong></p>
                   </div>
                 </div>

                 {/* Detailed Results */}
                 <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] overflow-hidden">
                    <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                         <div className="p-3 bg-emerald-100/50 text-emerald-600 rounded-2xl">
                            <BarChart3 className="w-6 h-6" />
                         </div>
                         <div>
                            <h2 className="text-2xl font-black text-gray-800 tracking-tight">รายละเอียดคะแนนรายตัวชี้วัด</h2>
                            <p className="text-sm font-medium text-gray-400 mt-1 uppercase tracking-widest">Score Breakdown</p>
                         </div>
                      </div>
                    </div>
                    
                    <div className="p-0 overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead className="bg-white border-b border-gray-100">
                          <tr>
                            <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">ตัวชี้วัด</th>
                            <th className="px-6 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center w-32">คะแนนดิบ</th>
                            <th className="px-8 py-5 text-[11px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50/30 w-48 rounded-tl-3xl text-right">คะแนนสุทธิ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {results.details?.map(detail => (
                            <tr key={detail.indicatorId} className="group hover:bg-gray-50/50 transition-colors">
                              <td className="px-8 py-6">
                                 <span className="font-bold text-gray-800 text-sm leading-snug block">{detail.name}</span>
                              </td>
                              <td className="px-6 py-6 text-center">
                                 <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 text-gray-600 font-black text-base border border-gray-100 shadow-inner">
                                   {detail.rawScore}
                                 </div>
                              </td>
                              <td className="px-8 py-6 bg-emerald-50/20 group-hover:bg-emerald-50/40 transition-colors border-l border-emerald-50/50 text-right">
                                 <span className="font-black text-xl text-emerald-600 block">{detail.adjustedScore?.toFixed(1) || '0.0'}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                 </div>
               </div>
            ) : (
               <div className="relative bg-white border border-gray-100 rounded-[3rem] p-16 text-center shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50/50 rounded-bl-full pointer-events-none"></div>
                 
                 <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
                   <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-lg relative">
                     <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-xl pointer-events-none"></div>
                     <BarChart3 className="w-12 h-12 text-gray-300 relative z-10" />
                   </div>
                   
                   <h3 className="text-3xl font-black text-gray-800 tracking-tight mb-4">ผลการประเมินยังไม่พร้อมแสดง</h3>
                   <p className="text-gray-500 font-medium leading-relaxed text-lg mb-8">
                     {errorMsg || 'ผลการประเมินยังถูกล็อคอยู่ในขณะนี้ คุณจะสามารถดูผลคะแนนแบบเต็มได้หลังจากที่ผู้ประเมินได้ให้คะแนนตัวชี้วัดครบถ้วนและยืนยันการประเมินแล้ว'}
                   </p>
                   
                   <div className="inline-flex items-center px-6 py-3 rounded-2xl bg-gray-100 text-gray-500 font-bold border border-gray-200">
                     <ShieldCheck className="w-5 h-5 mr-2" />
                     ระบบจะอัปเดตข้อมูลเมื่อผลประเมินถูกเผยแพร่
                   </div>
                 </div>
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label, color }) => {
  const colorClasses = {
    blue: active ? 'bg-blue-500 text-white shadow-[0_10px_20px_-10px_rgba(59,130,246,0.6)]' : 'text-gray-500 hover:bg-blue-50 hover:text-blue-600',
    emerald: active ? 'bg-emerald-500 text-white shadow-[0_10px_20px_-10px_rgba(16,185,129,0.6)]' : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-600',
  };

  return (
    <button 
      onClick={onClick}
      className={`flex flex-1 items-center justify-center space-x-3 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${colorClasses[color]}`}
    >
      {icon}
      <span>{label}</span>
      {active && <div className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-white/30 pointer-events-none"></div>}
    </button>
  );
};

const IndicatorCard = ({ indicator, evaluationId, hasEvidence }) => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [uploaded, setUploaded] = useState(hasEvidence || false);

  const handleDeleteEvidence = async () => {
    const result = await Swal.fire({
      title: 'ต้องการลบหลักฐาน?',
      text: 'หลักฐานเก่าของคุณจะถูกลบออกจากระบบและไม่สามารถกู้คืนได้',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ลบข้อมูล',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444'
    });

    if (result.isConfirmed) {
      setIsDeleting(true);
      try {
        await api.delete(`/me/evidence/${indicator.id}`);
        setUploaded(false);
        setFile(null);
        Swal.fire({ icon: 'success', title: 'ลบสำเร็จ', showConfirmButton: false, timer: 1500 });
      } catch (err) {
        Swal.fire({ icon: 'error', title: 'ผิดพลาด', text: 'ไม่สามารถลบหลักฐานได้' });
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('indicatorId', indicator.id);
    
    try {
      await api.post(`/me/evaluations/${evaluationId}/evidence`, formData);
      Swal.fire({
        icon: 'success',
        title: 'อัปโหลดสำเร็จ',
        text: 'ประวัติหลักฐานของคุณถูกบันทึกเรียบร้อยแล้ว',
        confirmButtonColor: '#3b82f6',
        timer: 2000,
        showConfirmButton: false
      });
      setFile(null);
      setUploaded(true);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: err.response?.data?.message || 'ไม่สามารถอัปโหลดไฟล์ได้ โปรดลองอีกครั้ง',
        confirmButtonColor: '#ef4444'
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={`relative bg-gray-50/50 border-[1.5px] rounded-[1.5rem] p-6 transition-all duration-300 ${uploaded ? 'border-emerald-200 bg-emerald-50/30' : 'border-gray-200/60 hover:border-blue-300 hover:shadow-md hover:bg-white'}`}>
      
      {uploaded && (
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-md">
          <Check className="w-5 h-5" />
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <h4 className="font-bold text-gray-800 leading-snug flex-1 pr-4">
          {indicator.name}
          <span className="block text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">({indicator.weight}% ของคะแนน)</span>
        </h4>
        {uploaded && (
          <button 
            onClick={handleDeleteEvidence} 
            disabled={isDeleting}
            className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all"
            title="ลบหลักฐานที่เคยแนบไว้"
          >
             <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        <div className={`relative h-28 rounded-xl border-2 border-dashed flex flex-col items-center justify-center text-center p-4 transition-all ${
          file ? 'bg-blue-50 border-blue-200' : 
          uploaded ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-blue-300'
        }`}>
          <input 
            type="file" 
            id={`file-${indicator.id}`} 
            className="hidden" 
            onChange={(e) => {
              setFile(e.target.files[0]);
              setUploaded(false);
            }}
          />
          <label htmlFor={`file-${indicator.id}`} className="cursor-pointer absolute inset-0 flex flex-col items-center justify-center w-full h-full">
            {file ? (
              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                <FileText className="w-6 h-6 text-blue-500 mb-2" />
                <span className="text-sm font-black text-blue-700 truncate max-w-[200px] px-2">{file.name}</span>
                <span className="text-xs text-blue-400 font-bold mt-1">คลิกเพื่อเปลี่ยนไฟล์</span>
              </div>
            ) : uploaded ? (
              <div className="flex flex-col items-center">
                <ShieldCheck className="w-6 h-6 text-emerald-500 mb-2" />
                <span className="text-sm font-bold text-emerald-700">มีเอกสารแนบแล้ว</span>
                <span className="text-xs text-emerald-500 mt-1">คลิกเพื่ออัปโหลดใหม่</span>
              </div>
            ) : (
              <div className="flex flex-col items-center group/upload">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-2 group-hover/upload:bg-blue-100 group-hover/upload:text-blue-600 transition-colors text-gray-400">
                  <Upload className="w-5 h-5" />
                </div>
                <span className="text-xs font-black text-gray-600">เลือกไฟล์เอกสารที่เกี่ยวข้อง</span>
                <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">PDF, JPG, PNG (Max 10MB)</span>
              </div>
            )}
          </label>
        </div>
        
        {file && (
          <button 
            disabled={isUploading}
            onClick={handleUpload}
            className={`w-full py-3.5 rounded-xl font-black text-sm transition-all flex items-center justify-center space-x-2 ${
              isUploading ? 'bg-blue-400 text-white cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-black shadow-lg shadow-gray-200 hover:shadow-xl hover:-translate-y-0.5'
            }`}
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>กำลังอัปโหลดไฟล์...</span>
              </>
            ) : (
              <>
                <FileUp className="w-4 h-4" />
                <span>คลิกเพื่อทำการส่งหลักฐาน</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default MyEvaluationDetail;
