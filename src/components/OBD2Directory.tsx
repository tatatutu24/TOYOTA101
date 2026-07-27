import React, { useState } from 'react';
import { OBD2_CODES, OBD2CodeInfo } from '../data/toyotaModels';
import { Search, Cpu, AlertTriangle, CheckCircle2, ShieldAlert, ChevronRight, Wrench, ArrowRight } from 'lucide-react';

interface OBD2DirectoryProps {
  onSelectCodeForScan: (code: string) => void;
}

export const OBD2Directory: React.FC<OBD2DirectoryProps> = ({ onSelectCodeForScan }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCodeDetail, setSelectedCodeDetail] = useState<OBD2CodeInfo | null>(null);

  const codesList = Object.values(OBD2_CODES);

  const filteredCodes = codesList.filter((item) => {
    const matchesSearch =
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.titleTh.includes(searchTerm) ||
      item.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.possibleCausesTh.some((c) => c.includes(searchTerm));

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'engine', label: 'เครื่องยนต์' },
    { id: 'emissions', label: 'ระบบมลพิษ / O2 / EGR' },
    { id: 'transmission', label: 'ระบบเกียร์' },
    { id: 'hybrid', label: 'ระบบไฮบริด' },
  ];

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Title Card */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#EB0A1E]" />
            <h2 className="text-lg sm:text-xl font-black">คลังค้นหารหัส OBD-2 (Toyota DTC Library)</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            รหัสวิเคราะห์ขัดข้องมาตรฐานสำหรับ Toyota พร้อมวิธีแก้ไขและราคาประเมิน
          </p>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1.5 bg-slate-800 text-amber-400 rounded-xl border border-slate-700/80 shrink-0">
          มีในคลัง 10+ รหัสหลัก
        </span>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหารหัส OBD-2 เช่น P0300, P0171, P0420, หรือพิมพ์คีย์เวิร์ด 'สั่น', 'แอร์'..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#EB0A1E]"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all min-h-[36px] ${
                selectedCategory === cat.id
                  ? 'bg-[#EB0A1E] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* OBD Code Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredCodes.map((codeInfo) => (
          <div
            key={codeInfo.code}
            className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-lg font-black font-mono text-[#EB0A1E] bg-red-50 px-2.5 py-0.5 rounded-lg border border-red-100">
                  {codeInfo.code}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                  {codeInfo.severityTh}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 leading-snug">{codeInfo.titleTh}</h3>
              <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                {codeInfo.descriptionTh}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                ค่าซ่อมประเมิน: {codeInfo.estimatedCostThb.min.toLocaleString()} - {codeInfo.estimatedCostThb.max.toLocaleString()} บ.
              </span>
              <button
                onClick={() => onSelectCodeForScan(codeInfo.code)}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
              >
                <span>วิเคราะห์ด้วยโค้ดนี้</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {filteredCodes.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-200">
            ไม่พบรหัส OBD-2 ที่ค้นหา ลองค้นด้วยรหัสภาษาอังกฤษ เช่น P0300
          </div>
        )}
      </div>
    </div>
  );
};
