export interface ToyotaModel {
  id: string;
  name: string;
  nameTh: string;
  category: 'pickup' | 'sedan' | 'suv' | 'mpv' | 'sports' | 'hybrid';
  categoryTh: string;
  startYear: number;
  endYear: number;
  popularEngines: string[];
  commonQuirksTh?: string;
  imageUrl?: string;
}

export interface OBD2CodeInfo {
  code: string;
  titleTh: string;
  titleEn: string;
  category: 'engine' | 'emissions' | 'transmission' | 'hybrid' | 'electrical';
  severity: 'critical' | 'warning' | 'safe';
  severityTh: string;
  descriptionTh: string;
  possibleCausesTh: string[];
  solutionsTh: string[];
  relatedPartsTh: string[];
  estimatedCostThb: { min: number; max: number };
  toyotaSpecificNoteTh?: string;
}

export interface DiagnosticResult {
  id: string;
  timestamp: string;
  model: string;
  year: number;
  engineType?: string;
  symptomSummary: string;
  obdCodeEntered?: string;
  severity: 'critical' | 'warning' | 'safe';
  severityTitleTh: string;
  severityDescriptionTh: string;
  primaryCausesTh: string[];
  affectedPartsTh: string[];
  solutionsTh: string[];
  mechanicAdviceTh: string;
  estimatedCostThb: { min: number; max: number; note: string };
  diyFeasibilityTh: 'ง่าย (ทำเองได้)' | 'ปานกลาง (พอทำเองได้)' | 'ยาก (ควรหาช่าง)';
  toyotaModelTipsTh?: string;
  urgencyDaysTh: string;
}

