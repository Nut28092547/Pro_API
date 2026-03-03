import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Swal from 'sweetalert2';
import { 
  ChevronLeft, 
  BookOpen, 
  Users, 
  BarChart, 
  Plus, 
  Trash2, 
  FileText,
  AlertCircle,
  Activity,
  Calendar,
  ShieldCheck,
  Check,
  ArrowRight,
  Edit2
} from 'lucide-react';

const EvaluationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('topics');
  const [evaluation, setEvaluation] = useState(null);

  useEffect(() => {
    fetchEvaluation();
  }, [id]);

  const fetchEvaluation = async () => {
    try {
      const res = await api.get('/admin/evaluations');
      const found = res.data.find(e => e.id === parseInt(id));
      setEvaluation(found);
    } catch (error) {
      console.error(error);
    }
  };

  if (!evaluation) return (
    <div className="flex flex-col items-center justify-center p-24 space-y-4">
      <div className="w-16 h-16 border-4 border-eval-blue-200 border-t-eval-blue-600 rounded-full animate-spin"></div>
      <p className="font-bold text-gray-500 animate-pulse">กำลังโหลดข้อมูลรอบการประเมิน...</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12 w-full max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-premium-gradient p-10 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10">
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-3xl z-0 pointer-events-none"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-eval-blue-500/30 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <button 
            onClick={() => navigate('/admin/evaluations')}
            className="group flex items-center text-blue-200 hover:text-white transition-all text-sm font-bold mb-8 bg-white/5 hover:bg-white/15 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm w-fit"
          >
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            กลับไปยังรายการประเมิน
          </button>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
               <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 font-bold text-xs uppercase tracking-widest shadow-sm mb-4 backdrop-blur-md">
                 ID: #{evaluation.id}
               </div>
               <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 flex items-center">
                 {evaluation.name}
               </h1>
               <div className="flex items-center space-x-6 text-blue-100/80 font-medium">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-blue-300" />
                    <span>{new Date(evaluation.startAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })} - {new Date(evaluation.endAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
               </div>
            </div>
            
            <div className={`px-6 py-3 rounded-2xl backdrop-blur-md border border-white/30 font-black uppercase tracking-widest text-sm shadow-[0_10px_20px_rgba(0,0,0,0.2)] ${
              evaluation.status === 'OPEN' ? 'bg-emerald-500/20 text-emerald-100 border-emerald-400/30' : 
              evaluation.status === 'CLOSED' ? 'bg-red-500/20 text-red-100 border-red-400/30' : 
              'bg-white/20 text-white'
            }`}>
              {evaluation.status}
            </div>
          </div>
        </div>
      </div>

      {/* Premium Tabs */}
      <div className="flex flex-wrap p-2 bg-white rounded-3xl shadow-sm border border-gray-100 gap-2 sticky top-[80px] z-30">
        <TabButton 
          active={activeTab === 'topics'} 
          onClick={() => setActiveTab('topics')}
          icon={<BookOpen className="w-5 h-5" />}
          label="หัวข้อและตัวชี้วัด"
          color="blue"
        />
        <TabButton 
          active={activeTab === 'assignments'} 
          onClick={() => setActiveTab('assignments')}
          icon={<Users className="w-5 h-5" />}
          label="การมอบหมายผู้ประเมิน"
          color="emerald"
        />
        <TabButton 
          active={activeTab === 'results'} 
          onClick={() => setActiveTab('results')}
          icon={<BarChart className="w-5 h-5" />}
          label="สรุปผล/รายงาน"
          color="indigo"
        />
      </div>

      {/* Tab Content Area */}
      <div className="mt-8 animate-in slide-in-from-bottom-8 duration-700">
        {activeTab === 'topics' && <TopicsTab evaluation={evaluation} onUpdate={fetchEvaluation} />}
        {activeTab === 'assignments' && <AssignmentsTab evaluationId={id} />}
        {activeTab === 'results' && <ResultsTab evaluationId={id} />}
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label, color }) => {
  const colorClasses = {
    blue: active ? 'bg-blue-500 text-white shadow-[0_10px_20px_-10px_rgba(59,130,246,0.6)]' : 'text-gray-500 hover:bg-blue-50 hover:text-blue-600',
    emerald: active ? 'bg-emerald-500 text-white shadow-[0_10px_20px_-10px_rgba(16,185,129,0.6)]' : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-600',
    indigo: active ? 'bg-indigo-500 text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.6)]' : 'text-gray-500 hover:bg-indigo-50 hover:text-indigo-600',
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

const TopicsTab = ({ evaluation, onUpdate }) => {
  const [newIndicators, setNewIndicators] = useState({});

  const handleIndicatorChange = (topicId, field, value) => {
    setNewIndicators(prev => ({
      ...prev,
      [topicId]: {
        ...(prev[topicId] || { type: 'SCALE_1_4', requireEvidence: false }),
        [field]: value
      }
    }));
  };

  const handleCreateIndicator = async (topicId) => {
    const data = newIndicators[topicId];
    if (!data?.name || !data?.weight) {
      return Swal.fire({
        icon: 'warning',
        title: 'ข้อมูลไม่ครบถ้วน',
        text: 'กรุณากรอกชื่อและค่าน้ำหนัก',
        confirmButtonColor: '#f59e0b'
      });
    }
    try {
      await api.post(`/admin/topics/${topicId}/indicators`, {
        name: data.name,
        type: data.type || 'SCALE_1_4',
        weight: data.weight,
        requireEvidence: data.requireEvidence !== undefined ? data.requireEvidence : false
      });
      onUpdate();
      setNewIndicators(prev => ({ ...prev, [topicId]: { name: '', weight: '', type: 'SCALE_1_4', requireEvidence: false } }));
      Swal.fire({ icon: 'success', title: 'เพิ่มตัวชี้วัดสำเร็จ', timer: 1500, showConfirmButton: false });
    } catch (error) {
      Swal.fire('Error', 'ไม่สามารถสร้างตัวชี้วัดได้', 'error');
    }
  };

  const handleDeleteIndicator = async (id) => {
    const result = await Swal.fire({
      title: 'ต้องการลบตัวชี้วัดนี้?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ลบข้อมูล',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/indicators/${id}`);
        onUpdate();
        Swal.fire({ icon: 'success', title: 'ลบสำเร็จ', timer: 1500, showConfirmButton: false });
      } catch (error) {
        console.error('Delete indicator error:', error);
        Swal.fire('Error', error.response?.data?.message || 'ลบไม่สำเร็จ', 'error');
      }
    }
  };

  const handleCreateTopic = async () => {
    const { value: name } = await Swal.fire({
      title: 'สร้างหมวดหมู่หลัก',
      input: 'text',
      inputPlaceholder: 'กรอกชื่อหมวดหมู่...',
      showCancelButton: true,
      confirmButtonText: 'บันทึก',
      cancelButtonText: 'ยกเลิก',
      inputValidator: (value) => {
        if (!value) return 'กรุณากรอกชื่อหมวดหมู่';
      }
    });

    if (name) {
      try {
        await api.post(`/admin/evaluations/${evaluation.id}/topics`, { name });
        onUpdate();
        Swal.fire({ icon: 'success', title: 'สำเร็จ', timer: 1500, showConfirmButton: false });
      } catch (error) {
        Swal.fire('Error', 'ไม่สามารถสร้างหมวดหมู่ได้', 'error');
      }
    }
  };

  const handleDeleteTopic = async (id) => {
    const result = await Swal.fire({
      title: 'ต้องการลบหมวดหมู่นี้?',
      text: "การลบหมวดหมู่จะทำให้ตัวชี้วัดทั้งหมดภายในถูกลบไปด้วย",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ใช่, ต้องการลบ',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/topics/${id}`);
        onUpdate();
        Swal.fire({ icon: 'success', title: 'ลบสำเร็จ', timer: 1500, showConfirmButton: false });
      } catch (error) {
        console.error('Delete topic error:', error);
        Swal.fire('Error', error.response?.data?.message || 'ไม่สามารถลบหมวดหมู่ได้', 'error');
      }
    }
  };

  const handleEditTopic = async (topicId, currentName) => {
    const { value: name } = await Swal.fire({
      title: 'แก้ไขหมวดหมู่หลัก',
      input: 'text',
      inputValue: currentName,
      inputPlaceholder: 'กรอกชื่อหมวดหมู่...',
      showCancelButton: true,
      confirmButtonText: 'บันทึก',
      cancelButtonText: 'ยกเลิก',
      inputValidator: (value) => {
        if (!value) return 'กรุณากรอกชื่อหมวดหมู่';
      }
    });

    if (name && name !== currentName) {
      try {
        await api.put(`/admin/topics/${topicId}`, { name });
        onUpdate();
        Swal.fire({ icon: 'success', title: 'สำเร็จ', timer: 1500, showConfirmButton: false });
      } catch (error) {
        console.error('Update topic error:', error);
        Swal.fire('Error', error.response?.data?.message || 'ไม่สามารถแก้ไขหมวดหมู่ได้', 'error');
      }
    }
  };

  const handleEditIndicator = async (indicator) => {
    const { value: formValues } = await Swal.fire({
      title: 'แก้ไขตัวชี้วัด',
      html: `
        <div class="space-y-4 text-left">
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-1">ชื่อตัวชี้วัด</label>
            <input id="swal-ind-name" class="swal2-input !w-full !m-0 !mt-1" value="${indicator.name}">
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-1">ค่าน้ำหนัก (%)</label>
            <input id="swal-ind-weight" type="number" class="swal2-input !w-full !m-0 !mt-1" value="${indicator.weight}">
          </div>
        </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'บันทึกการแก้ไข',
      cancelButtonText: 'ยกเลิก',
      preConfirm: () => {
        const name = document.getElementById('swal-ind-name').value;
        const weight = document.getElementById('swal-ind-weight').value;
        if (!name || !weight) {
          Swal.showValidationMessage('กรุณากรอกข้อมูลให้ครบถ้วน');
        }
        return { name, weight, type: indicator.type, requireEvidence: indicator.requireEvidence };
      }
    });

    if (formValues) {
      try {
        await api.put(`/admin/indicators/${indicator.id}`, formValues);
        onUpdate();
        Swal.fire({ icon: 'success', title: 'แก้ไขสำเร็จ', timer: 1500, showConfirmButton: false });
      } catch (error) {
        Swal.fire('Error', 'ไม่สามารถแก้ไขตัวชี้วัดได้', 'error');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm gap-4">
        <div className="flex items-center space-x-4">
           <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
              <BookOpen className="w-6 h-6" />
           </div>
           <div>
             <h3 className="text-xl font-black text-gray-800 tracking-tight">โครงสร้างหัวข้อการประเมิน</h3>
             <p className="text-sm font-medium text-gray-500 mt-1">กำหนดตัวชี้วัด (Indicators) และค่าน้ำหนักเพื่อใช้ในการให้คะแนน</p>
           </div>
        </div>
        <button 
          onClick={handleCreateTopic}
          className="group flex items-center space-x-2 bg-eval-blue-600 hover:bg-eval-blue-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 text-sm font-bold"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          <span>เพิ่มหมวดหมู่หลัก</span>
        </button>
      </div>

      <div className="space-y-6">
        {evaluation.topics?.length === 0 && (
          <div className="text-center py-20 bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-3xl">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-600 mb-2">ยังไม่มีหัวข้อการประเมิน</h3>
            <p className="text-gray-400">เริ่มต้นสร้างหมวดหมู่หลักและตัวชี้วัด</p>
          </div>
        )}
      
        {evaluation.topics?.filter(Boolean).map((topic, index) => (
          <div key={topic.id} className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]" style={{ animationDelay: `${index * 100}ms` }}>
            {/* Topic Header */}
            <div className="bg-gradient-to-r from-gray-50 to-white px-8 py-6 border-b border-gray-100 flex justify-between items-center group/header">
              <div className="flex items-center space-x-3">
                 <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                 <h4 className="text-lg font-black text-gray-800 tracking-tight">{topic.name}</h4>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover/header:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEditTopic(topic.id, topic.name)}
                  className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-colors"
                  title="แก้ไขหมวดหมู่"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleDeleteTopic(topic.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  title="ลบหมวดหมู่"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Indicators Table */}
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-gray-400 text-xs font-black uppercase tracking-widest border-b-2 border-gray-50">
                    <th className="pb-4 pt-2 px-4 w-1/2">รายละเอียดตัวชี้วัด</th>
                    <th className="pb-4 pt-2 px-4">รูปแบบการวัด</th>
                    <th className="pb-4 pt-2 px-4 text-center">สัดส่วนคะแนน</th>
                    <th className="pb-4 pt-2 px-4 text-center">แนบหลักฐาน</th>
                    <th className="pb-4 pt-2 px-4 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {topic.indicators?.filter(Boolean).map(indicator => (
                    <tr key={indicator.id} className="group/row hover:bg-blue-50/30 transition-colors">
                      <td className="py-4 px-4 font-bold text-gray-700">{indicator.name}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                          indicator.type === 'SCALE_1_4' 
                            ? 'bg-blue-50 text-blue-700 border-blue-100/50' 
                            : 'bg-orange-50 text-orange-700 border-orange-100/50'
                        }`}>
                           {indicator.type?.replace('_',' ') || 'N/A'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center">
                          <span className="font-black text-lg text-gray-800">{indicator.weight}</span>
                          <span className="text-gray-400 font-bold ml-1">%</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                         {indicator.requireEvidence ? (
                           <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100/50">
                             <Check className="w-4 h-4" />
                           </span>
                         ) : (
                           <span className="-"></span>
                         )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEditIndicator(indicator)}
                            className="p-2 text-gray-300 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-colors"
                            title="แก้ไขตัวชี้วัด"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteIndicator(indicator.id)}
                            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                            title="ลบตัวชี้วัด"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                  {/* Inline Add Row styled as a distinct section */}
                  <tr className="bg-gray-50/50 group-focus-within:bg-blue-50/30 transition-colors">
                    <td className="py-4 px-4">
                      <input 
                        value={newIndicators[topic.id]?.name || ''}
                        onChange={(e) => handleIndicatorChange(topic.id, 'name', e.target.value)}
                        className="w-full bg-white px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm font-bold text-gray-700 placeholder-gray-400" 
                        placeholder="+ เพิ่มตัวชี้วัดใหม่..." 
                      />
                    </td>
                    <td className="py-4 px-4">
                      <select 
                        value={newIndicators[topic.id]?.type || 'SCALE_1_4'}
                        onChange={(e) => handleIndicatorChange(topic.id, 'type', e.target.value)}
                        className="w-full bg-white px-3 py-2 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm font-bold text-gray-600 appearance-none"
                      >
                        <option value="SCALE_1_4">SCALE_1_4</option>
                        <option value="YES_NO">YES_NO</option>
                      </select>
                    </td>
                    <td className="py-4 px-4">
                      <div className="relative">
                        <input 
                          type="number" 
                          value={newIndicators[topic.id]?.weight || ''}
                          onChange={(e) => handleIndicatorChange(topic.id, 'weight', e.target.value)}
                          className="w-full bg-white px-3 py-2 border border-gray-200 rounded-xl text-sm text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm font-black text-gray-700" 
                          placeholder="0" 
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex justify-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={newIndicators[topic.id]?.requireEvidence || false}
                            onChange={(e) => handleIndicatorChange(topic.id, 'requireEvidence', e.target.checked)}
                            className="sr-only peer" 
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                        </label>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button 
                        onClick={() => handleCreateIndicator(topic.id)}
                        className="px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-black transition-all font-bold text-xs shadow-md"
                      >
                        เพิ่ม
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AssignmentsTab = ({ evaluationId }) => {
  const [assignments, setAssignments] = useState([]);
  const [users, setUsers] = useState([]);
  const [evaluatorId, setEvaluatorId] = useState('');
  const [evaluateeId, setEvaluateeId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, [evaluationId]);

  const fetchInitialData = async () => {
    try {
      const [assRes, userRes] = await Promise.all([
        api.get(`/admin/evaluations/${evaluationId}/assignments`),
        api.get('/admin/users')
      ]);
      setAssignments(assRes.data);
      setUsers(userRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAssignment = async () => {
    if (!evaluatorId || !evaluateeId) {
      return Swal.fire({
        icon: 'warning',
        title: 'คำเตือน', 
        text: 'กรุณาเลือกทั้งผู้ประเมินและผู้รับการประเมิน',
        confirmButtonColor: '#f59e0b'
      });
    }
    try {
      await api.post('/admin/assignments', {
        evaluationId: parseInt(evaluationId),
        evaluatorId: parseInt(evaluatorId),
        evaluateeId: parseInt(evaluateeId)
      });
      Swal.fire({
        icon: 'success',
        title: 'สำเร็จ',
        text: 'มอบหมายงานเรียบร้อยแล้ว',
        confirmButtonColor: '#3b82f6',
        timer: 1500,
        showConfirmButton: false
      });
      setEvaluatorId('');
      setEvaluateeId('');
      fetchInitialData();
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'ไม่สามารถจับคู่ได้',
        text: error.response?.data?.message || 'เกิดข้อผิดพลาดในการมอบหมายงาน',
        confirmButtonColor: '#ef4444',
      });
    }
  };

  const handleDeleteAssignment = async (id) => {
    const result = await Swal.fire({
      title: 'ลบการมอบหมายงาน?',
      text: "คุณต้องการลบสิทธิ์นี้ใช่หรือไม่",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ลบข้อมูล',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      customClass: { popup: 'rounded-[2rem]' }
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/assignments/${id}`);
        fetchInitialData();
      } catch (error) {
        Swal.fire('Error', 'Delete failed', 'error');
      }
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin"></div>
    </div>
  );

  const evaluators = users.filter(u => u.role === 'EVALUATOR');
  const evaluatees = users.filter(u => u.role === 'EVALUATEE');

  return (
    <div className="space-y-8">
      {/* Create form */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-bl-full pointer-events-none"></div>
        
        <h3 className="text-2xl font-black text-gray-800 mb-8 flex items-center relative z-10">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl mr-3">
            <Users className="w-6 h-6" />
          </div>
          จัดการกำหนดสิทธิ์การประเมิน
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end relative z-10">
          <div className="lg:col-span-5">
            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 pl-1">ผู้ทำหน้าที่ประเมิน (Evaluator)</label>
            <div className="relative">
              <select 
                value={evaluatorId} 
                onChange={(e) => setEvaluatorId(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 text-gray-800 text-sm rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 block px-4 py-4 appearance-none font-bold transition-all shadow-sm outline-none cursor-pointer"
              >
                <option value="">-- เลือกผู้ประเมิน --</option>
                {evaluators.map(u => (
                  <option key={u.id} value={u.id}>{u.name} • {u.department?.name || 'ไม่มีแผนก'}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                 <div className="w-2 h-2 border-b-2 border-r-2 border-gray-400 transform rotate-45"></div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex lg:col-span-1 justify-center pb-4">
             <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
               <ArrowRight className="w-4 h-4 text-gray-400" />
             </div>
          </div>
          
          <div className="lg:col-span-4">
            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 pl-1">ผู้ถูกประเมิน (Evaluatee)</label>
            <div className="relative">
              <select 
                value={evaluateeId} 
                onChange={(e) => setEvaluateeId(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 text-gray-800 text-sm rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 block px-4 py-4 appearance-none font-bold transition-all shadow-sm outline-none cursor-pointer"
              >
                <option value="">-- เลือกผู้รับการประเมิน --</option>
                {evaluatees.map(u => (
                  <option key={u.id} value={u.id}>{u.name} • {u.department?.name || 'ไม่มีแผนก'}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                 <div className="w-2 h-2 border-b-2 border-r-2 border-gray-400 transform rotate-45"></div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <button 
              onClick={handleCreateAssignment} 
              className="w-full bg-gray-900 hover:bg-black text-white px-6 py-4 rounded-2xl font-black shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300"
            >
              จับคู่
            </button>
          </div>
        </div>
      </div>

      {/* List */}
      <div>
        <div className="flex items-center justify-between mb-6 px-2">
           <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
             รายการที่กำหนดไว้ <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm">{assignments.length}</span>
           </h3>
        </div>
        
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] overflow-hidden">
          {assignments.length === 0 ? (
            <div className="text-center py-20 px-4">
              <Users className="w-16 h-16 text-gray-200 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-500 mb-1">ยังไม่มีการกำหนดผู้ประเมิน</h4>
              <p className="text-gray-400 text-sm">เลือกระบุผู้ประเมินด้านบนเพื่อสร้างสิทธิ์</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="px-8 py-5">กรรมการประเมิน</th>
                  <th className="px-8 py-5 text-center">รับการประเมิน</th>
                  <th className="px-8 py-5 text-right w-32">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {assignments.map(ass => (
                  <tr key={ass.id} className="group hover:bg-emerald-50/30 transition-colors">
                    <td className="px-8 py-5">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-black shadow-sm">
                           {ass.evaluator?.name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 leading-tight">{ass.evaluator?.name || 'Unknown'}</p>
                          <p className="text-xs text-gray-400 font-medium">{ass.evaluator?.email || 'No email'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-center space-x-3">
                         <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black shadow-sm">
                           {ass.evaluatee?.name?.charAt(0) || '?'}
                         </div>
                         <div className="text-left">
                           <p className="font-bold text-gray-800 leading-tight">{ass.evaluatee?.name || 'Unknown'}</p>
                           <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Evaluatee</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        onClick={() => handleDeleteAssignment(ass.id)}
                        className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all shadow-sm opacity-0 group-hover:opacity-100 bg-white border border-transparent group-hover:border-red-100"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

const ResultsTab = ({ evaluationId }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, [evaluationId]);

  const fetchResults = async () => {
    try {
      const res = await api.get(`/reports/evaluation/${evaluationId}/result`);
      setResults(res.data);
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'ไม่สามารถโหลดข้อมูลรายงานได้', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    Swal.fire({
      icon: 'info',
      title: 'Export PDF',
      text: 'ระบบกำลังเตรียมการส่งออกเป็น PDF (ฟังก์ชันนี้ยังอยู่ในระหว่างการพัฒนา)',
      confirmButtonColor: '#3b82f6'
    });
  };

  const handleViewDetails = (evaluateeName, details) => {
    const tableRows = details.map(d => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: left;">${d.name}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${d.rawScore !== null ? d.rawScore : '-'}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center; color: #4f46e5; font-weight: bold;">${d.adjustedScore.toFixed(2)}</td>
      </tr>
    `).join('');

    Swal.fire({
      title: `คะแนนของ ${evaluateeName}`,
      html: `
        <div style="max-height: 400px; overflow-y: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <thead>
              <tr style="background-color: #f8fafc; color: #64748b; text-transform: uppercase; font-size: 12px;">
                <th style="padding: 10px; text-align: left;">ตัวชี้วัด</th>
                <th style="padding: 10px; text-align: center;">คะแนนดิบ</th>
                <th style="padding: 10px; text-align: center;">คะแนนที่ได้</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      `,
      width: '600px',
      confirmButtonText: 'ปิด',
      confirmButtonColor: '#4f46e5'
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm max-w-7xl mx-auto my-8">
        <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="mt-4 font-bold text-gray-400 animate-pulse">กำลังโหลดข้อมูลสรุปผล...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm gap-4">
        <div className="flex items-center space-x-4">
           <div className="p-3 bg-indigo-100/50 text-indigo-600 rounded-2xl">
              <BarChart className="w-6 h-6" />
           </div>
           <div>
             <h3 className="text-xl font-black text-gray-800 tracking-tight">รายงานสรุปผลภาพรวม</h3>
             <p className="text-sm font-medium text-gray-500 mt-1">ตารางแสดงคะแนนประเมินรวมของผู้รับการประเมินทั้งหมด</p>
           </div>
        </div>
        <button 
          onClick={handleExportPDF}
          className="group flex items-center space-x-2 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-xl transition-all shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] hover:shadow-lg text-sm font-bold"
        >
          <FileText className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          <span>Export PDF Report</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] overflow-hidden">
        {results.length === 0 ? (
          <div className="text-center py-24 px-4">
            <Activity className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-gray-500 mb-1">ยังไม่มีข้อมูลการประเมิน</h4>
            <p className="text-gray-400 text-sm">เมื่อมีการให้คะแนน ข้อมูลจะถูกสรุปและแสดงที่นี่</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="px-8 py-6 rounded-tl-3xl">ผู้รับการประเมิน</th>
                  <th className="px-8 py-6 text-center">สถานะการประเมิน</th>
                  <th className="px-8 py-6 text-center">คะแนนรวม (เต็ม 100)</th>
                  <th className="px-8 py-6 text-center rounded-tr-3xl">รายละเอียด</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {results?.filter(Boolean).map((r, index) => {
                  const isComplete = r.details.length > 0 && r.details.every(d => d.rawScore !== null && d.rawScore !== undefined);
                  const scoredCount = r.details.filter(d => d.rawScore !== null && d.rawScore !== undefined).length;
                  const totalIndicators = r.details.length;

                  return (
                    <tr key={index} className="group hover:bg-indigo-50/20 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-blue-100 text-indigo-600 flex items-center justify-center font-black shadow-inner border border-white">
                             {r.evaluatee?.name?.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-base">{r.evaluatee?.name || 'Unknown'}</p>
                            <p className="text-sm text-gray-400 font-medium">{r.evaluatee?.email || 'No email'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                            isComplete 
                              ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                              : 'bg-orange-50 text-orange-600 border-orange-200'
                          }`}>
                            {isComplete ? 'ประเมินครบถ้วน' : 'รอดำเนินการ'}
                          </span>
                          <span className="text-xs font-bold text-gray-400 mt-2">({scoredCount}/{totalIndicators} ตัวชี้วัด)</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <div className="inline-flex items-center justify-center min-w-[5rem] px-4 py-2 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-xl border border-indigo-100/50 shadow-inner">
                          {r.totalScore.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <button 
                          onClick={() => handleViewDetails(r.evaluatee.name, r.details)}
                          className="text-indigo-500 font-bold text-sm bg-indigo-50 hover:bg-indigo-500 hover:text-white px-4 py-2 rounded-xl transition-colors"
                        >
                          ดูรายละเอียด
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EvaluationDetail;
