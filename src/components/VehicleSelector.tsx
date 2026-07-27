import React, { useState } from 'react';
import { TOYOTA_MODELS, ToyotaModel } from '../data/toyotaModels';
import { Car, Calendar, Search, Filter, CheckCircle2, ChevronRight, Info } from 'lucide-react';

interface VehicleSelectorProps {
  selectedModel: ToyotaModel;
  setSelectedModel: (model: ToyotaModel) => void;
  selectedYear: number;
  setSelectedYear: (year: number) => void;
  onNextStep: () => void;
}

export const VehicleSelector: React.FC<VehicleSelectorProps> = ({
  selectedModel,
  setSelectedModel,
  selectedYear,
  setSelectedYear,
  onNextStep,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Years array 2026 down to 1980
  const years = Array.from({ length: 2026 - 1980 + 1 }, (_, i) => 2026 - i);

  // Filter models
  const filteredModels = TOYOTA_MODELS.filter((model) => {
    const matchesSearch =
      model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      model.nameTh.includes(searchTerm) ||
      model.popularEngines.some((e) => e.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = activeCategory === 'all' || model.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'ทั้งหมด (30+ รุ่น)' },
    { id: 'pickup', label: 'กระบะ / PPV (Revo/Vigo/Fortuner)' },
    { id: 'sedan', label: 'ซีดาน / เก๋ง (Altis/Camry/Vios)' },
    { id: 'suv', label: 'เอสยูวี (Cross/RAV4/Land Cruiser)' },
    { id: 'mpv', label: 'รถตู้ / MPV (Alphard/Commuter/Wish)' },
    { id: 'sports', label: 'รถสปอร์ต (Supra/AE86/Celica)' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-6 transition-all">
      {/* Step Header Badge */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            1
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              เลือกรุ่นรถและปี ค.ศ. Toyota
            </h2>
            <p className="text-xs text-slate-500">ระบุรุ่นและปีของรถเพื่อประเมินจุดอ่อนเฉพาะรุ่น</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-[#EB0A1E] rounded-md border border-red-100">
          ขั้นตอนที่ 1 / 2
        </span>
      </div>

      <div className="space-y-4">
        {/* Year Selector Dropdown & Quick Year Buttons */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#EB0A1E]" />
              ปี ค.ศ. ของรถยนต์ (Year):
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#EB0A1E] min-h-[44px]"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  ปี ค.ศ. {yr} (พ.ศ. {yr + 543})
                </option>
              ))}
            </select>
          </div>

          {/* Quick Year Selection Buttons */}
          <div>
            <span className="text-[11px] font-medium text-slate-500 mb-1.5 block">เลือกล่าสุดด่วน:</span>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {[2026, 2024, 2022, 2020, 2018, 2015, 2010, 2005].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all min-h-[36px] ${
                    selectedYear === yr
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Summary Box */}
          <div className="mt-3 p-3 bg-red-50/60 rounded-xl border border-red-100 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-red-800 font-medium">รถยนต์ที่เลือกไว้:</div>
              <div className="text-sm font-black text-slate-900 mt-0.5">
                Toyota {selectedModel.name} ({selectedYear})
              </div>
            </div>
            <div className="text-[11px] text-slate-600 flex items-center gap-1 hidden sm:flex">
              <Car className="w-3.5 h-3.5 text-[#EB0A1E]" />
              เครื่องยนต์: {selectedModel.popularEngines.slice(0, 2).join(', ')}
            </div>
          </div>
        </div>

        {/* Model Selector Area */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Search Input */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="พิมพ์ชื่อรุ่น เช่น Hilux Revo, Altis, Camry, Cross, Supra..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#EB0A1E] min-h-[44px]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold px-1.5 py-0.5 rounded bg-slate-100"
                >
                  ล้าง
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all min-h-[34px] ${
                    activeCategory === cat.id
                      ? 'bg-[#EB0A1E] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Model Grid Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {filteredModels.map((model) => {
                const isSelected = selectedModel.id === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    className={`p-3 rounded-xl text-left border transition-all flex items-center justify-between min-h-[58px] ${
                      isSelected
                        ? 'bg-slate-900 border-[#EB0A1E] text-white shadow-md shadow-slate-900/20'
                        : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/80 text-slate-900'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm flex items-center gap-1.5">
                        <span>{model.name}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-normal ${
                            isSelected ? 'bg-red-900/60 text-red-200' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {model.startYear}-{model.endYear}
                        </span>
                      </div>
                      <div className={`text-xs mt-0.5 line-clamp-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {model.nameTh}
                      </div>
                    </div>

                    {isSelected ? (
                      <CheckCircle2 className="w-5 h-5 text-[#EB0A1E] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
                    )}
                  </button>
                );
              })}

              {filteredModels.length === 0 && (
                <div className="col-span-full py-8 text-center text-slate-400 text-xs bg-slate-50 rounded-xl">
                  ไม่พบรุ่นรถที่ค้นหา ลองเปลี่ยนคำค้นหาหรือหมวดหมู่
                </div>
              )}
            </div>
          </div>

          {/* Model Specific Quirk Tip */}
          {selectedModel.commonQuirksTh && (
            <div className="mt-3 p-2.5 bg-amber-50 border border-amber-200/70 rounded-xl flex items-start gap-2 text-xs text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">ข้อมูลเฉพาะรุ่น {selectedModel.name}: </span>
                {selectedModel.commonQuirksTh}
              </div>
            </div>
          )}

          {/* Continue Button */}
          <button
            type="button"
            onClick={onNextStep}
            className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.99]"
          >
            <span>ถัดไป: ระบุอาการรถและรหัส OBD-2</span>
            <ChevronRight className="w-4 h-4 text-[#EB0A1E]" />
          </button>
        </div>
      </div>
    </div>
  );
};