// Complete list of Toyota Models in Thailand & Global (1980 - 2026)
export const TOYOTA_MODELS: ToyotaModel[] = [
  // Pickup / PPV
  {
    id: 'hilux-revo',
    name: 'Hilux Revo / Rocco',
    nameTh: 'ไฮลักซ์ รีโว่ / ร็อคโค่',
    category: 'pickup',
    categoryTh: 'กระบะ/PPV',
    startYear: 2015,
    endYear: 2026,
    popularEngines: ['2.4L Diesel 2GD-FTV', '2.8L Diesel 1GD-FTV', '2.7L Petrol 2TR-FE'],
    commonQuirksTh: 'ระวังกรองโซล่าและวาล์ว DPF/EGR อุดตันเมื่อใช้งานเกิน 100,000 กม.',
  },
  {
    id: 'hilux-vigo',
    name: 'Hilux Vigo / Champ',
    nameTh: 'ไฮลักซ์ วีโก้ / แชมป์',
    category: 'pickup',
    categoryTh: 'กระบะ/PPV',
    startYear: 2004,
    endYear: 2015,
    popularEngines: ['2.5L Diesel 2KD-FTV', '3.0L Diesel 1KD-FTV', '2.7L Petrol 2TR-FE'],
    commonQuirksTh: 'มอเตอร์ SCV Valve ปั๊มคอมมอนเรลชอบติดขัด ทำให้เครื่องสลับดับหรือเร่งไม่ขึ้น',
  },
  {
    id: 'hilux-tiger',
    name: 'Hilux Tiger / D4D',
    nameTh: 'ไฮลักซ์ ไทเกอร์ / D4D',
    category: 'pickup',
    categoryTh: 'กระบะ/PPV',
    startYear: 1998,
    endYear: 2004,
    popularEngines: ['2.5L 2KD-FTV', '3.0L 1KD-FTV', '3.0L 5L Diesel'],
    commonQuirksTh: 'เครื่อง 5L ฝาสูบโก่งง่ายเมื่อความร้อนขึ้น, D4D หัวฉีดอุดตันตามอายุ',
  },
  {
    id: 'fortuner',
    name: 'Fortuner',
    nameTh: 'ฟอร์จูนเนอร์',
    category: 'pickup',
    categoryTh: 'กระบะ/PPV',
    startYear: 2005,
    endYear: 2026,
    popularEngines: ['2.4 Diesel', '2.8 Diesel', '3.0 Diesel', '2.7 Petrol'],
    commonQuirksTh: 'ระบบจานเบรกหน้าบางรุ่นสั่นเวลาเบรกหนัก, ลูกหมากและโช๊คอัพเสื่อมตามระยะ',
  },

  // Sedans & Hatchbacks
  {
    id: 'corolla-altis',
    name: 'Corolla Altis',
    nameTh: 'โคโรลล่า อัลติส',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 2001,
    endYear: 2026,
    popularEngines: ['1.6L 1ZR-FBE', '1.8L 2ZR-FBE', '1.8L Hybrid', '1.6L 3ZZ-FE'],
    commonQuirksTh: 'คอยล์จุดระเบิด 2ZR เสื่อมตามอายุทำให้เครื่องสั่น, เกียร์ CVT ต้องการเปลี่ยนน้ำมันเกียร์ทุก 40,000 กม.',
  },
  {
    id: 'camry',
    name: 'Camry',
    nameTh: 'คัมรี่',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 1992,
    endYear: 2026,
    popularEngines: ['2.0L 1AZ/6AR', '2.5L 2AR/A25A', '2.5L Hybrid'],
    commonQuirksTh: 'หน้าวาล์วคอมแอร์ (Control Valve) เสื่อมทำให้แอร์ไม่เย็นตอนติดไฟแดง',
  },
  {
    id: 'vios',
    name: 'Vios',
    nameTh: 'วีออส',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 2003,
    endYear: 2022,
    popularEngines: ['1.5L 1NZ-FE', '1.5L 2NR-FBE'],
    commonQuirksTh: 'วาล์วควบคุมรอบเบา (ISC Valve) เครื่อง 1NZ สกปรกทำให้รอบสวิง, ยางรองแท่นเครื่องเสื่อมสั่นถึงพวงมาลัย',
  },
  {
    id: 'yaris-ativ',
    name: 'Yaris / Yaris Ativ',
    nameTh: 'ยาริส / ยาริส เอทีฟ',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 2006,
    endYear: 2026,
    popularEngines: ['1.2L 3NR-FE / 3NR-FBE', '1.5L 1NZ-FE', '1.2L Dual VVT-iE'],
    commonQuirksTh: 'พัดลมหม้อน้ำไฟฟ้าแปรงถ่านหมดทำให้ความร้อนขึ้นช่วงรถติด',
  },
  {
    id: 'corolla-ae101',
    name: 'Corolla AE100 / AE101 (สามห่วง)',
    nameTh: 'โคโรลล่า AE101 (สามห่วง)',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 1991,
    endYear: 1997,
    popularEngines: ['1.6L 4A-FE', '1.5L 5A-FE', '1.3L 2E'],
    commonQuirksTh: 'จานจ่ายไฟเสื่อมสภาพ, ท่อยางสูญญากาศรั่วทำให้รอบเครื่องไม่นิ่ง',
  },
  {
    id: 'soluna',
    name: 'Soluna AL50',
    nameTh: 'โซลูน่า AL50',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 1997,
    endYear: 2002,
    popularEngines: ['1.5L 5FE-E'],
    commonQuirksTh: 'ปั๊มเชื้อเพลิง (ติ๊ก) เสื่อมสภาพทำให้สตาร์ทยาว',
  },
  {
    id: 'crown',
    name: 'Crown',
    nameTh: 'คราวน์',
    category: 'sedan',
    categoryTh: 'ซีดาน/แฮทช์แบ็ก',
    startYear: 1980,
    endYear: 2026,
    popularEngines: ['2.5L V6 4GR', '3.0L 3GR', '2.5L Hybrid A25A-FXS'],
    commonQuirksTh: 'ระบบช่วงล่างถุงลม (Air Suspension) บางรุ่นซึมตามอายุ',
  },

  // SUV & Crossover
  {
    id: 'corolla-cross',
    name: 'Corolla Cross',
    nameTh: 'โคโรลล่า ครอส',
    category: 'suv',
    categoryTh: 'เอสยูวี/ครอสโอเวอร์',
    startYear: 2020,
    endYear: 2026,
    popularEngines: ['1.8L 2ZR-FBE Petrol', '1.8L Hybrid 2ZR-FXE'],
    commonQuirksTh: 'แบตเตอรี่ลูกเล็ก 12V ทั่วไปเสื่อมตามอายุ 2 ปี ทำให้กดปุ่ม Start ไม่ติด',
  },
  {
    id: 'rav4',
    name: 'RAV4',
    nameTh: 'ราฟโฟร์',
    category: 'suv',
    categoryTh: 'เอสยูวี/ครอสโอเวอร์',
    startYear: 1994,
    endYear: 2026,
    popularEngines: ['2.0L 13S/1AZ', '2.5L Dynamic Force Hybrid'],
    commonQuirksTh: 'โช๊คอัพหลังซึมและลูกปืนล้อหลังมีเสียงหอนเมื่อใช้ระยะทางสูง',
  },
  {
    id: 'yaris-cross',
    name: 'Yaris Cross',
    nameTh: 'ยาริส ครอส',
    category: 'suv',
    categoryTh: 'เอสยูวี/ครอสโอเวอร์',
    startYear: 2023,
    endYear: 2026,
    popularEngines: ['1.5L Hybrid 2NR-VEX'],
    commonQuirksTh: 'กรองแอร์ตันไวส่งผลให้เซนเซอร์อุณหภูมิแอร์สั่งตัดช้า',
  },
  {
    id: 'harrier',
    name: 'Harrier',
    nameTh: 'แฮร์ริเออร์',
    category: 'suv',
    categoryTh: 'เอสยูวี/ครอสโอเวอร์',
    startYear: 1997,
    endYear: 2026,
    popularEngines: ['2.0L Turbo 8AR', '2.5L Hybrid', '3.0L V6 1MZ'],
    commonQuirksTh: 'ชุดเฟืองเกียร์อัตโนมัติรุ่น V6 ต้องการการเปลี่ยนถ่ายน้ำมันตรงสเปกอย่างเคร่งครัด',
  },
  {
    id: 'land-cruiser',
    name: 'Land Cruiser / Prado',
    nameTh: 'แลนด์ครุยเซอร์ / พราโด้',
    category: 'suv',
    categoryTh: 'เอสยูวี/ครอสโอเวอร์',
    startYear: 1980,
    endYear: 2026,
    popularEngines: ['4.5L V8 Diesel 1VD', '3.3L Twin Turbo Diesel F33A', '2.8L 1GD'],
    commonQuirksTh: 'เทอร์โบคู่ 1VD ต้องการน้ำมันเครื่องสังเคราะห์แท้เปลี่ยนตามระยะ',
  },

  // MPV & Vans
  {
    id: 'alphard-vellfire',
    name: 'Alphard / Vellfire',
    nameTh: 'อัลพาร์ด / เวลไฟร์',
    category: 'mpv',
    categoryTh: 'เอ็มพีวี/รถตู้',
    startYear: 2002,
    endYear: 2026,
    popularEngines: ['2.5L 2AR/A25A', '3.5L V6 2GR', '2.5L Hybrid'],
    commonQuirksTh: 'มอเตอร์ประตูสไลด์ไฟฟ้าสลักฝืด, บูชปีกนกหน้าและยางเต้าคานหลังแตกเสื่อมตามน้ำหนักตัวรถ',
  },
  {
    id: 'wish',
    name: 'Wish',
    nameTh: 'วิช',
    category: 'mpv',
    categoryTh: 'เอ็มพีวี/รถตู้',
    startYear: 2003,
    endYear: 2010,
    popularEngines: ['2.0L 1AZ-FE'],
    commonQuirksTh: 'ปั๊มพาวเวอร์รั่วซึมง่าย, วาล์วหมุนเวียนไอน้ำมันเครื่องตัน',
  },
  {
    id: 'innova',
    name: 'Innova / Innova Zenix',
    nameTh: 'อินโนวา / อินโนวา ซีนิกซ์',
    category: 'mpv',
    categoryTh: 'เอ็มพีวี/รถตู้',
    startYear: 2004,
    endYear: 2026,
    popularEngines: ['2.0L 1TR-FE', '2.8L Diesel 1GD', '2.0L Hybrid M20A'],
    commonQuirksTh: 'โช๊คหลังย้วยง่ายเมื่อบรรทุกหนักเป็นประจำ',
  },
  {
    id: 'commuter-ventury',
    name: 'Commuter / Ventury / Majesty',
    nameTh: 'คอมมิวเตอร์ / เวนจูรี่ / มาเจสตี้',
    category: 'mpv',
    categoryTh: 'เอ็มพีวี/รถตู้',
    startYear: 2005,
    endYear: 2026,
    popularEngines: ['3.0L Diesel 1KD', '2.8L Diesel 1GD', '2.7L Petrol 2TR'],
    commonQuirksTh: 'สายพานหน้าเครื่องและลูกรอกมีเสียงดังเมื่อความชื้นสูง',
  },
  {
    id: 'sienta',
    name: 'Sienta',
    nameTh: 'เซียนต้า',
    category: 'mpv',
    categoryTh: 'เอ็มพีวี/รถตู้',
    startYear: 2016,
    endYear: 2023,
    popularEngines: ['1.5L 2NR-FE'],
    commonQuirksTh: 'เซนเซอร์ประตูสไลด์ไฟฟ้าสกปรกทำให้ประตูตีกลับ',
  },

  // Sports & Legend
  {
    id: 'supra',
    name: 'GR Supra / Supra JZA80',
    nameTh: 'ซูปรา (A80 / A90)',
    category: 'sports',
    categoryTh: 'รถสปอร์ต/ตำนาน',
    startYear: 1993,
    endYear: 2026,
    popularEngines: ['3.0L Twin Turbo 2JZ-GTE', '3.0L B58 Turbo'],
    commonQuirksTh: '2JZ สายยางสูญญากาศและท่ออินเตอร์รั่วง่ายเมื่อบูสต์สูง, A90 เซนเซอร์ตรวจวัดน้ำมันเครื่องเซนซิทีฟ',
  },
  {
    id: 'ae86-gr86',
    name: 'AE86 / GT86 / GR86',
    nameTh: 'AE86 / GT86 / GR86',
    category: 'sports',
    categoryTh: 'รถสปอร์ต/ตำนาน',
    startYear: 1983,
    endYear: 2026,
    popularEngines: ['1.6L 4A-GE 16V/20V', '2.0L FA20', '2.4L FA24 Boxer'],
    commonQuirksTh: 'เครื่อง FA24 แรงดันน้ำมันเครื่องตกขณะโค้งยาวเร่งแรง, 4AGE จานจ่ายและคาร์บู/หัวฉีดตันง่าย',
  },
  {
    id: 'celica',
    name: 'Celica',
    nameTh: 'เซลิก้า',
    category: 'sports',
    categoryTh: 'รถสปอร์ต/ตำนาน',
    startYear: 1980,
    endYear: 2006,
    popularEngines: ['2.0L Turbo 3S-GTE', '1.8L 2ZZ-GE VVTL-i'],
    commonQuirksTh: 'ลูกเบี้ยว Lift ของเครื่อง 2ZZ สึกหรอถ้าระดับน้ำมันเครื่องต่ำ',
  },
  {
    id: 'mr2',
    name: 'MR2 / MR-S',
    nameTh: 'เอ็มอาร์ทู / เอ็มอาร์เอส',
    category: 'sports',
    categoryTh: 'รถสปอร์ต/ตำนาน',
    startYear: 1984,
    endYear: 2007,
    popularEngines: ['2.0L 3S-GE/GTE', '1.8L 1ZZ-FE'],
    commonQuirksTh: 'แคตตาไลติกในเฮดเดอร์ 1ZZ แตกยุ่ยและถูกดูดกลับเข้าห้องเผาไหม้',
  }
];

