import React from 'react';
import { Wrench, Car, Search, History, BookOpen, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  activeTab: 'diagnose' | 'obd_library' | 'history' | 'guide';
  setActiveTab: (tab: 'diagnose' | 'obd_library' | 'history' | 'guide') => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, historyCount }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-xl w-full">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* Branding & Logo */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#EB0A1E] flex items-center justify-center shadow-md shadow-red-900/40 shrink-0">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                  TOYOTA <span className="text-[#EB0A1E]">AutoDoctor</span>
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-bold bg-slate-800 text-red-400 rounded-md border border-red-900/40">
                  THAI DTC v2.6
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium line-clamp-1">
                ระบบวิเคราะห์อาการเสียและรหัส OBD-2 สำหรับรถยนต์ Toyota
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/50">
            <Car className="w-4 h-4 text-emerald-400" />
            <span>รองรับ Toyota ปี 1980 - 2026</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 mt-3 sm:mt-4 overflow-x-auto no-scrollbar border-t border-slate-800/80 pt-2">
          <button
            onClick={() => setActiveTab('diagnose')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[42px] ${
              activeTab === 'diagnose'
                ? 'bg-[#EB0A1E] text-white shadow-md shadow-red-900/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>วิเคราะห์อาการ</span>
          </button>

          <button
            onClick={() => setActiveTab('obd_library')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[42px] ${
              activeTab === 'obd_library'
                ? 'bg-[#EB0A1E] text-white shadow-md shadow-red-900/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>ค้นหารหัส OBD-2</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[42px] relative ${
              activeTab === 'history'
                ? 'bg-[#EB0A1E] text-white shadow-md shadow-red-900/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>ประวัติการตรวจ</span>
            {historyCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-white text-[#EB0A1E] rounded-full">
                {historyCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[42px] ${
              activeTab === 'guide'
                ? 'bg-[#EB0A1E] text-white shadow-md shadow-red-900/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>คู่มือดูแลรถ</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
