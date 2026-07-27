import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Get API key from process.env (supports GEMINI_API_KEY or VITE_GEMINI_API_KEY)
  const rawApiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || "";
  const apiKey = rawApiKey.trim().replace(/^["']|["']$/g, "");

  // Initialize Gemini Client safely
  let ai: GoogleGenAI | null = null;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // API Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", aiEnabled: !!ai });
  });

  // API AI Deep Diagnostic Route
  app.post("/api/diagnose", async (req, res) => {
    try {
      const { model, year, symptom, obdCode } = req.body;

      if (!ai) {
        return res.status(503).json({
          error: "AI_NOT_CONFIGURED",
          message: "Gemini API key is not configured. Falling back to local diagnostic engine.",
        });
      }

      const prompt = `คุณคือช่างผู้เชี่ยวชาญการวิเคราะห์และซ่อมแซมรถยนต์ Toyota ระดับ Senior Master Technician

ข้อมูลรถยนต์:
- รุ่น: Toyota ${model || "ไม่ระบุ"}
- ปีค.ศ.: ${year || "ไม่ระบุ"}
- รหัส OBD-2: ${obdCode || "ไม่มี"}
- อาการที่ผู้ใช้แจ้ง: "${symptom || "ไม่ระบุ"}"

กรุณาวิเคราะห์อาการเสียอย่างละเอียดและตอบกลับมาในรูปแบบ JSON ตามโครงสร้างนี้เท่านั้น (ห้ามใส่ Markdown code block นอกเหนือจาก JSON):
{
  "severity": "critical" | "warning" | "safe",
  "severityTitleTh": "คำสรุปความรุนแรง เช่น 🔴 อันตรายมาก (ควรหยุดรถตรวจเช็ก)",
  "severityDescriptionTh": "คำอธิบายระดับความรุนแรงและผลกระทบย่อๆ",
  "primaryCausesTh": ["สาเหตุที่เป็นไปได้ 1", "สาเหตุที่เป็นไปได้ 2", "สาเหตุที่เป็นไปได้ 3"],
  "affectedPartsTh": ["อะไหล่ที่เกี่ยวข้อง 1", "อะไหล่ 2"],
  "solutionsTh": ["ขั้นตอนแก้ไข 1", "ขั้นตอนแก้ไข 2", "ขั้นตอนแก้ไข 3"],
  "mechanicAdviceTh": "ข้อแนะนำสิ่งที่จะสื่อสารกับช่างซ่อม",
  "estimatedCostThb": {
    "min": 1500,
    "max": 4500,
    "note": "คำอธิบายค่าใช้จ่ายอะไหล่และค่าแรงโดยประมาณ"
  },
  "diyFeasibilityTh": "ง่าย (ทำเองได้)" | "ปานกลาง (พอทำเองได้)" | "ยาก (ควรหาช่าง)",
  "toyotaModelTipsTh": "เกร็ดความรู้เฉพาะรุ่น Toyota นี้ หรือข้อควรระวังพิเศษ",
  "urgencyDaysTh": "ระยะเวลาที่ควรนำรถเข้าซ่อม"
}`;

      let responseText = "";
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });
        responseText = response.text || "";
      } catch (genError) {
        console.warn("Error generating with gemini-2.5-flash, trying fallback:", genError);
        const response = await ai.models.generateContent({
          model: "gemini-1.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });
        responseText = response.text || "";
      }

      if (!responseText) {
        throw new Error("Empty response from AI model");
      }

      const parsedData = JSON.parse(responseText);
      return res.json({ success: true, diagnosis: parsedData });
    } catch (err: any) {
      console.error("Diagnostic AI error:", err);
      return res.status(500).json({
        error: "AI_DIAGNOSTIC_FAILED",
        message: err.message || "Failed to process AI diagnosis",
      });
    }
  });

  // Vite middleware or Static files serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Toyota AutoDoctor Server running on http://localhost:${PORT}`);
  });
}

startServer();
