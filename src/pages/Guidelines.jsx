import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ChevronLeft, CheckCircle2, ShieldAlert, Award, AlertCircle, BookOpen } from 'lucide-react';

const Guidelines = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in fade-in duration-700 w-full max-w-7xl mx-auto pb-12">
      <button 
        onClick={() => navigate('/home')}
        className="group flex items-center text-gray-500 hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm w-fit font-bold"
      >
        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        กลับไปยังหน้าหลัก
      </button>

      {/* Premium Header Container */}
      <div className="relative overflow-hidden rounded-[3rem] bg-premium-gradient p-10 md:p-16 text-white shadow-[0_20px_50px_-12px_rgba(30,58,138,0.5)] border border-white/10 text-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl mb-8 transform -rotate-6">
            <BookOpen className="w-10 h-10 text-blue-200" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight drop-shadow-md">
            คู่มือการประเมินผลปฏิบัติงาน
          </h1>
          
          <p className="text-blue-100/90 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            มาตรฐานและข้อกำหนดในการดำเนินการประเมินผลการปฏิบัติงานของบุคลากรประจำปี 
            เพื่อความโปร่งใสและเป็นธรรม
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* For Evaluatee */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] p-10 md:p-12 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[100px] -z-10 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-emerald-100/50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm border border-emerald-100">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none">สำหรับผู้รับการประเมิน</h2>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2 block">Evaluatee Guidelines</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">1</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">เตรียมหลักฐานอย่างรอบคอบ</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    อัปโหลดเอกสาร (PDF) หรือรูปภาพ สำหรับตัวชี้วัดที่กำหนดว่า <span className="text-emerald-600 font-bold">"ต้องมีหลักฐานแนบ"</span> 
                    (ขนาดไม่เกิน 10MB ต่อชิ้น) ข้อควรระวัง: ไม่สามารถแก้ไขไฟล์ได้หลังส่งแล้ว
                  </p>
               </div>
            </div>
            
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">2</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">ส่งประเมินตรงเวลา</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    ดำเนินการส่งข้อมูลตามกำหนดเวลาที่ระบบแสดงไว้ หากไม่ส่งประเมินจะถูกคิดคะแนนจากผู้ประเมินตามหลักฐานที่มีอยู่เท่านั้น
                  </p>
               </div>
            </div>
            
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">3</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">การประกาศผลคะแนน</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    คุณจะสามารถดูผลคะแนนรวมและข้อเสนอแนะ หลังจากคณะกรรมการทุกคน ทำการประเมินคุณเสร็จสิ้นแล้วเท่านั้น
                  </p>
               </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center text-sm font-bold text-gray-500">
             <AlertCircle className="w-5 h-5 mr-3 text-emerald-500 flex-shrink-0" />
             หากมีข้อสงสัยเรื่องการส่งหลักฐาน กรุณาติดต่อหน่วยงานต้นสังกัด
          </div>
        </div>

        {/* For Evaluator */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] p-10 md:p-12 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-10 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-blue-100/50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm border border-blue-100">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight leading-none">สำหรับผู้ประเมิน</h2>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2 block">Evaluator Guidelines</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">1</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">พิจารณาตามความเป็นจริง</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    ตรวจสอบหลักฐานทั้งหมดของผู้รับการประเมิน ก่อนให้คะแนนและใช้หลักเกณฑ์ที่ <span className="text-blue-600 font-bold">เที่ยงธรรม โปร่งใส</span> ที่สุดในการตัดสินเกรด
                  </p>
               </div>
            </div>
            
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">2</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">มาตรฐานการให้คะแนน</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    ใช้มาตรวัดแบบ <strong>1-4</strong> สำหรับทักษะทั่วไป และระบบ <strong>ผ่าน/ไม่ผ่าน</strong> 
                    สำหรับเกณฑ์มาตรฐานขั้นพื้นฐาน
                  </p>
               </div>
            </div>
            
            <div className="flex items-start">
               <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold flex items-center justify-center mr-4 flex-shrink-0 text-sm">3</div>
               <div>
                  <h4 className="text-gray-800 font-bold text-lg mb-1">ความเด็ดขาดของผลประเมิน</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    เมื่อคุณยืนยันการให้คะแนนให้ใครแล้ว <strong className="text-red-500">จะไม่สามารถย้อนกลับมาแก้ไขได้อีก</strong> กรุณาตรวจสอบให้ถี่ถ้วน
                  </p>
               </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center text-sm font-bold text-gray-500">
             <ShieldAlert className="w-5 h-5 mr-3 text-blue-500 flex-shrink-0" />
             กรุณาบริหารเวลาประเมินให้ทุกคนภายในระยะเวลาที่กำหนด
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guidelines;
