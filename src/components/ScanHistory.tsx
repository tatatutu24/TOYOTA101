import React from 'react';
import { DiagnosticResult } from '../data/toyotaModels';
import { History, Trash2, ChevronRight, Calendar, Wrench, Clock, FileText } from 'lucide-react';

interface ScanHistoryProps {
  historyList: DiagnosticResult[];
  onSelectReport: (report: DiagnosticResult) => void;
  onClearHistory: () => void;
  onDeleteReport: (id: string) => void;
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({
  historyList,
  onSelectReport,
  onClearHistory,
  onDeleteReport,
}) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#EB0A1E]" />
            <h2 className="text-lg sm:text-xl font-black">ประวัติการวิเคราะห์อาการ (Scan History)</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            รายงานวิเคราะห์ที่ถูกบันทึกไว้ในอุปกรณ์นี้ ({historyList.length} รายการ)
          </p>
        </div>

        {historyList.length > 0 && (
          <button
            onClick={onClearHistory}
            className="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 text-red-300 rounded-xl text-xs font-semibold flex items-center gap-1 border border-red-800/60"
          >
            <Trash2 className="w-3.5 h-3.5" /> ลบทั้งหมด
          </button>
        )}
      </div>

      {/* History Items List */}
      {historyList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center text-slate-500">
          <History className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="font-bold text-sm text-slate-700">ยังไม่มีประวัติการวิเคราะห์</p>
          <p className="text-xs text-slate-400 mt-1">
            เมื่อทำการวิเคราะห์อาการรถแล้วกด "บันทึกรายงานนี้" รายงานจะปรากฏที่นี่
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {historyList.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold font-mono text-slate-400">#{item.id}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                    {item.timestamp}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      item.severity === 'critical'
                        ? 'bg-red-100 text-red-800'
                        : item.severity === 'warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {item.severityTitleTh.split(' ')[0]} {item.severityTitleTh.split(' ')[1]}
                  </span>
                </div>

                <h3 className="font-black text-slate-900 text-base mt-1">
                  Toyota {item.model} ({item.year})
                </h3>

                <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                  อาการ: "{item.symptomSummary}"
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onSelectReport(item)}
                  className="px-4 py-2 bg-[#EB0A1E] hover:bg-[#c80819] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm transition-all active:scale-95 min-h-[38px]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>ดูรายงาน</span>
                </button>

                <button
                  onClick={() => onDeleteReport(item.id)}
                  className="p-2 bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-xl text-xs font-bold transition-all min-h-[38px] min-w-[38px] flex items-center justify-center"
                  title="ลบรายการนี้"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
