import React from 'react';
import { BookOpen, PhoneCall, CheckSquare, ShieldCheck, AlertCircle, Wrench, Clock, Shield } from 'lucide-react';

export const MaintenanceGuide: React.FC = () => {
  const serviceIntervals = [
    {
      km: '10,000 กม. / 6 เดือน',
      items: [
        'เปลี่ยนน้ำมันเครื่องเกรดสังเคราะห์แท้ + กรองน้ำมันเครื่อง',
        'สลับยาง + ถ่วงล้อ 4 ล้อ',
        'ตรวจเช็กระดับน้ำหล่อเย็น น้ำมันเบรก น้ำฉีดกระจก',
        'เป่าทำความสะอาดกรองอากาศ และกรองแอร์',
      ],
      estimatedCost: '1,500 - 2,500 บาท',
    },
    {
      km: '40,000 กม. / 2 ปี',
      items: [
        'เปลี่ยนน้ำมันเกียร์ออโต้ / CVT (Toyota Genuine ATF / CVT Fluid)',
        'เปลี่ยนน้ำมันเฟืองท้ายและเกียร์ฝาก (สำหรับรถขับเคลื่อน 4 ล้อ/กระบะ/Fortuner)',
        'เปลี่ยนน้ำมันเบรก Dot 3/Dot 4 ทั้งระบบ',
        'เปลี่ยนกรองอากาศเครื่องยนต์ และกรองแอร์ห้องโดยสาร',
        'เปลี่ยนกรองน้ำมันเชื้อเพลิง (ดีเซลโซล่า / เบนซิน)',
      ],
      estimatedCost: '3,800 - 6,500 บาท',
    },
    {
      km: '80,000 กม. / 4 ปี',
      items: [
        'เปลี่ยนน้ำยาคูลแลนท์หม้อน้ำ (Toyota Super Long Life Coolant)',
        'เปลี่ยนสายพานหน้าเครื่อง และลูกรอกตั้งสายพาน',
        'เปลี่ยนผ้าเบรกคู่หน้า/คู่หลัง และเจียร์จานเบรก',
        'ตรวจเช็กสภาพโช๊คอัพ ยางแท่นเครื่อง และลูกหมากช่วงล่าง',
      ],
      estimatedCost: '5,500 - 9,500 บาท',
    },
    {
      km: '100,000 กม. / 5 ปี',
      items: [
        'เปลี่ยนหัวเทียนอิริเดียม (Iridium Spark Plugs 4-6 หัว)',
        'ล้างคอไอดี และวาล์ว EGR (สำหรับเครื่องดีเซล Vigo, Revo, Fortuner)',
        'ล้างลิ้นปีกผีเสื้อ + Re-learn รอบเดินเบา',
        'ตรวจเช็กกำลังอัดห้องเผาไหม้ และวาล์วปรับตั้งองศา',
      ],
      estimatedCost: '4,500 - 8,000 บาท',
    },
  ];

  const emergencyContacts = [
    { name: 'ศูนย์บริการลูกค้า Toyota Call Center', phone: '1486', note: 'บริการช่วยเหลือฉุกเฉิน 24 ชม.' },
    { name: 'ตำรวจทางหลวง (Highway Patrol)', phone: '1193', note: 'อุบัติเหตุและเหตุฉุกเฉินทางหลวง' },
    { name: 'ศูนย์รับแจ้งเหตุฉุกเฉินทางรถยนต์', phone: '1669', note: 'กู้ชีพและแพทย์ฉุกเฉินทั่วประเทศ' },
    { name: 'จราจรสายด่วน (Traffic Hotline)', phone: '1197', note: 'รายงานสภาพการจราจรและรถเสีย' },
  ];

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#EB0A1E]" />
          <h2 className="text-lg sm:text-xl font-black">คู่มือตารางการบำรุงรักษารถยนต์ Toyota</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          ตารางเปลี่ยนถ่ายอะไหล่ตามระยะทาง และเบอร์โทรสายด่วนฉุกเฉินสำหรับผู้ใช้รถ Toyota
        </p>
      </div>

      {/* Emergency Contacts Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-[#EB0A1E]" />
          เบอร์โทรสายด่วนฉุกเฉิน (Emergency Hotlines):
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyContacts.map((contact) => (
            <a
              key={contact.phone}
              href={`tel:${contact.phone}`}
              className="p-3.5 bg-slate-50 border border-slate-200 hover:border-red-300 hover:bg-red-50/50 rounded-xl transition-all flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-xs text-slate-900">{contact.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{contact.note}</div>
              </div>
              <span className="text-sm font-black font-mono text-[#EB0A1E] bg-white px-2.5 py-1 rounded-lg border border-red-100 shadow-sm">
                📞 {contact.phone}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Service Schedule Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Wrench className="w-4 h-4 text-[#EB0A1E]" />
          ตารางเช็กระยะบำรุงรักษา Toyota (Service Maintenance Table):
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {serviceIntervals.map((schedule) => (
            <div key={schedule.km} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2 mb-2">
                <span className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#EB0A1E]" />
                  ระยะทาง: {schedule.km}
                </span>
                <span className="text-xs font-bold text-[#EB0A1E] bg-red-50 px-2.5 py-0.5 rounded-lg border border-red-100">
                  ประมาณ {schedule.estimatedCost}
                </span>
              </div>

              <ul className="space-y-1.5">
                {schedule.items.map((item, idx) => (
                  <li key={idx} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EB0A1E] shrink-0 mt-1.5"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
