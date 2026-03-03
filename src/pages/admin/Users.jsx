import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Swal from 'sweetalert2';
import { Users, Mail, Shield, UserCheck, Briefcase, ChevronLeft, Search, Filter, MoreVertical, Plus, Edit2, Trash2, X } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'EVALUATEE' });
  const [isSaving, setIsSaving] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenCreate = () => {
    setEditingUser(null);
    setForm({ name: '', email: '', password: '', role: 'EVALUATEE' });
    setShowModal(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingUser) {
        await api.put(`/admin/users/${editingUser.id}`, form);
        Swal.fire({ icon: 'success', title: 'สำเร็จ', text: 'แก้ไขข้อมูลบุคลากรเรียบร้อยแล้ว', showConfirmButton: false, timer: 1500 });
      } else {
        await api.post('/admin/users', form);
        Swal.fire({ icon: 'success', title: 'สำเร็จ', text: 'เพิ่มบุคลากรเรียบร้อยแล้ว', showConfirmButton: false, timer: 1500 });
      }
      setIsSaving(false);
      setShowModal(false);
      fetchUsers();
    } catch (error) { // Changed 'err' to 'error' for consistency with instruction
      console.error('Update/Create user error:', error); // Improved logging context
      Swal.fire({
        icon: 'error',
        title: 'ผิดพลาด',
        text: error.response?.data?.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' // Used 'error' object
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (user) => {
    const result = await Swal.fire({
      title: 'ลบบุคลากร?',
      text: `คุณกำลังจะลบ ${user.name} ข้อมูลการประเมิน/ให้คะแนนทั้งหมดที่เชื่อมโยงจะถูกลบด้วย`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'ยืนยันการลบ',
      cancelButtonText: 'ยกเลิก'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/users/${user.id}`);
        Swal.fire({ icon: 'success', title: 'ลบสำเร็จ', text: 'ลบข้อมูลบุคลากรเรียบร้อยแล้ว', showConfirmButton: false, timer: 1500 });
        fetchUsers();
      } catch (err) {
        console.error('Delete user error:', err);
        Swal.fire({ 
          icon: 'error', 
          title: 'ผิดพลาด', 
          text: err.response?.data?.message || 'เกิดข้อผิดพลาดในการลบข้อมูล' 
        });
      }
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      
      {/* Premium Header */}
      <div className="relative rounded-[3rem] bg-white p-10 md:p-14 border border-gray-100/50 shadow-[0_2px_40px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-emerald-100/50 to-teal-100/50 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-cyan-50/50 to-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <button 
              onClick={() => navigate('/home')}
              className="group flex items-center text-gray-500 hover:text-emerald-600 transition font-bold mb-4 bg-gray-50 hover:bg-emerald-50 px-4 py-2 rounded-full border border-gray-100 w-fit text-sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              กลับไปยังแดชบอร์ด
            </button>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl text-white shadow-lg shadow-emerald-500/30 transform -rotate-3">
                <Users className="w-8 h-8" />
              </div>
              การจัดการบุคลากร
            </h1>
            <p className="text-gray-500 mt-4 font-medium text-lg leading-relaxed max-w-2xl">
              ระบบศูนย์กลางสำหรับบริหารจัดการบัญชีผู้ใช้งาน สิทธิ์การเข้าถึง และข้อมูลฝ่ายงานในองค์กร
            </p>
          </div>
          
          <div className="flex-shrink-0 flex flex-col gap-3">
             <button 
               onClick={handleOpenCreate}
               className="group relative bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-2xl font-black shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
               <Plus className="w-5 h-5 relative z-10 group-hover:rotate-90 transition-transform duration-300" />
               <span className="relative z-10">เพิ่มบุคลากรใหม่</span>
             </button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-2">
         <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="ค้นหาชื่อ, อีเมล หรือบทบาท..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200/80 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold shadow-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:font-medium placeholder:text-gray-400"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
         </div>
         <div className="flex gap-2 text-sm font-bold">
            <button className="bg-white border border-gray-200/80 text-gray-600 px-4 py-3 rounded-2xl flex items-center gap-2 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
               <Filter className="w-4 h-4" /> กรองข้อมูล
            </button>
         </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 space-y-4">
             <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin"></div>
             <p className="font-bold text-gray-400 animate-pulse">กำลังโหลดข้อมูลบุคลากร...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="col-span-full bg-white border border-gray-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-sm">
             <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
               <Users className="w-10 h-10 text-gray-300" />
             </div>
             <h3 className="text-xl font-black text-gray-800 mb-2">ไม่พบข้อมูล</h3>
             <p className="text-gray-500 font-medium">ไม่มีผู้ใช้งานที่ตรงกับคำค้นหาของคุณ</p>
          </div>
        ) : (
          filteredUsers.map((u, index) => (
            <div 
              key={u.id} 
              className="group relative bg-white border border-gray-100/80 rounded-[2rem] p-6 hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute right-4 top-4 flex flex-col gap-2">
                <button onClick={() => handleOpenEdit(u)} className="p-2 text-gray-300 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors" title="แก้ไข">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(u)} className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors" title="ลบ">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col items-center mb-6">
                <div className="relative mb-4">
                  <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center text-2xl font-black shadow-inner border border-white transform group-hover:rotate-3 transition-transform duration-300 ${
                    u.role === 'ADMIN' ? 'bg-gradient-to-br from-red-100 to-rose-200 text-red-600' : 
                    u.role === 'EVALUATOR' ? 'bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-600' : 
                    'bg-gradient-to-br from-emerald-100 to-teal-200 text-emerald-600'
                  }`}>
                    {u.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                     {u.role === 'ADMIN' ? <Shield className="w-4 h-4 text-red-500" /> : 
                      u.role === 'EVALUATOR' ? <UserCheck className="w-4 h-4 text-blue-500" /> : 
                      <Users className="w-4 h-4 text-emerald-500" />}
                  </div>
                </div>
                <h3 className="text-xl font-black text-gray-800 text-center tracking-tight leading-tight">{u.name}</h3>
                
                <span className={`mt-3 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  u.role === 'ADMIN' ? 'bg-red-50 text-red-600 border-red-100' : 
                  u.role === 'EVALUATOR' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                  'bg-emerald-50 text-emerald-600 border-emerald-100'
                }`}>
                  {u.role}
                </span>
              </div>

              <div className="space-y-3 bg-gray-50/50 p-4 rounded-[1.5rem] border border-gray-100/50">
                <div className="flex items-center space-x-3 w-full">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    <Mail className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-sm font-bold text-gray-600 truncate">{u.email}</span>
                </div>
                <div className="flex items-center space-x-3 w-full">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-sm font-bold text-gray-600 truncate">{u.department?.name || 'ไม่มีสังกัดแผนก'}</span>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

      {/* Modern Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="bg-white rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] w-full max-w-xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className={`p-8 pb-6 border-b border-gray-100 flex items-center justify-between ${
                editingUser ? 'bg-gradient-to-r from-blue-50 to-indigo-50/30' : 'bg-gradient-to-r from-emerald-50 to-teal-50/30'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${
                    editingUser ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {editingUser ? <Edit2 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                    {editingUser ? 'แก้ไขข้อมูลบุคลากร' : 'เพิ่มบุคลากรใหม่'}
                  </h2>
                  <p className="text-sm font-medium text-gray-500 mt-1">
                    {editingUser ? 'แก้ไขรายละเอียดบัญชีผู้ใช้งาน' : 'กรอกรายละเอียดเพื่อสร้างบัญชีผู้ใช้งานใหม่'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all shadow-sm border border-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 ml-1">ชื่อ - นามสกุล</label>
                <input 
                  type="text" 
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 block p-3.5 font-bold outline-none transition-all placeholder:text-gray-400 placeholder:font-medium"
                  placeholder="เช่น สมชาย ใจดี"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 ml-1">อีเมล</label>
                <input 
                  type="email" 
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 block p-3.5 font-bold outline-none transition-all placeholder:text-gray-400 placeholder:font-medium"
                  placeholder="อีเมลสำหรับการเข้าสู่ระบบ"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 ml-1">รหัสผ่าน {editingUser && <span className="text-gray-400 font-medium">(เว้นว่างหากไม่ต้องการเปลี่ยน)</span>}</label>
                <input 
                  type="password" 
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 block p-3.5 font-bold outline-none transition-all placeholder:text-gray-400 placeholder:font-medium"
                  placeholder="รหัสผ่านอย่างน้อย 6 ตัวอักษร"
                  required={!editingUser}
                  minLength={6}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 ml-1">บทบาท (Role)</label>
                <select 
                  value={form.role}
                  onChange={e => setForm({...form, role: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 block p-3.5 font-bold outline-none transition-all cursor-pointer"
                >
                  <option value="EVALUATEE">ผู้รับการประเมิน (Evaluatee)</option>
                  <option value="EVALUATOR">ผู้ประเมิน (Evaluator)</option>
                  <option value="ADMIN">ผู้ดูแลระบบ (Admin)</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 rounded-xl font-bold bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className={`flex-1 py-4 rounded-xl font-black text-white shadow-lg transition-all flex justify-center items-center ${
                    editingUser 
                      ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30' 
                      : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30'
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {isSaving ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    editingUser ? 'บันทึกการแก้ไข' : 'สร้างบุคลากร'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsers;
