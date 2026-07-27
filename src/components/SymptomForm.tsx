import React, { useState } from 'react';
import { ToyotaModel } from '../data/toyotaModels';
import {
  Wrench,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Zap,
  Activity,
  CheckCircle,
  Cpu,
  CornerDownRight,
} from 'lucide-react';

interface SymptomFormProps {
  selectedModel: ToyotaModel;
  selectedYear: number;
  symptomText: string;
  setSymptomText: (text: string) => void;
  obdCodeInput: string;
  setObdCodeInput: (code: string) => void;
  onAnalyze: (useAiServer: boolean) => void;
  isAnalyzing: boolean;
  scanStepText: string;
  onBackToStep1: () => void;
  hasAiCapability: boolean;
}

export const SymptomForm: React.FC<SymptomFormProps> = ({
  selectedModel,
  selectedYear,
  symptomText,
  setSymptomText,
  obdCodeInput,
  setObdCodeInput,
  onAnalyze,
  isAnalyzing,
  scanStepText,
  onBackToStep1,
  hasAiCapability,
}) => {
  const [useAi, setUseAi] = useState<boolean>(hasAiCapability);

  React.useEffect(() => {
    setUseAi(hasAiCapability);
  }, [hasAiCapability]);

  // Quick symptom badges
  const quickBadges = [
    { label: 'เครื่องสั่น / สะดุด', icon: '🚗' },
    { label: 'แอร์ไม่เย็น / มีแต่ลม', icon: '❄️' },
    { label: 'เสียงดังเวลาเบรก', icon: '🛑' },
    { label: 'สตาร์ทติดยาก', icon: '🔑' },
    { label: 'ไฟเครื่องโชว์', icon: '⚠️' },
    { label: 'น้ำมันเครื่องหยด', icon: '💧' },
    { label: 'เกียร์กระตุก / วืด', icon: '⚙️' },
    { label: 'ความร้อนขึ้นสูง', icon: '🌡️' },
    { label: 'พวงมาลัยสั่นสะท้าน', icon: '🎯' },
    { label: 'ควันขาว / ควันดำ', icon: '💨' },
    { label: 'ไฟไฮบริดโชว์', icon: '🔋' },
    { label: 'รอบเบาดับ', icon: '📉' },
  ];

  // Quick OBD-2 DTC insert buttons
  const quickOBDCodes = [
    { code: 'P0300', desc: 'Misfire หลายสูบ' },
    { code: 'P0171', desc: 'ส่วนผสมบางเกินไป' },
    { code: 'P0420', desc: 'แคตตาไลติกเสื่อม' },
    { code: 'P0135', desc: 'O2 Sensor' },
    { code: 'P0700', desc: 'เกียร์ขัดข้อง' },
    { code: 'P0505', desc: 'วาล์วรอบเดินเบา' },
    { code: 'P0400', desc: 'EGR ตัน' },
    { code: 'P0A80', desc: 'แบตไฮบริด' },
    { code: 'P0011', desc: 'VVT-i' },
    { code: 'P1229', desc: 'ปั๊มดีเซล SCV' },
  ];

  const handleAddBadge = (label: string) => {
    if (!symptomText.includes(label)) {
      setSymptomText(symptomText ? `${symptomText}, ${label}` : label);
    }
  };

  const handleInsertCode = (code: string) => {
    setObdCodeInput(code);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 transition-all">
      {/* Header Step Badge */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            2
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              ระบุอาการเสีย หรือ รหัส OBD-2 (DTC)
            </h2>
            <p className="text-xs text-slate-500">
              สำหรับ: <span className="font-semibold text-slate-800">Toyota {selectedModel.name} ({selectedYear})</span>{' '}
              <button
                type="button"
                onClick={onBackToStep1}
                className="text-[#EB0A1E] underline hover:text-red-700 ml-1 text-xs font-semibold"
              >
                (เปลี่ยนรุ่น)
              </button>
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-[#EB0A1E] rounded-md border border-red-100">
          ขั้นตอนที่ 2 / 2
        </span>
      </div>

      <div className="space-y-5">
        {/* Quick Symptom Tag Badges */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#EB0A1E]" />
              กดเลือกอาการยอดนิยม (Quick Symptom Badges):
            </label>
            <span className="text-[11px] text-slate-400">คลิกเพื่อเพิ่มอาการลงในช่องข้อความ</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {quickBadges.map((badge) => {
              const isSelected = symptomText.includes(badge.label);
              return (
                <button
                  key={badge.label}
                  type="button"
                  onClick={() => handleAddBadge(badge.label)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 min-h-[42px] active:scale-95 ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-800'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/60'
                  }`}
                >
                  <span>{badge.icon}</span>
                  <span>{badge.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Textarea for symptom detail */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              อธิบายรายละเอียดอาการเสีย (Symptom Detail):
            </label>
            {symptomText && (
              <button
                type="button"
                onClick={() => setSymptomText('')}
                className="text-xs text-slate-400 hover:text-red-600 flex items-center gap-1 font-medium"
              >
                <RotateCcw className="w-3 h-3" /> ล้างข้อความ
              </button>
            )}
          </div>
          <textarea
            rows={3}
            placeholder="เช่น เวลาจอดติดไฟแดงเข้าเกียร์ D เครื่องยนต์มีอาการสั่นสะดุด แต่พอกดคันเร่งวิ่งได้ปกติ หรือ มีเสียงดังเอี๊ยดเวลาเหยียบเบรก..."
            value={symptomText}
            onChange={(e) => setSymptomText(e.target.value)}
            className="w-full p-3 bg-white border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#EB0A1E] shadow-sm text-slate-900"
          />
        </div>

        {/* OBD-2 Code Field & Quick Code Insert */}
        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#EB0A1E]" />
              รหัส OBD-2 (DTC Code) - ไม่บังคับใส่:
            </label>
            <span className="text-[11px] text-slate-500">เช่น P0300, P0171, P0420, P0700</span>
          </div>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="ป้อนรหัส OBD-2 เช่น P0300"
              value={obdCodeInput}
              onChange={(e) => setObdCodeInput(e.target.value.toUpperCase())}
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-bold tracking-wide uppercase text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EB0A1E] min-h-[48px]"
            />
            {obdCodeInput && (
              <button
                type="button"
                onClick={() => setObdCodeInput('')}
                className="px-3 py-2 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-xl text-xs font-bold"
              >
                ล้าง
              </button>
            )}
          </div>

          {/* Quick Insert OBD buttons */}
          <div>
            <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
              คลิกเพื่อใส่รหัส OBD-2 ยอดฮิต:
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto">
              {quickOBDCodes.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleInsertCode(item.code)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all min-h-[32px] ${
                    obdCodeInput === item.code
                      ? 'bg-[#EB0A1E] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-mono text-xs">{item.code}</span>
                  <span className="text-[10px] opacity-80 ml-1 font-normal">({item.desc})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gemini AI Engine Feature Card */}
        <div className={`p-3.5 rounded-xl border transition-all ${
          hasAiCapability
            ? 'bg-gradient-to-r from-red-50/80 via-white to-slate-50 border-red-200 shadow-sm'
            : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className={`p-1.5 rounded-lg ${hasAiCapability ? 'bg-red-100 text-[#EB0A1E]' : 'bg-slate-200 text-slate-600'}`}>
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    เปิดใช้นวัตกรรมวิเคราะห์ Gemini AI (Toyota Master AI)
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    hasAiCapability
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {hasAiCapability ? '🟢 พร้อมใช้งาน' : '🟡 โหมด Offline Rule-Engine'}
                  </span>
                </div>
                {!hasAiCapability && (
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    💡 เปิดใช้งาน AI ใน VS Code: กำหนด <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-800 font-mono text-[10px]">GEMINI_API_KEY</code> ในไฟล์ <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-800 font-mono text-[10px]">.env</code> แล้วรัน <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-800 font-mono text-[10px]">npm run dev</code>
                  </p>
                )}
              </div>
            </div>

            {hasAiCapability ? (
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={useAi}
                  onChange={(e) => setUseAi(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#EB0A1E]"></div>
              </label>
            ) : (
              <span className="text-[11px] font-semibold text-slate-500 bg-slate-200 px-2 py-1 rounded-lg">
                ใช้ระบบวิเคราะห์ภายใน
              </span>
            )}
          </div>
        </div>

        {/* Action Submit Button */}
        <div className="pt-2">
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={() => onAnalyze(useAi)}
            className="w-full bg-[#EB0A1E] hover:bg-[#c80819] text-white font-black text-base py-4 px-6 rounded-xl shadow-lg shadow-red-500/25 transition-all flex items-center justify-center gap-2.5 min-h-[52px] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 animate-spin text-white" />
                <span className="animate-pulse">{scanStepText || 'กำลังประมวลผลการวิเคราะห์...'}</span>
              </div>
            ) : (
              <>
                <Wrench className="w-5 h-5" />
                <span>วิเคราะห์อาการรถ (Start Diagnostic)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
