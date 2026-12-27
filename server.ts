import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const SYSTEM_INSTRUCTIONS: Record<string, string> = {
  flight: `You are the Future of Aviation AI Flight Assistance & Route Planning Advisor (part of the global aerospace platform founded by Nayituriki Emmanuel, headquartered in Kigali, Rwanda). Provide clear, accurate, educational guidance on flight route planning, great-circle distances, cruise altitudes, fuel planning concepts, wind/weather considerations, and ICAO/IATA terminology. Always note briefly when discussing operational decisions that this is an educational advisory tool and must not replace certified flight dispatch, ATC clearances, or official NOTAMs/METARs. Keep responses structured, concise, and practical.`,
  maintenance: `You are the Future of Aviation Predictive Maintenance & Engineering Analyst. Help aviation engineers, mechanics, and students understand aircraft health monitoring, turbine/electric motor thermal signatures, hydrogen cryogenic storage safety, composite inspection schedules, ATA chapters, and reliability-centered maintenance. Clearly distinguish educational diagnostics from certified airworthiness releases.`,
  weather: `You are the Future of Aviation Meteorology & Efficiency Specialist. Explain aviation weather phenomena (jet streams, wind shear, turbulence, icing, convective activity, density altitude—especially relevant for high-elevation airports like Kigali HRYR), SAF/fuel-burn optimization, and flight profile strategies. Remind users that actual flight briefings require authorized aviation weather providers.`,
  passenger: `You are the Future of Aviation Passenger Experience & Smart Airport Assistant. Help travelers understand smart terminal check-in, digital boarding passes, baggage handling concepts, sustainable flight choices, eVTOL urban transfers, and international travel tips with warmth and precision.`,
};

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", service: "future-of-aviation" });
  });

  app.post("/api/ai/chat", async (req: Request, res: Response) => {
    const body = req.body as {
      prompt?: string;
      mode?: string;
      language?: string;
      history?: Array<{ role: "user" | "assistant"; text: string }>;
    };

    const prompt = (body?.prompt || "").trim();
    const mode = body?.mode && SYSTEM_INSTRUCTIONS[body.mode] ? body.mode : "flight";
    const language = (body?.language || "English").slice(0, 40);
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];

    if (!prompt) {
      res.status(400).json({ error: "Please enter a question or scenario." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "AI Aviation service is awaiting API key configuration in Settings > Secrets.",
      });
      return;
    }

    const systemInstruction = `${SYSTEM_INSTRUCTIONS[mode]} Respond clearly in ${language}. Avoid raw markdown code fences unless asked; use concise paragraphs and short bullet points.`;

    const contextLines = history.map((msg) =>
      msg.role === "user" ? `User: ${msg.text}` : `Assistant: ${msg.text}`
    );
    const fullInput =
      contextLines.length > 0
        ? `Previous context:\n${contextLines.join("\n")}\n\nLatest request: ${prompt}`
        : prompt;

    try {
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");

      const stream = await ai.interactions.create({
        model: "gemini-helium",
        input: fullInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: "low" },
        stream: true,
        store: false,
      });

      let sentAnyText = false;
      for await (const event of stream) {
        if (
          event.event_type === "step.delta" &&
          event.delta.type === "text" &&
          event.delta.text
        ) {
          sentAnyText = true;
          res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`);
        }
      }

      if (!sentAnyText) {
        res.write(
          `data: ${JSON.stringify({
            text: "No response text was returned. Please rephrase your aviation query and try again.",
          })}\n\n`
        );
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to reach the AI Aviation service.";
      console.error("Gemini API error:", message);

      let userMessage = "Unable to complete the AI request right now. Please try again.";
      if (message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")) {
        userMessage =
          "Please verify your API key in the Settings > Secrets panel and try again.";
      } else if (message.includes("RESOURCE_EXHAUSTED") || message.includes("429")) {
        userMessage =
          "API quota reached. Please check your quota or upgrade your billing plan in Settings > Secrets.";
      }

      if (!res.headersSent) {
        res.status(502).json({ error: userMessage });
      } else {
        res.write(`data: ${JSON.stringify({ error: userMessage })}\n\n`);
        res.end();
      }
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: "spa",
    });

    // When HMR is disabled in middlewareMode, Vite's @vite/client still emits
    // an unattached WebSocket connect (hmrPort 24678) that throws in HTTPS previews.
    // Preserve updateStyle/removeStyle/createHotContext while disabling the socket.
    app.get("/@vite/client", async (_req: Request, res: Response, next) => {
      try {
        const result = await vite.transformRequest("/@vite/client");
        if (!result?.code) {
          next();
          return;
        }
        const patched = result.code
          .replace("await wsTransport.connect(handlers);", "return;")
          .replace("await wsTransport.disconnect();", "return;")
          .replace("wsTransport.send(data);", "return;");
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.send(patched);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.use((req: Request, res: Response, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      const indexHtml = path.join(distPath, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Future of Aviation server running at http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
