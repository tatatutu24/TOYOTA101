import React, { useState, useEffect } from 'react';
import { TOYOTA_MODELS, ToyotaModel, DiagnosticResult, runDiagnosticEngine } from './data/toyotaModels';
import { Header } from './components/Header';
import { VehicleSelector } from './components/VehicleSelector';
import { SymptomForm } from './components/SymptomForm';
import { DiagnosticReportCard } from './components/DiagnosticReportCard';
import { OBD2Directory } from './components/OBD2Directory';
import { ScanHistory } from './components/ScanHistory';
import { MaintenanceGuide } from './components/MaintenanceGuide';
import { Wrench, Shield, Car, CheckCircle2, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'diagnose' | 'obd_library' | 'history' | 'guide'>('diagnose');
  const [step, setStep] = useState<number>(1); // Step 1: Vehicle, Step 2: Symptom, Step 3: Result

  // Vehicle state
  const [selectedModel, setSelectedModel] = useState<ToyotaModel>(TOYOTA_MODELS[0]); // Hilux Revo
  const [selectedYear, setSelectedYear] = useState<number>(2022);

  // Symptom & OBD state
  const [symptomText, setSymptomText] = useState<string>('');
  const [obdCodeInput, setObdCodeInput] = useState<string>('');

  // Diagnostic execution state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [scanStepText, setScanStepText] = useState<string>('');
  const [activeReport, setActiveReport] = useState<DiagnosticResult | null>(null);

  // Scan History state (localStorage)
  const [historyList, setHistoryList] = useState<DiagnosticResult[]>([]);
  const [hasAiCapability, setHasAiCapability] = useState<boolean>(false);

  // Load history & check server AI health on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('toyota_autodoctor_history');
      if (savedHistory) {
        setHistoryList(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error('Failed to load scan history from localStorage:', e);
    }

    // Check if backend AI is reachable
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.aiEnabled) {
          setHasAiCapability(true);
        }
      })
      .catch(() => {
        // Silent fallback
      });
  }, []);

  // Save history helper
  const handleSaveToHistory = (reportToSave: DiagnosticResult) => {
    try {
      const exists = historyList.some((item) => item.id === reportToSave.id);
      if (!exists) {
        const updated = [reportToSave, ...historyList];
        setHistoryList(updated);
        localStorage.setItem('toyota_autodoctor_history', JSON.stringify(updated));
      }
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  };

  // Clear all history
  const handleClearHistory = () => {
    setHistoryList([]);
    localStorage.removeItem('toyota_autodoctor_history');
  };

  // Delete single report from history
  const handleDeleteReport = (id: string) => {
    const updated = historyList.filter((item) => item.id !== id);
    setHistoryList(updated);
    localStorage.setItem('toyota_autodoctor_history', JSON.stringify(updated));
  };

  // Run Diagnosis Flow with Step Sequence Animation
  const handleRunDiagnosis = async (useAiServer: boolean) => {
    setIsAnalyzing(true);
    setScanStepText('กำลังเชื่อมต่อฐานข้อมูลระบบ Toyota OBD-2...');

    await new Promise((resolve) => setTimeout(resolve, 600));
    setScanStepText(`ตรวจสอบค่าพารามิเตอร์ของ Toyota ${selectedModel.name}...`);

    await new Promise((resolve) => setTimeout(resolve, 600));
    setScanStepText('ประเมินระดับความรุนแรงและคำนวณราคาซ่อม...');

    let finalReport: DiagnosticResult | null = null;

    if (useAiServer && hasAiCapability) {
      try {
        const res = await fetch('/api/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: selectedModel.name,
            year: selectedYear,
            symptom: symptomText,
            obdCode: obdCodeInput,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.diagnosis) {
            const now = new Date();
            const formattedTimestamp =
              now.toLocaleDateString('th-TH', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              }) + ' น.';

            finalReport = {
              id: 'TYT-' + Math.floor(100000 + Math.random() * 900000),
              timestamp: formattedTimestamp,
              model: selectedModel.name,
              year: selectedYear,
              engineType: selectedModel.popularEngines[0],
              symptomSummary: symptomText || `วิเคราะห์อาการ ${selectedModel.name}`,
              obdCodeEntered: obdCodeInput || undefined,
              severity: data.diagnosis.severity || 'warning',
              severityTitleTh: data.diagnosis.severityTitleTh || '🟡 ควรนำเข้าตรวจเช็ก',
              severityDescriptionTh: data.diagnosis.severityDescriptionTh || '',
              primaryCausesTh: data.diagnosis.primaryCausesTh || [],
              affectedPartsTh: data.diagnosis.affectedPartsTh || [],
              solutionsTh: data.diagnosis.solutionsTh || [],
              mechanicAdviceTh: data.diagnosis.mechanicAdviceTh || '',
              estimatedCostThb: data.diagnosis.estimatedCostThb || { min: 1500, max: 4500, note: '' },
              diyFeasibilityTh: data.diagnosis.diyFeasibilityTh || 'ปานกลาง (พอทำเองได้)',
              toyotaModelTipsTh: data.diagnosis.toyotaModelTipsTh || selectedModel.commonQuirksTh,
              urgencyDaysTh: data.diagnosis.urgencyDaysTh || 'ภายใน 5 วัน',
            };
          }
        }
      } catch (err) {
        console.warn('AI Server fallback to Local Engine:', err);
      }
    }

    // Client-Side Mock Diagnostic Engine fallback
    if (!finalReport) {
      finalReport = runDiagnosticEngine(selectedModel.id, selectedYear, symptomText, obdCodeInput);
    }

    setIsAnalyzing(false);
    setActiveReport(finalReport);
    setStep(3); // Go to Diagnostic Result Output Step
  };

  // Select OBD-2 code from library to auto-fill and run scan
  const handleSelectCodeFromLibrary = (code: string) => {
    setObdCodeInput(code);
    setActiveTab('diagnose');
    setStep(2);
  };

  // Reload history item to view
  const handleSelectHistoryReport = (report: DiagnosticResult) => {
    setActiveReport(report);
    setActiveTab('diagnose');
    setStep(3);
  };

  // Reset diagnosis form for a new scan
  const handleResetScan = () => {
    setActiveReport(null);
    setSymptomText('');
    setObdCodeInput('');
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-[#EB0A1E] selection:text-white flex flex-col justify-between">
      {/* Top Header & Branding Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'diagnose' && !activeReport) {
            setStep(1);
          }
        }}
        historyCount={historyList.length}
      />

      {/* Main Content Area */}
      <main className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7 flex-1">
        {/* DIAGNOSE TAB */}
        {activeTab === 'diagnose' && (
          <div className="space-y-6">
            {/* Step Progress Tracker Bar */}
            <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-1 sm:gap-3 w-full">
                {/* Step 1 Indicator */}
                <button
                  onClick={() => setStep(1)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    step === 1
                      ? 'bg-slate-900 text-white shadow-sm'
                      : step > 1
                      ? 'bg-red-50 text-[#EB0A1E]'
                      : 'text-slate-400'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#EB0A1E] text-white text-[11px] font-black flex items-center justify-center">
                    1
                  </span>
                  <span className="hidden sm:inline">1. เลือกรุ่นและปี</span>
                  <span className="sm:hidden">ข้อมูลรถ</span>
                </button>

                <div className="h-0.5 flex-1 bg-slate-200 mx-1"></div>

                {/* Step 2 Indicator */}
                <button
                  onClick={() => {
                    setStep(2);
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    step === 2
                      ? 'bg-slate-900 text-white shadow-sm'
                      : step > 2
                      ? 'bg-red-50 text-[#EB0A1E]'
                      : 'text-slate-600'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#EB0A1E] text-white text-[11px] font-black flex items-center justify-center">
                    2
                  </span>
                  <span className="hidden sm:inline">2. ระบุอาการ / OBD</span>
                  <span className="sm:hidden">อาการ</span>
                </button>

                <div className="h-0.5 flex-1 bg-slate-200 mx-1"></div>

                {/* Step 3 Indicator */}
                <button
                  disabled={!activeReport}
                  onClick={() => {
                    if (activeReport) setStep(3);
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    step === 3
                      ? 'bg-[#EB0A1E] text-white shadow-md shadow-red-900/20'
                      : activeReport
                      ? 'text-slate-700 hover:bg-slate-100 cursor-pointer'
                      : 'text-slate-400 opacity-60'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-white text-[11px] font-black flex items-center justify-center">
                    3
                  </span>
                  <span className="hidden sm:inline">3. ผลวิเคราะห์</span>
                  <span className="sm:hidden">รายงาน</span>
                </button>
              </div>
            </div>

            {/* STEP 1 & 2: VEHICLE & SYMPTOM INPUT (Split-view on widescreen lg) */}
            {step !== 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Vehicle Selector Panel */}
                <div className={`lg:col-span-5 ${step === 2 ? 'hidden lg:block' : 'block'}`}>
                  <VehicleSelector
                    selectedModel={selectedModel}
                    setSelectedModel={setSelectedModel}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                    onNextStep={() => setStep(2)}
                  />
                </div>

                {/* Symptom & OBD-2 Input Panel */}
                <div className={`lg:col-span-7 ${step === 1 ? 'hidden lg:block' : 'block'}`}>
                  <SymptomForm
                    selectedModel={selectedModel}
                    selectedYear={selectedYear}
                    symptomText={symptomText}
                    setSymptomText={setSymptomText}
                    obdCodeInput={obdCodeInput}
                    setObdCodeInput={setObdCodeInput}
                    onAnalyze={handleRunDiagnosis}
                    isAnalyzing={isAnalyzing}
                    scanStepText={scanStepText}
                    onBackToStep1={() => setStep(1)}
                    hasAiCapability={hasAiCapability}
                  />
                </div>
              </div>
            )}

            {/* STEP 3: DIAGNOSTIC RESULT OUTPUT */}
            {step === 3 && activeReport && (
              <DiagnosticReportCard
                report={activeReport}
                onSaveToHistory={handleSaveToHistory}
                isSaved={historyList.some((item) => item.id === activeReport.id)}
                onReset={handleResetScan}
              />
            )}
          </div>
        )}

        {/* OBD-2 LIBRARY TAB */}
        {activeTab === 'obd_library' && (
          <OBD2Directory onSelectCodeForScan={handleSelectCodeFromLibrary} />
        )}

        {/* SCAN HISTORY TAB */}
        {activeTab === 'history' && (
          <ScanHistory
            historyList={historyList}
            onSelectReport={handleSelectHistoryReport}
            onClearHistory={handleClearHistory}
            onDeleteReport={handleDeleteReport}
          />
        )}

        {/* MAINTENANCE GUIDE TAB */}
        {activeTab === 'guide' && <MaintenanceGuide />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-xs text-center mt-10 w-full">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="font-bold text-slate-200 flex items-center justify-center gap-1.5">
            <Wrench className="w-4 h-4 text-[#EB0A1E]" />
            Toyota AutoDoctor - ระบบวิเคราะห์อาการเสียและรหัส OBD-2 สำหรับ Toyota
          </p>
          <p className="text-slate-500">
            พัฒนาสำหรับผู้ใช้รถยนต์ Toyota ทุกรุ่น (ปี 1980 - 2026) | ข้อมูลประมาณการค่าซ่อมเพื่อใช้ประเมินก่อนเข้าอู่
          </p>
        </div>
      </footer>
    </div>
  );
}