// Common Toyota OBD-2 Codes Rules Engine
export const OBD2_CODES: Record<string, OBD2CodeInfo> = {
  P0300: {
    code: 'P0300',
    titleTh: 'ตรวจพบการจุดระเบิดผิดปกติหลายสูบ (Random/Multiple Cylinder Misfire)',
    titleEn: 'Random/Multiple Cylinder Misfire Detected',
    category: 'engine',
    severity: 'critical',
    severityTh: '🔴 อันตรายมาก (ควรหยุดรถตรวจเช็ก)',
    descriptionTh: 'กล่อง ECU ตรวจพบว่ารอบการจุดระเบิดของเครื่องยนต์ขาดหายไปหลายสูบ ทำให้เครื่องยนต์สั่นสะดุดอย่างรุนแรง กำลังตก และแคตตาไลติกอาจเสียหายจากน้ำมันเครื่องเผาไหม้ไม่หมด',
    possibleCausesTh: [
      'คอยล์จุดระเบิด (Ignition Coil) เสื่อมสภาพหรือชำรุด',
      'หัวเทียน (Spark Plugs) สึกหรอหมดอายุใช้งาน',
      'หัวฉีดน้ำมันอุดตันหรือแรงดันปั๊มติ๊กตก',
      'กำลังอัดในห้องเผาไหม้รั่ว (วาล์วยัน/วาล์วรั่ว)',
      'แรงดันเชื้อเพลิงต่ำผิดปกติ'
    ],
    solutionsTh: [
      'เช็กดูไฟโชว์ หากไฟ Check Engine กระพริบ ให้จอดรถข้างทางทันที',
      'สลับปลั๊กคอยล์เพื่อเช็กว่าสูบไหนเสีย (พบบ่อยในเครื่อง 1NZ, 2ZR, 13S)',
      'เปลี่ยนหัวเทียนอิริเดียมยกชุด 4 หัว',
      'วัดค่าแรงดันปั๊มเชื้อเพลิงและเช็กความสะอาดหัวฉีด'
    ],
    relatedPartsTh: ['หัวเทียน', 'คอยล์จุดระเบิด', 'หัวฉีดน้ำมัน', 'ปั๊มติ๊ก'],
    estimatedCostThb: { min: 1800, max: 4800 },
    toyotaSpecificNoteTh: 'รถ Toyota เครื่องยนต์ 1NZ (Vios/Yaris) และ 2ZR (Altis/Cross) มักพบอาการคอยล์จุดระเบิดรั่วเมื่อวิ่งเกิน 120,000 กม.'
  },
  P0171: {
    code: 'P0171',
    titleTh: 'ส่วนผสมไอดีบางเกินไป (System Too Lean Bank 1)',
    titleEn: 'System Too Lean (Bank 1)',
    category: 'engine',
    severity: 'warning',
    severityTh: '🟡 ควรนำเข้าตรวจเช็ก',
    descriptionTh: 'ส่วนผสมของอากาศและน้ำมันเชื้อเพลิงมีปริมาณอากาศมากกว่าปกติ กล่อง ECU พยายามชดเชยน้ำมันแล้วแต่ยังไม่พอ ส่งผลให้เครื่องยนต์เร่งไม่ขึ้น อืด และกินน้ำมัน',
    possibleCausesTh: [
      'แอร์โฟร์เซนเซอร์ (MAF Sensor) สกปรกมีคราบฝุ่นจับ',
      'มีรอยรั่วที่ท่อไอดี หรือท่อยางสูญญากาศแตกซึม',
      'ออกซิเจนเซนเซอร์ (O2 Sensor) เสื่อมวัดค่าผิดพลาด',
      'ปั๊มเชื้อเพลิง (ปั๊มติ๊ก) หรือกรองน้ำมันเชื้อเพลิงอุดตัน'
    ],
    solutionsTh: [
      'ล้างทำความสะอาด MAF Sensor ด้วยสเปรย์ Contact Cleaner',
      'ตรวจเช็กท่ออากาศยางหลังกรองอากาศว่ามีรอยฉีกขาดหรือไม่',
      'เปลี่ยนกรองน้ำมันเชื้อเพลิงตามระยะ',
      'เช็กแรงดันน้ำมันคอมมอนเรล (สำหรับเครื่องดีเซล)'
    ],
    relatedPartsTh: ['MAF Sensor (แอร์โฟร์)', 'กรองอากาศ', 'O2 Sensor', 'กรองน้ำมันเชื้อเพลิง'],
    estimatedCostThb: { min: 600, max: 2500 },
    toyotaSpecificNoteTh: 'ใน Toyota Vios, Altis และ Vigo แอร์โฟร์เซนเซอร์มักสกปรกเมื่อใช้กรองอากาศแต่งไร้คุณภาพ'
  },
  P0420: {
    code: 'P0420',
    titleTh: 'ประสิทธิภาพหม้อแคตตาไลติกต่ำกว่าเกณฑ์ (Catalyst System Efficiency Below Threshold)',
    titleEn: 'Catalyst System Efficiency Below Threshold',
    category: 'emissions',
    severity: 'warning',
    severityTh: '🟡 ควรนำเข้าตรวจเช็ก',
    descriptionTh: 'เซนเซอร์ตรวจวัดไอเสียพบว่าหม้อกรองไอเสีย (Catalytic Converter) ไม่สามารถกรองแก๊สพิษได้ตามมาตรฐาน หรือ O2 Sensor ตัวหลังอ่านค่าผิดปกติ',
    possibleCausesTh: [
      'หม้อแคตตาไลติกอุดตัน หรือกริดข้างในแตกหัก',
      'ออกซิเจนเซนเซอร์ตัวหลัง (Downstream O2 Sensor) เสื่อมสภาพ',
      'มีรอยรั่วที่เข็มขัดรัดท่อไอเสียก่อนถึงเซนเซอร์',
      'เครื่องยนต์เคยเผาไหม้ไม่สมบูรณ์จนมีคราบเขม่าสะสมสูง'
    ],
    solutionsTh: [
      'ตรวจเช็กค่าแรงดันไอเสียว่าถอยหลังตันหรือไม่',
      'ทดสอบวัดค่าแรงดันไฟฟ้าของ O2 Sensor ตัวหลัง',
      'ล้างทำความสะอาดห้องเผาไหม้และท่อไอเสีย',
      'เปลี่ยนหม้อแคตตาไลติก หรือเปลี่ยน O2 Sensor'
    ],
    relatedPartsTh: ['Catalytic Converter', 'O2 Sensor ตัวหลัง', 'ท่อไอเสีย'],
    estimatedCostThb: { min: 2200, max: 12000 },
    toyotaSpecificNoteTh: 'Toyota ติดแก๊ส LPG/NGV มักขึ้นรหัสนี้บ่อยเนื่องจากอุณหภูมิไอเสียสูงกว่าน้ำมัน'
  },
  P0135: {
    code: 'P0135',
    titleTh: 'ตัวขดลวดความร้อน O2 Sensor ทำงานผิดปกติ (O2 Sensor Heater Circuit)',
    titleEn: 'O2 Sensor Heater Circuit Malfunction (Bank 1 Sensor 1)',
    category: 'emissions',
    severity: 'safe',
    severityTh: '🟢 เฝ้าระวัง / ขับไปอู่ได้',
    descriptionTh: 'ขดลวดอุ่นหัววัดออกซิเจนเซนเซอร์ขาดหรือช็อต ทำให้ O2 Sensor ต้องใช้เวลานานขึ้นในการอุ่นตัวขณะสตาร์ทเครื่องยนต์ตอนเช้า',
    possibleCausesTh: [
      'ขดลวด Heater ในตัว O2 Sensor ขาดตามอายุ',
      'ปลั๊กสายไฟ O2 Sensor หลวมหรือหลุด',
      'ฟิวส์ระบบ EFI ชำรุด'
    ],
    solutionsTh: [
      'ตรวจเช็กฟิวส์ EFI ในกล่องฟิวส์หน้ารถ',
      'ใช้วัดความต้านทานขดลวด Heater ด้วยมัลติมิเตอร์',
      'เปลี่ยน Air-Fuel Ratio Sensor (O2 ตัวหน้า)'
    ],
    relatedPartsTh: ['O2 Sensor ตัวหน้า', 'ฟิวส์ EFI', 'ปลั๊กไฟ'],
    estimatedCostThb: { min: 1200, max: 3200 },
    toyotaSpecificNoteTh: 'ใช้ O2 Sensor ตรงสเปก Toyota (Denso) เท่านั้น การใช้ของเทียบเกรดต่ำมักทำให้ไฟโชว์เหมือนเดิม'
  },
  P0700: {
    code: 'P0700',
    titleTh: 'ระบบควบคุมเกียร์อัตโนมัติขัดข้อง (Transmission Control System Malfunction)',
    titleEn: 'Transmission Control System Malfunction',
    category: 'transmission',
    severity: 'critical',
    severityTh: '🔴 อันตรายมาก (เกียร์อาจล็อก Safety Mode)',
    descriptionTh: 'กล่องควบคุมเกียร์ (TCM) ส่งสัญญาณแจ้ง ECU ว่าพบความผิดปกติในระบบเกียร์ อาจทำให้เกียร์เข้าโหมด Safe Mode (ล็อกเกียร์ 3) กระตุกแรง หรือไม่ยอมเปลี่ยนเกียร์',
    possibleCausesTh: [
      'น้ำมันเกียร์เสื่อมสภาพ / พรวดต่ำกว่าระดับกำหนด',
      'โซลินอยด์เกียร์ (Shift Solenoid) ชำรุด',
      'สวิตช์ตำแหน่งเกียร์ (PNP Switch) สกปรก',
      'เซนเซอร์ความเร็วหมุนเกียร์ (Speed Sensor) เสีย'
    ],
    solutionsTh: [
      'เช็กระดับสีและกลิ่นของน้ำมันเกียร์ทันที',
      'สแกนดูรหัสขัดข้องย่อยของเกียร์ (เช่น P0750, P0755)',
      'เปลี่ยนถ่ายน้ำมันเกียร์ Toyota ATF WS / CVT TC ตามสเปก',
      'ตรวจเช็กการทำงานของกล่องสมองเกียร์'
    ],
    relatedPartsTh: ['น้ำมันเกียร์ Toyota WS/CVT', 'โซลินอยด์เกียร์', 'กรองน้ำมันเกียร์'],
    estimatedCostThb: { min: 1500, max: 8500 },
    toyotaSpecificNoteTh: 'เกียร์ CVT ใน Toyota Altis, Yaris, Vios ห้ามใช้น้ำมันเกียร์ผิดสเปกเด็ดขาด ต้องใช้ Toyota Genuine CVT Fluid TC/FE เท่านั้น'
  },
  P0505: {
    code: 'P0505',
    titleTh: 'ระบบควบคุมรอบเดินเบาขัดข้อง (Idle Air Control System Malfunction)',
    titleEn: 'Idle Air Control System Malfunction',
    category: 'engine',
    severity: 'warning',
    severityTh: '🟡 ควรนำเข้าตรวจเช็ก',
    descriptionTh: 'วาล์วควบคุมรอบเดินเบา (IACV / ISC) ไม่สามารถปรับปริมาณอากาศได้ตามสั่ง ส่งผลให้รอบเครื่องสวิงขึ้นลงเอง (1000-1800 rpm) หรือรอบตกดับเวลาเปิดแอร์',
    possibleCausesTh: [
      'ลิ้นปีกผีเสื้อและวาล์ว ISC มีคราบเขม่าคาร์บอนเกาะหนาแน่น',
      'มอเตอร์วาล์วรอบเดินเบาชำรุด',
      'ท่อยางเวคคั่มรอบเดินเบาหลุดรั่ว'
    ],
    solutionsTh: [
      'ถอดลิ้นปีกผีเสื้อมาถอดล้างเขม่าด้วยน้ำยาเฉพาะ',
      'ทำการ Re-learn รอบเดินเบา (Idle Learn Process)',
      'เปลี่ยนยางโอริงปีกผีเสื้อใหม่'
    ],
    relatedPartsTh: ['ลิ้นปีกผีเสื้อ', 'วาล์ว ISC', 'ยางโอริงปีกผีเสื้อ'],
    estimatedCostThb: { min: 500, max: 1800 },
    toyotaSpecificNoteTh: 'อาการยอดฮิตของ Vios 1NZ, Soluna AL50 และ Altis หน้าหมู ถอดล้างปีกผีเสื้อ 90% หายขาด'
  },
  P0400: {
    code: 'P0400',
    titleTh: 'ระบบวนไอเสีย EGR ขัดข้อง (Exhaust Gas Recirculation Flow Malfunction)',
    titleEn: 'Exhaust Gas Recirculation Flow Malfunction',
    category: 'emissions',
    severity: 'warning',
    severityTh: '🟡 ควรนำเข้าตรวจเช็ก',
    descriptionTh: 'วาล์ว EGR ไม่เปิด/ปิด หรือท่อวนไอเสียถูกคราบเขม่าดีเซลตันเต็มท่อ ทำให้ไอเสียวนกลับมาเผาไหม้ไม่ได้ รถวิ่งอืด ควันดำ และกินน้ำมัน',
    possibleCausesTh: [
      'คราบเขม่าและคราบน้ำมันเกาะอุดตันท่อ EGR และเขมาคอไอดี',
      'มอเตอร์วาล์ว EGR ค้าง',
      'เซนเซอร์ตรวจจับแรงดัน EGR เสื่อม'
    ],
    solutionsTh: [
      'ถอดชุดวาล์ว EGR และท่อไอดีออกมาแยงล้างเขม่าคาร์บอน',
      'เช็กการทำงานของมอเตอร์ไฟฟ้า EGR',
      'ตรวจสอบระบบ DPF / กรองไอเสีย'
    ],
    relatedPartsTh: ['วาล์ว EGR', 'ท่อคอไอดี', 'เซนเซอร์ EGR'],
    estimatedCostThb: { min: 800, max: 3500 },
    toyotaSpecificNoteTh: 'พบบ่อยมากๆ ในเครื่องดีเซล Hilux Vigo, Revo, Fortuner และ Commuter เมื่อใช้น้ำมันดีเซลคุณภาพต่ำหรือวิ่งเกิน 100,000 กม.'
  },
  P0A80: {
    code: 'P0A80',
    titleTh: 'แบตเตอรี่แรงดันสูงไฮบริดเสื่อมสภาพ (Replace Hybrid Battery Pack)',
    titleEn: 'Replace Hybrid Battery Pack',
    category: 'hybrid',
    severity: 'critical',
    severityTh: '🔴 อันตรายมาก (ระบบไฮบริดหยุดทำงาน)',
    descriptionTh: 'แบตเตอรี่ไฮบริด (HV Battery Pack) มีแรงดันไฟระหว่างโมดูลต่างกันเกินเกณฑ์กำหนด ระบบไฮบริดจะตัดการทำงาน รถจะวิ่งด้วยเครื่องยนต์อย่างเดียว และหน้าจอขึ้น Check Hybrid System',
    possibleCausesTh: [
      'โมดูลเซลล์แบตเตอรี่ไฮบริดเสื่อมตามอายุ (7-10 ปี)',
      'พัดลมระบายความร้อนแบตเตอรี่ไฮบริดอุดตันฝุ่น',
      'สะพานไฟ (Busbar) เกิดคราบขี้เกลือทองแดง'
    ],
    solutionsTh: [
      'ตรวจเช็กค่าบล็อกโวลต์ (Block Voltage) แต่ละโมดูลด้วยเครื่องสแกน OBD',
      'ทำความสะอาดพัดลมเป่าแบตเตอรี่ไฮบริดใต้เบาะหลัง',
      'ฟื้นฟู/ซ่อมเปลี่ยนเซลล์ที่เสีย หรือเปลี่ยนลูกแบตเตอรี่ไฮบริด'
    ],
    relatedPartsTh: ['แบตเตอรี่ไฮบริด HV', 'พัดลมแบตเตอรี่ไฮบริด', 'Inverter'],
    estimatedCostThb: { min: 15000, max: 65000 },
    toyotaSpecificNoteTh: 'Toyota Prius, Camry Hybrid และ Altis Hybrid หากพัดลมระบายความร้อนแบตใต้เบาะหลังตันด้วยขนสัตว์หรือฝุ่น จะทำให้แบตพังไวกว่าปกติเท่าตัว'
  },
  P0011: {
    code: 'P0011',
    titleTh: 'ระบบองศาวาล์วแปรผัน VVT-i ทำงานล่วงหน้าเกินไป (Camshaft Position - Timing Over-Advanced)',
    titleEn: 'Camshaft Position - Timing Over-Advanced Bank 1',
    category: 'engine',
    severity: 'warning',
    severityTh: '🟡 ควรนำเข้าตรวจเช็ก',
    descriptionTh: 'โซลินอยด์วาล์ว VVT-i ติดขัดหรือแรงดันน้ำมันเครื่องไปเลี้ยงเฟือง VVT-i ไม่พอ ทำให้การเปิดปิดวาล์วไอดีผิดจังหวะ เครื่องยนต์เดินเบาสั่น เร่งไม่ขึ้น',
    possibleCausesTh: [
      'น้ำมันเครื่องสกปรกมาก ขาดการเปลี่ยนถ่าย หรือใช้น้ำมันปลอม',
      'กรองตระแกรงโซลินอยด์ VVT-i อุดตัน',
      'OCV Solenoid (Oil Control Valve) เสื่อมสภาพ'
    ],
    solutionsTh: [
      'เปลี่ยนถ่ายน้ำมันเครื่องพร้อมกรองน้ำมันเครื่องทันที',
      'ถอดล้างตะแกรงกรองน้ำมัน VVT-i',
      'ทดสอบป้อนไฟเช็กการทำงานของ OCV Solenoid'
    ],
    relatedPartsTh: ['น้ำมันเครื่อง', 'OCV Solenoid VVT-i', 'ตระแกรงกรอง VVT-i'],
    estimatedCostThb: { min: 800, max: 2800 },
    toyotaSpecificNoteTh: 'เครื่องยนต์ Toyota VVT-i ไวต่อน้ำมันเครื่องมาก ควรเปลี่ยนถ่ายตามระยะ 10,000 กม. เสมอ'
  },
  P1229: {
    code: 'P1229',
    titleTh: 'แรงดันปั๊มเชื้อเพลิงคอมมอนเรลผิดปกติ (Fuel Pump System Malfunction - Diesel)',
    titleEn: 'Fuel Pump System Malfunction / High Pressure Target Fault',
    category: 'engine',
    severity: 'critical',
    severityTh: '🔴 อันตรายมาก (เครื่องดับกลางอากาศได้)',
    descriptionTh: 'วาล์วควบคุมแรงดันปั๊มคอมมอนเรล (Suction Control Valve - SCV) ไม่สามารถปรับแรงดันน้ำมันให้ตรงตามเป้าหมายของ ECU ส่งผลให้เครื่องยนต์เร่งไม่ขึ้น สะดุด หรือดับทันทีเมื่อเหยียบคันเร่งลึก',
    possibleCausesTh: [
      'วาล์ว SCV ในปั๊มดีเซลติดขัดจากคราบน้ำมันดีเซลซัลเฟอร์สูง',
      'กรองโซล่า (Fuel Filter) อุดตัน',
      'ปั๊มคอมมอนเรลสึกหรอ'
    ],
    solutionsTh: [
      'เปลี่ยนวาล์ว SCV เป็นรุ่นตัวยาว (รุ่นปรับปรุงของ Toyota)',
      'เปลี่ยนกรองโซล่าแท้ Toyota',
      'ล้างถังน้ำมันเชื้อเพลิงหากพบน้ำปนเปื้อน'
    ],
    relatedPartsTh: ['วาล์ว SCV ปั๊มคอมมอนเรล', 'กรองโซล่า', 'น้ำมันดีเซล'],
    estimatedCostThb: { min: 1800, max: 4200 },
    toyotaSpecificNoteTh: 'อาการคลาสสิกของ Hilux Vigo 2.5/3.0 D4D และ Fortuner รุ่นแรก เปลี่ยน SCV ตัวยาวตรงรุ่นหายทันที'
  }
};

