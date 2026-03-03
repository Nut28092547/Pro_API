import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Swal from 'sweetalert2';
import { Plus, Edit2, Trash2, Eye, Calendar, User, Check, X, ChevronLeft, Activity } from 'lucide-react';

const Evaluations = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', startAt: '', endAt: '' });
  const [newForm, setNewForm] = useState({ name: '', startAt: '', endAt: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvaluations();
  }, []);

  const fetchEvaluations = async () => {
    try {
      const res = await api.get('/admin/evaluations');
      setEvaluations(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/evaluations', newForm);
      Swal.fire({
        icon: 'success',
        title: 'สำเร็จ',
        text: 'สร้างรอบการประเมินเรียบร้อยแล้ว',
        confirmButtonColor: '#3b82f6'
      });
      setIsModalOpen(false);
      setNewForm({ name: '', startAt: '', endAt: '' });
      fetchEvaluations();
    } catch (error) {
       Swal.fire({
         icon: 'error',
         title: 'ข้อผิดพลาด',
         text: error.response?.data?.message || 'Failed to create',
         confirmButtonColor: '#ef4444'
       });
    }
  };

  const handleUpdate = async (id) => {
    try {
      await api.put(`/admin/evaluations/${id}`, editForm);
      Swal.fire({
        icon: 'success',
        title: 'สำเร็จ',
        text: 'อัปเดตข้อมูลเรียบร้อยแล้ว',
        confirmButtonColor: '#3b82f6',
        timer: 1500,
        showConfirmButton: false
      });
      setEditingId(null);
      fetchEvaluations();
    } catch (error) {
      console.error('Update evaluation error:', error);
      Swal.fire('Error', error.response?.data?.message || 'Update failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'คุณแน่ใจหรือไม่?',
      text: "การดำเนินการนี้จะลบข้อมูลการประเมินทั้งหมด!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'ใช่, ลบข้อมูล',
      cancelButtonText: 'ยกเลิก',
      customClass: {
        popup: 'rounded-3xl'
      }
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/evaluations/${id}`);
        Swal.fire({
           icon: 'success',
           title: 'ลบเรียบร้อย',
           text: 'ข้อมูลถูกนำออกจากระบบแล้ว',
           timer: 1500,
           showConfirmButton: false
        });
        fetchEvaluations();
      } catch (error) {
        console.error('Delete evaluation error:', error);
        Swal.fire('Error', error.response?.data?.message || 'Deletion failed', 'error');
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Premium Header Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-premium-gradient p-10 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10">
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-3xl z-0 pointer-events-none"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-eval-blue-500/30 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-eval-red-500/20 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
          <div>
            <button 
              onClick={() => navigate('/home')}
              className="group flex items-center text-blue-200 hover:text-white transition-all text-sm font-bold mb-6 bg-white/5 hover:bg-white/15 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              กลับไปยังแดชบอร์ด
            </button>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight flex items-center">
              <div className="p-3 bg-white/10 rounded-2xl mr-4 backdrop-blur-md border border-white/20">
                <Activity className="w-8 h-8 text-blue-300 animate-pulse" />
              </div>
              ระบบจัดการรอบการประเมิน
            </h1>
            <p className="text-blue-200/80 font-medium mt-4 max-w-xl text-lg leading-relaxed">
              ควบคุมและติดตามการประเมินผลของบุคลากรได้อย่างมีประสิทธิภาพ ด้วยเครื่องมือการจัดการที่ทันสมัย
            </p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative flex items-center space-x-3 bg-white text-eval-blue-900 px-8 py-5 rounded-2xl font-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white via-blue-50 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex items-center space-x-3">
              <div className="bg-eval-blue-100 p-2 rounded-xl group-hover:rotate-90 group-hover:bg-eval-blue-200 transition-all duration-300">
                <Plus className="w-5 h-5 text-eval-blue-700" />
              </div>
              <span className="text-lg">สร้างรอบใหม่</span>
            </div>
          </button>
        </div>
      </div>

      {/* Title Divider */}
      <div className="flex items-center space-x-4 pl-4 pt-4">
        <h2 className="text-2xl font-black text-gray-800">รอบการประเมินทั้งหมด</h2>
        <span className="px-3 py-1 bg-eval-blue-100 text-eval-blue-700 rounded-full font-bold text-sm">
          {evaluations.length} รายการ
        </span>
      </div>

      {/* Grid Iteration */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {evaluations?.filter(Boolean).map((item, index) => (
          <div 
            key={item.id} 
            className="group block relative bg-white border border-gray-100/60 rounded-[2rem] p-6 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:border-eval-blue-200 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-eval-blue-50/50 to-transparent rounded-tr-[2rem] rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-700"></div>
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-eval-blue-50 text-eval-blue-600 border border-eval-blue-100/50 shadow-sm shadow-eval-blue-100/50 group-hover:bg-eval-blue-600 group-hover:text-white transition-colors duration-300">
                  ID: #{item.id}
                </span>
                
                {/* Actions */}
                <div className="flex space-x-2 bg-white/80 backdrop-blur-md rounded-2xl p-1 shadow-sm border border-gray-100 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                  {editingId === item.id ? (
                     <>
                        <button onClick={() => handleUpdate(item.id)} className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-500 hover:text-white transition-colors">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-2.5 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-500 hover:text-white transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                  ) : (
                    <>
                      <button 
                        onClick={() => navigate(`/admin/evaluations/${item.id}`)} 
                        className="p-2.5 text-eval-blue-600 rounded-xl hover:bg-eval-blue-500 hover:text-white transition-colors"
                        title="ดูรายละเอียด"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          setEditingId(item.id);
                          setEditForm({ 
                            name: item.name, 
                            startAt: item.startAt.split('T')[0], 
                            endAt: item.endAt.split('T')[0] 
                          });
                        }} 
                        className="p-2.5 text-blue-600 rounded-xl hover:bg-blue-500 hover:text-white transition-colors"
                        title="แก้ไข"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-2.5 text-red-600 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
                        title="ลบ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {editingId === item.id ? (
                <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 bg-gray-50/80 p-5 rounded-2xl border border-gray-100 flex-1">
                  <div>
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">ชื่อรอบ</label>
                     <input 
                      className="w-full bg-white px-4 py-2 border border-white rounded-xl text-sm focus:ring-2 focus:ring-eval-blue-500 outline-none mt-1 font-bold text-gray-800 shadow-sm"
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                     <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">เริ่ม</label>
                        <input 
                          type="date"
                          className="w-full bg-white px-2 py-2 border border-white rounded-xl text-xs mt-1 focus:ring-2 focus:ring-eval-blue-500 outline-none text-gray-700 shadow-sm font-bold"
                          value={editForm.startAt}
                          onChange={(e) => setEditForm({...editForm, startAt: e.target.value})}
                        />
                     </div>
                     <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">สิ้นสุด</label>
                        <input 
                          type="date"
                          className="w-full bg-white px-2 py-2 border border-white rounded-xl text-xs mt-1 focus:ring-2 focus:ring-eval-blue-500 outline-none text-gray-700 shadow-sm font-bold"
                          value={editForm.endAt}
                          onChange={(e) => setEditForm({...editForm, endAt: e.target.value})}
                        />
                     </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col">
                  <h3 
                    onClick={() => navigate(`/admin/evaluations/${item.id}`)}
                    className="text-xl font-black text-gray-800 mb-6 cursor-pointer hover:text-eval-blue-600 transition-colors line-clamp-2 leading-tight flex-1"
                  >
                    {item.name}
                  </h3>
                  
                  <div className="space-y-3 mt-auto">
                    <div className="flex items-center text-sm bg-gray-50/80 p-3 rounded-2xl border border-gray-100 group-hover:bg-blue-50/50 group-hover:border-blue-100 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-white text-blue-500 flex items-center justify-center mr-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">เริ่มต้น</p>
                        <p className="font-bold text-gray-800">{new Date(item.startAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm bg-gray-50/80 p-3 rounded-2xl border border-gray-100 group-hover:bg-orange-50/50 group-hover:border-orange-100 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-white text-orange-500 flex items-center justify-center mr-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">สิ้นสุด</p>
                        <p className="font-bold text-gray-800">{new Date(item.endAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Base hover line effect */}
            <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-gradient-to-r from-eval-blue-400 via-eval-blue-500 to-indigo-500 rounded-b-[2rem] group-hover:w-full transition-all duration-700 ease-out"></div>
          </div>
        ))}
        
        {/* Placeholder for Empty State */}
        {evaluations.length === 0 && (
          <div className="col-span-full py-24 flex flex-col items-center justify-center text-center bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-eval-blue-200">
            <div className="w-24 h-24 bg-eval-blue-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <Calendar className="w-10 h-10 text-eval-blue-300" />
            </div>
            <h3 className="text-3xl font-black text-eval-blue-900">ยังไม่มีรอบการประเมิน</h3>
            <p className="text-gray-500 mt-3 font-medium text-lg">เริ่มต้นสร้างรอบการประเมินแรกของคุณเพื่อเริ่มดำเนินการ</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-8 px-8 py-4 bg-white text-eval-blue-600 font-black rounded-2xl hover:-translate-y-1 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_40px_-10px_rgba(37,99,235,0.4)] border border-eval-blue-100 transition-all duration-300 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />สร้างรอบการประเมินใหม่
            </button>
          </div>
        )}
      </div>

      {/* Modern Glassmorphism Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] px-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-[2.5rem] w-full max-w-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.2)] animate-in zoom-in-95 duration-500 border border-white/20">
            <div className="bg-premium-gradient p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 z-20">
                <button onClick={() => setIsModalOpen(false)} className="bg-white/10 hover:bg-white/20 hover:rotate-90 p-3 rounded-full backdrop-blur-md transition-all duration-300"><X className="w-5 h-5" /></button>
              </div>
              <h3 className="text-3xl font-black mb-3 flex items-center relative z-10">
                <div className="bg-white/10 p-2 rounded-xl mr-3 backdrop-blur-sm">
                  <Plus className="w-6 h-6 text-blue-200" />
                </div>
                สร้างรอบใหม่
              </h3>
              <p className="text-blue-100/90 text-sm md:text-base relative z-10 max-w-[85%] font-medium leading-relaxed">กำหนดระยะเวลาและรายละเอียดเพื่อให้สอดคล้องกับแผนการปฏิบัติงาน</p>
              
              {/* Decorative rings */}
              <div className="absolute -bottom-24 -right-12 w-64 h-64 border-[30px] border-white/5 rounded-full pointer-events-none"></div>
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-gradient-to-br from-eval-blue-400 to-transparent blur-2xl opacity-50 rounded-full pointer-events-none"></div>
            </div>
            
            <form onSubmit={handleCreate} className="p-10 space-y-7 bg-white">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">ชื่อรอบการประเมิน <span className="text-red-500">*</span></label>
                <div className="relative group">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-transform group-focus-within:scale-110">
                     <Activity className="h-5 w-5 text-eval-blue-400" />
                   </div>
                   <input 
                     required
                     className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-eval-blue-500/20 focus:border-eval-blue-500 outline-none transition-all font-bold text-gray-800 text-lg placeholder-gray-400"
                     placeholder="ระบุชื่อ เช่น การประเมินผลประจำปี..."
                     value={newForm.name}
                     onChange={(e) => setNewForm({...newForm, name: e.target.value})}
                   />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">วันที่เริ่มต้น <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      type="date"
                      required
                      className="w-full px-4 py-4 bg-gray-50/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-bold text-gray-700"
                      value={newForm.startAt}
                      onChange={(e) => setNewForm({...newForm, startAt: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1">วันที่สิ้นสุด <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      type="date"
                      required
                      className="w-full px-4 py-4 bg-gray-50/50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-bold text-gray-700"
                      value={newForm.endAt}
                      onChange={(e) => setNewForm({...newForm, endAt: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4 pt-4 mt-8">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-4 font-black text-gray-500 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all border border-gray-200">
                  <span className="flex items-center justify-center gap-2"><X className="w-5 h-5"/> ย้อนกลับ</span>
                </button>
                <button type="submit" className="flex-1 px-4 py-4 font-black text-white bg-eval-blue-600 shadow-[0_10px_20px_-10px_rgba(37,99,235,0.6)] hover:shadow-[0_15px_30px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 hover:bg-eval-blue-700 rounded-2xl transition-all duration-300">
                  <span className="flex items-center justify-center gap-2"><Check className="w-5 h-5"/> ยืนยันข้อมูล</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Evaluations;
