import React, { useState } from 'react';
import { DiagnosticResult } from '../data/toyotaModels';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Clock,
  Car,
  Wrench,
  DollarSign,
  Copy,
  Check,
  BookmarkPlus,
  Printer,
  RotateCcw,
  ShieldAlert,
  Share2,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';

interface DiagnosticReportCardProps {
  report: DiagnosticResult;
  onSaveToHistory: (report: DiagnosticResult) => void;
  isSaved: boolean;
  onReset: () => void;
}

export const DiagnosticReportCard: React.FC<DiagnosticReportCardProps> = ({
  report,
  onSaveToHistory,
  isSaved,
  onReset,
}) => {
  const [copiedMechanicNote, setCopiedMechanicNote] = useState(false);
  const [copiedFullReport, setCopiedFullReport] = useState(false);

  // Severity styling configuration
  const getSeverityBadge = () => {
    switch (report.severity) {
      case 'critical':
        return {
          bg: 'bg-red-500',
          border: 'border-red-600',
          cardBg: 'bg-red-900/10 border-red-500/40 text-red-950',
          badgeText: '🔴 อันตรายมาก (ควรหยุดรถตรวจเช็กทันที)',
          icon: <ShieldAlert className="w-6 h-6 text-red-600 shrink-0" />,
        };
      case 'warning':
        return {
          bg: 'bg-amber-500',
          border: 'border-amber-600',
          cardBg: 'bg-amber-900/10 border-amber-500/40 text-amber-950',
          badgeText: '🟡 ควรนำเข้าตรวจเช็ก (ไม่ควรอั้นไว้นาน)',
          icon: <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />,
        };
      case 'safe':
      default:
        return {
          bg: 'bg-emerald-500',
          border: 'border-emerald-600',
          cardBg: 'bg-emerald-900/10 border-emerald-500/40 text-emerald-950',
          badgeText: '🟢 เฝ้าระวัง / ขับขี่ปกติได้',
          icon: <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />,
        };
    }
  };

  const severityStyle = getSeverityBadge();

  // Copy mechanic advice text
  const handleCopyMechanicNote = () => {
    const textToCopy = `[รายงานอาการเสีย Toyota AutoDoctor]\nรถรุ่น: Toyota ${report.model} (${report.year})\nรหัส OBD-2: ${report.obdCodeEntered || 'ไม่มี'}\nอาการสแกน: ${report.symptomSummary}\nคำสั่งเช็ก: ${report.mechanicAdviceTh}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedMechanicNote(true);
    setTimeout(() => setCopiedMechanicNote(false), 2500);
  };

  // Copy full summary report
  const handleCopyFullReport = () => {
    const textToCopy = `=== รายงานวิเคราะห์อาการเสีย Toyota AutoDoctor ===
วิเคราะห์เมื่อ: ${report.timestamp}
รหัสใบตรวจ: ${report.id}
รุ่นรถ: Toyota ${report.model} (${report.year})
รหัส OBD-2: ${report.obdCodeEntered || 'ไม่มี'}
ระดับความรุนแรง: ${report.severityTitleTh}

[สาเหตุที่เป็นไปได้]
${report.primaryCausesTh.map((c, i) => `${i + 1}. ${c}`).join('\n')}

[อะไหล่ที่เกี่ยวข้อง]
${report.affectedPartsTh.join(', ')}

[คำแนะนำการแก้ไข]
${report.solutionsTh.map((s, i) => `${i + 1}. ${s}`).join('\n')}

[ประมาณการค่าซ่อม]
${report.estimatedCostThb.min.toLocaleString()} - ${report.estimatedCostThb.max.toLocaleString()} บาท

[สำหรับแจ้งช่าง]
${report.mechanicAdviceTh}`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedFullReport(true);
    setTimeout(() => setCopiedFullReport(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Step 3: Analysis Summary Header Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#EB0A1E] flex items-center justify-center shrink-0 shadow-lg shadow-red-900/50">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-red-400 uppercase tracking-widest bg-red-950/80 px-2 py-0.5 rounded border border-red-900/50">
                  DIAGNOSTIC REPORT
                </span>
                <span className="text-xs text-slate-400 font-mono">ID: {report.id}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Toyota {report.model} ({report.year})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800 px-3 py-2 rounded-xl border border-slate-700/60 shrink-0">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>วิเคราะห์เมื่อ: <strong className="text-white">{report.timestamp}</strong></span>
          </div>
        </div>

        {/* Input Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
          <div>
            <span className="text-slate-400">อาการเสียที่ป้อนสแกน:</span>
            <p className="font-semibold text-slate-100 mt-0.5 line-clamp-2">
              "{report.symptomSummary}"
            </p>
          </div>
          <div>
            <span className="text-slate-400">รหัส OBD-2 (DTC):</span>
            <p className="font-bold font-mono text-amber-400 text-sm mt-0.5">
              {report.obdCodeEntered ? report.obdCodeEntered : 'ไม่มี (วิเคราะห์จากคีย์เวิร์ดอาการ)'}
            </p>
          </div>
        </div>
      </div>

      {/* Step 4: Diagnostic Result Output Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/90 p-5 sm:p-6 space-y-6">
        {/* Severity Banner Badge */}
        <div className={`p-4 rounded-xl border flex items-start gap-3 ${severityStyle.cardBg}`}>
          {severityStyle.icon}
          <div className="flex-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="font-bold text-base sm:text-lg">{report.severityTitleTh}</h3>
              <span className="text-xs font-bold px-2.5 py-1 bg-white/90 rounded-md shadow-sm border border-slate-200">
                นำรถเข้าซ่อม: {report.urgencyDaysTh}
              </span>
            </div>
            <p className="text-xs sm:text-sm mt-1 opacity-90 leading-relaxed">
              {report.severityDescriptionTh}
            </p>
          </div>
        </div>

        {/* Primary Causes & Solutions Grid for Widescreen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Primary Causes Section */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#EB0A1E]" />
              สาเหตุที่เป็นไปได้ (Primary Causes):
            </h3>
            <ul className="space-y-2">
              {report.primaryCausesTh.map((cause, idx) => (
                <li key={idx} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm text-slate-800 font-medium flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Solutions */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#EB0A1E]" />
              คำแนะนำในการแก้ไข (Recommended Solutions):
            </h3>
            <div className="space-y-2">
              {report.solutionsTh.map((sol, idx) => (
                <div key={idx} className="p-3 bg-emerald-50/60 border border-emerald-100 rounded-xl text-xs sm:text-sm text-emerald-950 font-medium flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{sol}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost & DIY Feasibility Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Estimated Repair Cost */}
          <div className="p-4 bg-slate-900 text-white rounded-xl shadow-sm border border-slate-800">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">
              ประมาณการค่าซ่อม (Estimated Cost Range):
            </span>
            <div className="text-2xl font-black text-[#EB0A1E] flex items-baseline gap-1">
              <span>{report.estimatedCostThb.min.toLocaleString()}</span>
              <span>-</span>
              <span>{report.estimatedCostThb.max.toLocaleString()}</span>
              <span className="text-sm font-normal text-white ml-1">บาท (THB)</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              *{report.estimatedCostThb.note || 'ประมาณการค่าอะไหล่แท้/เทียบ และค่าแรงเปลี่ยนเฉพาะจุด'}
            </p>
          </div>

          {/* DIY Assessment */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                การซ่อมด้วยตัวเอง (DIY Assessment):
              </span>
              <div className="text-base font-bold text-slate-900">
                {report.diyFeasibilityTh}
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              หากไม่มีเครื่องมือเฉพาะทาง แนะนำให้นำรถเข้าอู่ซ่อมหรือศูนย์บริการ Toyota
            </p>
          </div>
        </div>

        {/* Toyota Specific Model Tips */}
        {report.toyotaModelTipsTh && (
          <div className="p-4 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900">
            <div className="font-bold text-amber-950 flex items-center gap-1.5 mb-1">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              เกร็ดความรู้เฉพาะรุ่น Toyota {report.model}:
            </div>
            <p className="leading-relaxed">{report.toyotaModelTipsTh}</p>
          </div>
        )}

        {/* Copy for Mechanic Note Box */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-[#EB0A1E]" />
              ข้อความสรุปสั้นๆ สำหรับคัดลอกส่งให้ช่างซ่อม (Line/SMS):
            </span>
            <button
              onClick={handleCopyMechanicNote}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
            >
              {copiedMechanicNote ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> คัดลอกเรียบร้อย!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> คัดลอกข้อความ
                </>
              )}
            </button>
          </div>
          <p className="text-xs font-mono bg-white p-3 rounded-lg border border-slate-200 text-slate-800 select-all leading-relaxed">
            "{report.mechanicAdviceTh}"
          </p>
        </div>

        {/* Action Buttons Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 justify-between items-center">
          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
            <button
              onClick={() => onSaveToHistory(report)}
              disabled={isSaved}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all min-h-[44px] ${
                isSaved
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm active:scale-95'
              }`}
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>{isSaved ? 'บันทึกในประวัติแล้ว' : 'บันทึกรายงานนี้'}</span>
            </button>

            <button
              onClick={handleCopyFullReport}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all min-h-[44px] active:scale-95"
            >
              {copiedFullReport ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" /> คัดลอกรายงานแล้ว!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-slate-600" /> คัดลอกรายงานสรุป
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all min-h-[44px] hidden sm:flex"
            >
              <Printer className="w-4 h-4 text-slate-600" /> พิมพ์
            </button>
          </div>

          <button
            onClick={onReset}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#EB0A1E] hover:bg-[#c80819] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-red-500/20 min-h-[44px] active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>วิเคราะห์อาการคันใหม่</span>
          </button>
        </div>
      </div>
    </div>
  );
};