// Keyword Diagnostic Mapping Dictionary
interface KeywordRule {
  keywords: string[];
  severity: 'critical' | 'warning' | 'safe';
  severityTitleTh: string;
  severityDescriptionTh: string;
  primaryCausesTh: string[];
  affectedPartsTh: string[];
  solutionsTh: string[];
  mechanicAdviceTh: string;
  estimatedCostThb: { min: number; max: number; note: string };
  diyFeasibilityTh: 'ง่าย (ทำเองได้)' | 'ปานกลาง (พอทำเองได้)' | 'ยาก (ควรหาช่าง)';
  toyotaModelTipsTh?: string;
  urgencyDaysTh: string;
}

export const KEYWORD_RULES: KeywordRule[] = [
  // 1. Vibration / Engine Misfire (เครื่องสั่น / สะดุด)
  {
    keywords: ['สั่น', 'สะดุด', 'เดินไม่สะดวก', 'เดินไม่เรียบ', 'กระพือ', 'สั่นเป็นเจ้าเข้า', 'สูบหาย', 'misfire', 'vibration'],
    severity: 'warning',
    severityTitleTh: '🟡 ควรนำเข้าตรวจเช็ก (เครื่องยนต์จุดระเบิดไม่สมบูรณ์)',
    severityDescriptionTh: 'เครื่องยนต์เกิดอาการสั่นสะดุดเนื่องจากระบบจุดระเบิดหรือส่วนผสมไอดีมีปัญหา หากปล่อยไว้อาจทำให้แท่นเครื่องบาก และหม้อแคตตาไลติกอุดตันจากน้ำมันดิบ',
    primaryCausesTh: [
      'คอยล์จุดระเบิด (Ignition Coil) รั่วหรือเสื่อมสภาพ (สูบใดสูบหนึ่งดับ)',
      'หัวเทียน (Spark Plug) เขี้ยวห่าง คราบเขม่าจับหนา',
      'ยางรองแท่นเครื่อง (Engine Mounts) ทรุดหรือฉีกขาด (สั่นแรงขณะจอดเข้าเกียร์ D)',
      'วาล์วควบคุมรอบเดินเบา (ISC) หรือปีกผีเสื้อสกปรก'
    ],
    affectedPartsTh: ['คอยล์จุดระเบิด', 'หัวเทียน', 'ยางแท่นเครื่อง', 'ลิ้นปีกผีเสื้อ'],
    solutionsTh: [
      'ตรวจเช็กด้วยเครื่องสแกน OBD ดูรหัส P0300 - P0304 เพื่อระบุสูบที่มีปัญหา',
      'สลับหัวเทียนและคอยล์เพื่อเช็กอาการ',
      'หากสั่นเฉพาะตอนจอดติดไฟแดงเข้าเกียร์ D ให้เช็กยางแท่นเครื่องฝั่งขวาหน้ารถ',
      'ถอดล้างคราบเขม่าที่ลิ้นปีกผีเสื้อ'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "เครื่องสั่นสะดุด อยากให้ช่วยสแกนโค้ด OBD ดูคอยล์จุดระเบิด และเช็กสภาพยางแท่นเครื่องครับ"',
    estimatedCostThb: { min: 1200, max: 4500, note: 'คอยล์แท้ Toyota ประมาณ 1,500-2,200 บาท/ตัว' },
    diyFeasibilityTh: 'ปานกลาง (พอทำเองได้)',
    toyotaModelTipsTh: 'Toyota Vios/Yaris (1NZ) และ Altis (2ZR) หากสั่นเฉพาะตอนเปิดแอร์ ให้เช็กล้างลิ้นปีกผีเสื้อก่อนเปลี่ยนอะไหล่แพง',
    urgencyDaysTh: 'ภายใน 3-5 วัน'
  },

  // 2. Air Conditioner Fail (แอร์ไม่เย็น / มีแต่ลมร้อน)
  {
    keywords: ['แอร์', 'แอร์ไม่เย็น', 'ลมร้อน', 'คอมแอร์', 'น้ำยาแอร์', 'ตู้แอร์', 'ac', 'aircon', 'ไม่เย็น'],
    severity: 'warning',
    severityTitleTh: '🟡 ควรนำเข้าตรวจเช็ก (ระบบปรับอากาศขัดข้อง)',
    severityDescriptionTh: 'แอร์รถยนต์ไม่ทำความเย็น มีแต่ลมร้อนหรือเย็นเฉพาะตอนรถวิ่ง ส่งผลต่อความสบายในการขับขี่',
    primaryCausesTh: [
      'หน้าวาล์วคอมแอร์ (Control Valve) เสื่อมสภาพ (แอร์ตัดบ่อย ร้อนตอนจอดติดไฟแดง)',
      'ตู้แอร์ (Evaporator) รั่วซึม ทำให้น้ำยาแอร์ขาด',
      'หน้าคลัตช์คอมแอร์ (Magnetic Clutch) ระยะห่างเกิน กำลังจับไม่ติด',
      'พัดลมไฟฟ้าหม้อน้ำ/แผงคอนเดนเซอร์หมุนช้า หมุนไม่เต็มสปีด'
    ],
    affectedPartsTh: ['คอมเพรสเซอร์แอร์', 'Control Valve', 'ตู้แอร์', 'หน้าคลัตช์แอร์', 'พัดลมไฟฟ้า'],
    solutionsTh: [
      'วัดแรงดันน้ำยาแอร์ (Hi/Lo Pressure)',
      'เช็กหน้าคลัตช์คอมแอร์ว่าดูดจับปกติหรือไม่',
      'หากเป็น Toyota รุ่นปี 2008 ขึ้นไป (Camry, Altis, Vios) ที่ใช้คอมแอร์โรตารี่ ให้เช็ก Control Valve หลังคอมแอร์',
      'เช็กรั่วตู้แอร์ด้วยเครื่องสเปกตรัมหรือน้ำยาเรืองแสง'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "แอร์ไม่เย็นตอนจอดติดไฟแดง ช่วยเช็ก Control Valve คอมแอร์ หรือปริมาณน้ำยาแอร์ให้หน่อยครับ"',
    estimatedCostThb: { min: 800, max: 6500, note: 'เปลี่ยน Control Valve ประมาณ 1,500-2,500 บาท / ถ้าตู้แอร์รั่วล้างระบบประมาณ 4,500-6,500 บาท' },
    diyFeasibilityTh: 'ยาก (ควรหาช่าง)',
    toyotaModelTipsTh: 'Toyota Camry ACV40/ACV50 และ Altis มักเป็นที่ Control Valve คอมแอร์เสื่อม ไม่จำเป็นต้องเปลี่ยนคอมแอร์ยกซูล!',
    urgencyDaysTh: 'นำเข้าตรวจเช็กตามสะดวก'
  },

  // 3. Brake Issues (เสียงดังเวลาเบรก / เบรกจม / เบรกไม่อยู่)
  {
    keywords: ['เบรก', 'เบรกดัง', 'ผ้าเบรก', 'จานเบรก', 'เบรกจม', 'เบรกตื้อ', 'เสียงดังเวลาเบรก', 'brake', 'จี๊ดๆ'],
    severity: 'critical',
    severityTitleTh: '🔴 อันตรายมาก (ระบบเบรกเป็นระบบความปลอดภัยสูงสุด)',
    severityDescriptionTh: 'ผ้าเบรกหมด จานเบรกเป็นรอย หรือหม้อลมเบรกรั่วซึม หากปล่อยไว้อาจทำให้เบรกไม่อยู่ และระยะเบรกยาวขึ้นจนเกิดอุบัติเหตุ',
    primaryCausesTh: [
      'เนื้อผ้าเบรกหมด จนเหล็กเตือนสัมผัสกับจานเบรก (เสียงแหลมจี๊ดๆ)',
      'จานเบรกคดหรือเป็นรอยสไลด์ (พวงมาลัยสั่นเวลาเบรกความเร็วสูง)',
      'ลูกยางปั๊มเบรกติดค้าง / น้ำมันเบรกมีความชื้นสูง',
      'หม้อลมเบรกรั่ว หรือปั๊มตูดไดชาร์จสร้างเวคคั่มไม่พอ (สำหรับดีเซล)'
    ],
    affectedPartsTh: ['ผ้าเบรกหน้า/หลัง', 'จานดิสก์เบรก', 'น้ำมันเบรก Dot 3/4', 'หม้อลมเบรก'],
    solutionsTh: [
      'ก้มมองดูความหนาเนื้อผ้าเบรกผ่านล้อแม็ก (ต้องหนาเกิน 3 มม.)',
      'เจียร์จานเบรกแบบจานคาคอมิวล์หากพวงมาลัยสั่นเวลาเบรก',
      'เปลี่ยนถ่ายน้ำมันเบรกใหม่ทั้งระบบ',
      'เปลี่ยนผ้าเบรกตรงรุ่นเกรดเซรามิก หรือผ้าเบรกแท้ Toyota'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "มีเสียงดังเวลาเบรก / พวงมาลัยสั่นตอนเหยียบเบรก ช่วยเช็กความหนาผ้าเบรกและเจียร์จานเบรกครับ"',
    estimatedCostThb: { min: 1200, max: 3800, note: 'ผ้าเบรกแท้ Toyota คู่หน้าประมาณ 1,200-2,200 บาท / ค่าเจียร์จานคู่ละ 600-800 บาท' },
    diyFeasibilityTh: 'ปานกลาง (พอทำเองได้)',
    toyotaModelTipsTh: 'Fortuner และ Hilux Vigo/Revo มักมีอาการจานเบรกหน้าคดเวลาลงเขาเหยียบเบรกต่อเนื่อง แนะนำใช้จานเบรกขยายหรือผ้าเบรกทนความร้อนสูง',
    urgencyDaysTh: 'ควรรีบนำเข้าตรวจเช็กทันที (1-2 วัน)'
  },

  // 4. Hard Start / Battery / Starter (สตาร์ทติดยาก / เสียงแชะๆ / แบตหมด)
  {
    keywords: ['สตาร์ท', 'สตาร์ทติดยาก', 'สตาร์ทไม่ติด', 'แชะๆ', 'เงียบกริบ', 'ไดสตาร์ท', 'แบตเตอรี่', 'ไดชาร์จ', 'start'],
    severity: 'critical',
    severityTitleTh: '🔴 อันตรายมาก (รถอาจดับหรือจอดเสียกลางทาง)',
    severityDescriptionTh: 'ระบบไฟสตาร์ท กำลังไฟแบตเตอรี่อ่อน หรือไดสตาร์ทชำรุด ทำให้สตาร์ทเครื่องยนต์ไม่ติด',
    primaryCausesTh: [
      'แบตเตอรี่เสื่อมสภาพ (โวลต์ต่ำกว่า 12.2V ขณะดับเครื่อง)',
      'แปลงถ่านไดสตาร์ท (Starter Motor) หมด หรือออโตเมติกไดสตาร์ทค้าง',
      'ไดชาร์จ (Alternator) ไม่จ่ายไฟชาร์จกลับเข้าแบตเตอรี่ (ไฟรูปแบตเตอรี่โชว์)',
      'ปั๊มเชื้อเพลิง (ปั๊มติ๊ก) ไม่ทำงาน ไม่มีแรงดันดันน้ำมันเข้าหัวฉีด'
    ],
    affectedPartsTh: ['แบตเตอรี่ 12V', 'ไดสตาร์ท', 'ไดชาร์จ', 'ปั๊มเชื้อเพลิงติ๊ก'],
    solutionsTh: [
      'พ่วงแบตเตอรี่เพื่อทดสอบสตาร์ท',
      'ใช้วัดโวลต์แบตเตอรี่ (ต้องได้ 13.8V - 14.4V ขณะเครื่องยนต์ทำงาน)',
      'เช็กขั้วแบตเตอรี่ว่ามีคราบขี้เกลือขาวๆ หรือหลวมหรือไม่ (ใช้น้ำร้อนรากล้างคราบขี้เกลือ)',
      'เคาะไดสตาร์ทเบาๆ ด้วยท่อนไม้หากได้ยินเสียงแต๊กๆ แต่ไดไม่หมุน'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "สตาร์ทติดยาก มีเสียงแชะๆ ลากยาว ช่วยวัด CCA แบตเตอรี่และเช็กกำลังชาร์จไดชาร์จครับ"',
    estimatedCostThb: { min: 1800, max: 4500, note: 'เปลี่ยนแบตเตอรี่แห้ง 1,800-2,800 บาท / ถอดเปลี่ยนแปรงถ่านไดสตาร์ท 800-1,500 บาท' },
    diyFeasibilityTh: 'ง่าย (ทำเองได้)',
    toyotaModelTipsTh: 'Toyota Altis/Camry Hybrid หากแบต 12V ลูกเล็กท้ายรถหมด รถจะไม่ยอมเข้าโหมด READY',
    urgencyDaysTh: 'รีบแก้ไขทันที'
  },

  // 5. Overheating / Radiator (ความร้อนขึ้นสูง / น้ำเดือด / หม้อน้ำรั่ว)
  {
    keywords: ['ความร้อน', 'ความร้อนขึ้น', 'หม้อน้ำ', 'น้ำแห้ง', 'น้ำเดือด', 'พัดลมไม่หมุน', 'วาล์วน้ำ', 'ปั๊มน้ำ', 'overheat', 'ควันฉุย'],
    severity: 'critical',
    severityTitleTh: '🔴 อันตรายสูงสุด (ห้ามขับต่อเด็ดขาด! ฝาสูบอาจโก่ง)',
    severityDescriptionTh: 'อุณหภูมิน้ำหล่อเย็นสูงเกินเกณฑ์ปกติ (เข็มความร้อนชี้ไปที่ H หรือไฟเตือนสีแดงโชว์) หากขับต่อเครื่องยนต์จะติดดับ ฝาสูบโก่ง รอยต่อเครื่องยนต์พังเสียหายหลักแสน',
    primaryCausesTh: [
      'พัดลมไฟฟ้าหม้อน้ำไม่หมุน (แปรงถ่านหมด/มอเตอร์ไหม้)',
      'วาล์วน้ำ (Thermostat) ค้างไม่ยอมเปิดให้น้ำไหลระบาย',
      'หม้อน้ำรั่ว ฝาหม้อน้ำเสื่อมสภาพ คอหัก (คอพลาสติกกรอบ)',
      'ปั๊มน้ำ (Water Pump) ใบพัดกุด หรือสายพานปั๊มน้ำขาด'
    ],
    affectedPartsTh: ['พัดลมไฟฟ้าหม้อน้ำ', 'วาล์วน้ำ', 'หม้อน้ำ', 'ฝาหม้อน้ำ', 'ปั๊มน้ำ'],
    solutionsTh: [
      'จอดรถเข้าข้างทางทันที ปล่อยเครื่องยนต์วิ่งเดินเบาเปิดฮีตเตอร์สุด หรือดับเครื่องถ้ามีควันฉุย',
      'ห้ามเปิดฝาหม้อน้ำเด็ดขาดขณะเครื่องยังร้อน! (น้ำเดือดพุ่งใส่หน้า)',
      'ตรวจสอบระดับน้ำในกระป๋องพักน้ำเมื่อเครื่องเย็นลงแล้ว',
      'เช็กว่าพัดลมหน้าหม้อน้ำหมุนหรือไม่เมื่อเปิดแอร์'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "เข็มความร้อนขึ้นสูง น้ำในกระป๋องพักแห้ง ช่วยเช็กพัดลมไฟฟ้า วาล์วน้ำ และอัดแรงดันเช็กรั่วหม้อน้ำครับ"',
    estimatedCostThb: { min: 400, max: 5500, note: 'ฝาหม้อน้ำแท้ 350-500 บาท / วาล์วน้ำ 600-900 บาท / มอเตอร์พัดลมแท้ Denso 1,800-2,800 บาท' },
    diyFeasibilityTh: 'ยาก (ควรหาช่าง)',
    toyotaModelTipsTh: 'Toyota Yaris, Vios และ Soluna คอหม้อน้ำพลาสติกด้านบนมักกรอบแตกเมื่ออายุเกิน 8 ปี แนะนำสังเกตคราบน้ำคูลแลนท์สีชมพู',
    urgencyDaysTh: 'แก้ไขทันที ไม่ควรขับรถต่อ'
  },

  // 6. Smoke Output (ควันขาว / ควันดำ)
  {
    keywords: ['ควัน', 'ควันขาว', 'ควันดำ', 'กินน้ำมันเครื่อง', 'ควันไหล', 'ท่อไอเสีย', ' smoke'],
    severity: 'warning',
    severityTitleTh: '🟡 ควรนำเข้าตรวจเช็ก (เครื่องยนต์หลวม/เผาไหม้ไม่สมบูรณ์)',
    severityDescriptionTh: 'ไอเสียมีสีขาวหรือสีดำผิดปกติ บ่งบอกว่ามีน้ำมันเครื่องเล็ดลอดเข้าห้องเผาไหม้ หรือน้ำมันดีเซลจ่ายหนาเกินไป',
    primaryCausesTh: [
      'ควันขาว: ยางหมวกวาล์วเสื่อม / แหวนลูกสูบหลวม (น้ำมันเครื่องถูกเผาไหม้)',
      'ควันขาวดีเซล: แกนเทอร์โบรั่วซึม / หัวฉีดจ่ายน้ำมันเป็นหยด',
      'ควันดำดีเซล: กรองอากาศตัน / ท่อไอดีอุดตันด้วยเขม่า EGR / ปรับรีแมพจ่ายน้ำมันหนาเกินไป'
    ],
    affectedPartsTh: ['ยางหมวกวาล์ว', 'แหวนลูกสูบ', 'แกนเทอร์โบ', 'หัวฉีดดีเซล', 'กรองอากาศ'],
    solutionsTh: [
      'หมั่นเช็กระดับน้ำมันเครื่องที่ก้านวัด (อย่าปล่อยให้แห้งต่ำกว่าขีด L)',
      'เปลี่ยนกรองอากาศใหม่',
      'นำหัวฉีดดีเซลเข้าเช็กเทสบนแท่นม้าน้ำเกจ',
      'ล้างคอไอดีและวาล์ว EGR'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "มีควันขาวออกท่อตอนสตาร์ทตอนเช้า / ควันดำเวลาเร่งแซง ช่วยเช็กหัวฉีดและยางหมวกวาล์วครับ"',
    estimatedCostThb: { min: 500, max: 12000, note: 'เปลี่ยนยางหมวกวาล์ว 3,500-6,000 บาท / เทสเช็กหัวฉีดดีเซลต้นละ 800-1,500 บาท' },
    diyFeasibilityTh: 'ยาก (ควรหาช่าง)',
    toyotaModelTipsTh: 'Hilux Vigo/Revo D4D หากควันดำจัดเวลาเร่งแซง ให้ล้างคอไอดีและวาล์ว EGR เขม่าคาร์บอนเกาะหนามาก',
    urgencyDaysTh: 'ภายใน 7 วัน'
  },

  // 7. Transmission Jerk (เกียร์กระตุก / เข้าเกียร์ยาก / อืด)
  {
    keywords: ['เกียร์', 'เกียร์กระตุก', 'กระตุก', 'เข้าเกียร์ยาก', 'เกียร์อืด', 'เกียร์วืด', 'รอบขึ้นแต่รถไม่วิ่ง', 'cvt', 'transmission'],
    severity: 'critical',
    severityTitleTh: '🔴 อันตรายมาก (ระบบส่งกำลังเกียร์อัตโนมัติขัดข้อง)',
    severityDescriptionTh: 'เกียร์มีอาการกระตุกรุนแรงขณะเปลี่ยนเกียร์ รอบเครื่องยนต์พุ่งสูงแต่รถไม่เคลื่อนที่ หรือเกียร์เข้ายาก',
    primaryCausesTh: [
      'น้ำมันเกียร์เสื่อมสภาพหรือเสื่อมความเหนียว (ขาดการเปลี่ยนถ่ายเกิน 40,000 กม.)',
      'กรองน้ำมันเกียร์อุดตันเศษผ้าคลัตช์',
      'โซลินอยด์สมองเกียร์ (Valve Body) ค้าง',
      'สายพาน CVT ยืดหรือพูลเลย์เป็นรอยขีดข่วน'
    ],
    affectedPartsTh: ['น้ำมันเกียร์ Toyota ATF/CVT', 'กรองเกียร์', 'โซลินอยด์เกียร์', 'สมองเกียร์ Valve Body'],
    solutionsTh: [
      'ชักก้านวัดน้ำมันเกียร์เช็กสีและกลิ่น (น้ำมันเกียร์ดีต้องสีแดงสด/ใส ไม่ใช่สีดำไหม้)',
      'ทำการฟลัชชิ่งเปลี่ยนถ่ายน้ำมันเกียร์เต็มระบบพร้อมเปลี่ยนกรองเกียร์',
      'สแกนดูรหัสขัดข้องสมองเกียร์ (TCM DTCs)'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "เกียร์กระตุกเวลาเปลี่ยนเกียร์ R ไป D หรือเกียร์วืด ช่วยเช็กระดับและสีน้ำมันเกียร์ เปลี่ยนกรองเกียร์ครับ"',
    estimatedCostThb: { min: 1800, max: 15000, note: 'เปลี่ยนถ่ายน้ำมันเกียร์พร้อมกรองเกียร์แท้ 2,500-4,500 บาท' },
    diyFeasibilityTh: 'ปานกลาง (พอทำเองได้)',
    toyotaModelTipsTh: 'Toyota Yaris, Vios, Altis เกียร์ CVT ห้ามใช้น้ำมันเกียร์เทียบเกรดต่ำเด็ดขาด ต้องใช้ Toyota Genuine CVT Fluid TC/FE เท่านั้น',
    urgencyDaysTh: 'ภายใน 3 วัน'
  },

  // 8. Oil Leaks / Cooling Leak (น้ำมันหยด / น้ำหยด)
  {
    keywords: ['น้ำมันหยด', 'น้ำมันซึม', 'หยด', 'รั่ว', 'เยิ้ม', 'คราบน้ำมัน', 'ใต้ท้องรถ', 'leak'],
    severity: 'warning',
    severityTitleTh: '🟡 ควรนำเข้าตรวจเช็ก (มีคราบน้ำมันรั่วซึม)',
    severityDescriptionTh: 'พบรอยน้ำมันเครื่อง น้ำมันเกียร์ หรือน้ำมันพาวเวอร์หยดนองพื้นใต้ท้องรถขณะจอด',
    primaryCausesTh: [
      'ซีลหน้าเครื่อง / ซีลท้ายเกียร์เสื่อมสภาพตามอายุยาง',
      'ประเก็นฝาวาล์ว (Rocker Cover Gasket) กรอบแข็ง',
      'น็อตถ่ายน้ำมันเครื่องซีลยางเสื่อม',
      'ซีลปั๊มพาวเวอร์รั่ว'
    ],
    affectedPartsTh: ['ประเก็นฝาวาล์ว', 'ซีลหน้าเครื่อง', 'ซีลท้ายเกียร์', 'โอริงก้านวัด'],
    solutionsTh: [
      'ใช้กระดาษซับดูสีของน้ำมันที่หยด (สีน้ำตาล/ดำ=น้ำมันเครื่อง, สีแดง=น้ำมันเกียร์/พาวเวอร์, สีชมพู/แดงใส=น้ำคูลแลนท์)',
      'ล้างทำความสะอาดห้องเครื่องเพื่อหาร่องรอยจุดรั่วซึมที่แท้จริง',
      'อัดเปลี่ยนซีลยางและประเก็นตรงรุ่น'
    ],
    mechanicAdviceTh: 'บอกช่างว่า: "มีคราบน้ำมันหยดใต้ท้องรถ ช่วยขึ้นฮ้อยส์ยกรถเช็กจุดรั่วซึมประเก็นฝาวาล์วและซีลเกียร์ครับ"',
    estimatedCostThb: { min: 600, max: 4500, note: 'ประเก็นฝาวาล์วแท้ 400-800 บาท / ซีลท้ายเกียร์ค่าแรงยกเกียร์ประมาณ 2,500-4,500 บาท' },
    diyFeasibilityTh: 'ปานกลาง (พอทำเองได้)',
    toyotaModelTipsTh: 'Toyota Wish และ Vios 1NZ มักพบประเก็นฝาวาล์วกรอบแข็งทำให้คราบน้ำมันซึมลงเบ้าหัวเทียน',
    urgencyDaysTh: 'ภายใน 7 วัน'
  }
];

// Fallback Diagnostic Report for unknown/custom input
export const DEFAULT_FALLBACK_DIAGNOSIS: KeywordRule = {
  keywords: [],
  severity: 'safe',
  severityTitleTh: '🟢 เฝ้าระวัง / ตรวจสอบระบบทั่วไป',
  severityDescriptionTh: 'จากการประมวลผลข้อมูล อาการที่คุณระบุยังไม่ตรงกับรหัสวิเคราะห์ขัดข้องวิกฤตรุนแรง แนะนำให้สังเกตอาการเพิ่มเติมหรือนำรถเข้าตรวจเช็กตามระยะทางปกติ',
  primaryCausesTh: [
    'อาจเกิดจากคราบฝุ่นละอองสะสมในกรองอากาศหรือลิ้นปีกผีเสื้อ',
    'แรงดันลมยาง หรือศูนย์ล้อไม่สมดุล',
    'ระดับน้ำมันเครื่อง หรือน้ำหล่อเย็นพรวดเล็กน้อย',
    'ความชื้นในอากาศส่งผลต่อเซนเซอร์ชั่วคราว'
  ],
  affectedPartsTh: ['กรองอากาศ', 'น้ำมันเครื่อง', 'หัวเทียน', 'เซนเซอร์ทั่วไป'],
  solutionsTh: [
    'ตรวจสอบระดับน้ำมันเครื่อง น้ำหล่อเย็น และน้ำมันเบรกให้อยู่ในระดับ F หรือ MAX',
    'ตรวจวัดแรงดันลมยางตามสเปกข้างประตูรถ',
    'หากมีไฟเตือน Check Engine โชว์ ให้ลองใช้ OBD-2 Scanner เสียบสแกนดูรหัส DTC',
    'ทดลองขับขี่และสังเกตว่ามีเสียงดังหรืออาการสั่นสะดุดจังหวะใด'
  ],
  mechanicAdviceTh: 'บอกช่างว่า: "อยากให้นำรถขึ้นตรวจเช็กสภาพทั่วไป 24 รายการ (Toyota General Health Check) ครับ"',
  estimatedCostThb: { min: 300, max: 1500, note: 'ค่าตรวจเช็กสแกนโค้ดทั่วไปประมาณ 300-500 บาท' },
  diyFeasibilityTh: 'ง่าย (ทำเองได้)',
  toyotaModelTipsTh: 'รถยนต์ Toyota ขึ้นชื่อเรื่องความทนทานและการซ่อมบำรุงที่ง่ายดาย อะไหล่แท้มีรองรับทุกศูนย์บริการทั่วประเทศ',
  urgencyDaysTh: 'ตามระยะทางปกติ (ทุก 10,000 กม.)'
};

// Main Client-Side Diagnostic Mock Engine
export function runDiagnosticEngine(
  modelId: string,
  year: number,
  symptomText: string,
  obdCodeInput?: string
): DiagnosticResult {
  const selectedModel = TOYOTA_MODELS.find((m) => m.id === modelId) || TOYOTA_MODELS[0];
  const cleanCode = (obdCodeInput || '').trim().toUpperCase();
  const cleanSymptom = (symptomText || '').toLowerCase();

  let matchedOBD: OBD2CodeInfo | null = null;
  let matchedKeywordRule: KeywordRule | null = null;

  // 1. Check direct OBD-2 Code Match first
  if (cleanCode && OBD2_CODES[cleanCode]) {
    matchedOBD = OBD2_CODES[cleanCode];
  } else if (cleanCode) {
    // Try finding code inside symptom text or partial code
    const foundCodeKey = Object.keys(OBD2_CODES).find((code) => cleanCode.includes(code) || cleanSymptom.includes(code.toLowerCase()));
    if (foundCodeKey) {
      matchedOBD = OBD2_CODES[foundCodeKey];
    }
  }

  // 2. Check Keyword Matching if no direct OBD match or to combine
  if (!matchedOBD) {
    for (const rule of KEYWORD_RULES) {
      const match = rule.keywords.some((kw) => cleanSymptom.includes(kw.toLowerCase()));
      if (match) {
        matchedKeywordRule = rule;
        break;
      }
    }
  }

  // Build current formatted Thai timestamp
  const now = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  const formattedTimestamp = now.toLocaleDateString('th-TH', dateOptions) + ' น.';
  const scanId = 'TYT-' + Math.floor(100000 + Math.random() * 900000);

  if (matchedOBD) {
    return {
      id: scanId,
      timestamp: formattedTimestamp,
      model: selectedModel.name,
      year: year,
      engineType: selectedModel.popularEngines[0],
      symptomSummary: symptomText || `สแกนรหัส OBD-2: ${matchedOBD.code}`,
      obdCodeEntered: matchedOBD.code,
      severity: matchedOBD.severity,
      severityTitleTh: matchedOBD.severityTh,
      severityDescriptionTh: matchedOBD.descriptionTh,
      primaryCausesTh: matchedOBD.possibleCausesTh,
      affectedPartsTh: matchedOBD.relatedPartsTh,
      solutionsTh: matchedOBD.solutionsTh,
      mechanicAdviceTh: `บอกช่าง: "สแกนพบโค้ด OBD-2 ${matchedOBD.code} (${matchedOBD.titleTh}) ช่วยตรวจเช็กส่วนที่เกี่ยวข้องตามคำแนะนำครับ"`,
      estimatedCostThb: {
        min: matchedOBD.estimatedCostThb.min,
        max: matchedOBD.estimatedCostThb.max,
        note: `ประมาณการค่าอะไหล่แท้/เทียบ และค่าแรงเปลี่ยนเฉพาะจุด`,
      },
      diyFeasibilityTh: matchedOBD.severity === 'safe' ? 'ง่าย (ทำเองได้)' : matchedOBD.severity === 'warning' ? 'ปานกลาง (พอทำเองได้)' : 'ยาก (ควรหาช่าง)',
      toyotaModelTipsTh: matchedOBD.toyotaSpecificNoteTh || selectedModel.commonQuirksTh,
      urgencyDaysTh: matchedOBD.severity === 'critical' ? 'รีบแก้ไขทันที (1-2 วัน)' : 'ภายใน 5-7 วัน',
    };
  }

  const ruleToUse = matchedKeywordRule || DEFAULT_FALLBACK_DIAGNOSIS;

  return {
    id: scanId,
    timestamp: formattedTimestamp,
    model: selectedModel.name,
    year: year,
    engineType: selectedModel.popularEngines[0],
    symptomSummary: symptomText || 'วิเคราะห์ตามสภาพทั่วไป',
    obdCodeEntered: obdCodeInput || undefined,
    severity: ruleToUse.severity,
    severityTitleTh: ruleToUse.severityTitleTh,
    severityDescriptionTh: ruleToUse.severityDescriptionTh,
    primaryCausesTh: ruleToUse.primaryCausesTh,
    affectedPartsTh: ruleToUse.affectedPartsTh,
    solutionsTh: ruleToUse.solutionsTh,
    mechanicAdviceTh: ruleToUse.mechanicAdviceTh,
    estimatedCostThb: ruleToUse.estimatedCostThb,
    diyFeasibilityTh: ruleToUse.diyFeasibilityTh,
    toyotaModelTipsTh: ruleToUse.toyotaModelTipsTh || selectedModel.commonQuirksTh,
    urgencyDaysTh: ruleToUse.urgencyDaysTh,
  };
}
