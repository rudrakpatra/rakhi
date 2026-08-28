import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// In-memory session store for brother-sister Rakhi interactions
interface RakhiSession {
  id: string;
  brotherName: string;
  sisterName: string;
  wristPhoto: string; // Base64 or sample URL
  brotherMessage?: string;
  rakhiId?: string;
  rakhiName?: string;
  rakhiPrompt?: string;
  sisterBlessing?: string;
  status: "waiting" | "tied";
  resultPhoto?: string;
  createdAt: number;
  completedAt?: number;
}

const sessions = new Map<string, RakhiSession>();

// Initialize Gemini SDK lazily
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload size for base64 camera images
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ extended: true, limit: "25mb" }));

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Create or save Rakhi session
  app.post("/api/session", (req, res) => {
    try {
      const { id, brotherName, sisterName, wristPhoto, brotherMessage } = req.body;
      const sessionId = id || `rakhi_${Math.random().toString(36).substring(2, 9)}`;
      
      const newSession: RakhiSession = {
        id: sessionId,
        brotherName: brotherName || "Brother",
        sisterName: sisterName || "Sister",
        wristPhoto: wristPhoto || "",
        brotherMessage: brotherMessage || "Happy Raksha Bandhan, Di! Here is my wrist waiting for your Rakhi 🌸",
        status: "waiting",
        createdAt: Date.now(),
      };

      sessions.set(sessionId, newSession);
      res.json({ success: true, session: newSession });
    } catch (error) {
      console.error("Error creating session:", error);
      res.status(500).json({ error: "Failed to create session" });
    }
  });

  // Get Rakhi session
  app.get("/api/session/:id", (req, res) => {
    const { id } = req.params;
    const session = sessions.get(id);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }
    res.json({ success: true, session });
  });

  // AI Rakhi Tying & Image Generation Endpoint
  app.post("/api/tie-rakhi", async (req, res) => {
    try {
      const {
        sessionId,
        wristPhoto,
        rakhiName,
        rakhiDescription,
        sisterBlessing,
        sisterName,
      } = req.body;

      let generatedImage: string | null = null;
      const ai = getGeminiClient();

      if (ai && wristPhoto && wristPhoto.startsWith("data:image")) {
        try {
          const mimeMatch = wristPhoto.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
          if (mimeMatch) {
            const mimeType = mimeMatch[1];
            const base64Data = mimeMatch[2];

            const prompt = `This is a photograph of a human wrist. Edit and composite this image so that an authentic, beautifully detailed Indian Rakhi is tied securely around this exact wrist on the skin for Raksha Bandhan festival.
Rakhi design details: ${rakhiName}. Specific features: ${rakhiDescription || "Traditional silk moli red and yellow threads, ornate centerpiece, golden embellishments, perfectly wrapped around the wrist with tied knot and soft realistic shadow on the skin"}.
Requirements:
1. Maintain the natural skin tone, lighting, hand posture, and wrist texture from the original photo.
2. The Rakhi thread (moli) must wrap naturally around the wrist contour with realistic tension, depth, and drop shadow.
3. The centerpiece should rest gracefully on the upper wrist surface.
4. Keep the output photorealistic, authentic, festive, and high quality.`;

            // Try image editing with gemini-3.1-flash-lite-image
            const response = await ai.models.generateContent({
              model: "gemini-3.1-flash-lite-image",
              contents: {
                parts: [
                  {
                    inlineData: {
                      data: base64Data,
                      mimeType: mimeType,
                    },
                  },
                  {
                    text: prompt,
                  },
                ],
              },
            });

            if (response.candidates && response.candidates[0]?.content?.parts) {
              for (const part of response.candidates[0].content.parts) {
                if (part.inlineData && part.inlineData.data) {
                  generatedImage = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
                  break;
                }
              }
            }
          }
        } catch (aiErr) {
          console.warn("AI generation attempt notice:", (aiErr as Error)?.message || aiErr);
        }
      }

      // If session exists in store, update it
      if (sessionId && sessions.has(sessionId)) {
        const session = sessions.get(sessionId)!;
        session.status = "tied";
        session.rakhiName = rakhiName;
        session.rakhiPrompt = rakhiDescription;
        session.sisterBlessing = sisterBlessing;
        if (sisterName) session.sisterName = sisterName;
        if (generatedImage) session.resultPhoto = generatedImage;
        session.completedAt = Date.now();
        sessions.set(sessionId, session);
      }

      res.json({
        success: true,
        generatedImage,
        message: "Rakhi tied successfully!",
      });
    } catch (error) {
      console.error("Error tying rakhi:", error);
      res.status(500).json({ error: "Failed to process rakhi tying" });
    }
  });

  // AI Blessing Generator for Sister
  app.post("/api/generate-blessing", async (req, res) => {
    try {
      const { brotherName, sisterName, tone } = req.body;
      const ai = getGeminiClient();

      if (ai) {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: `Write a heartwarming, emotional, and authentic Raksha Bandhan blessing message from sister "${sisterName || "Sister"}" to her dear brother "${brotherName || "Bhai"}".
Tone: ${tone || "loving, traditional, and uplifting with blessings for health, success, and perpetual bond"}. Keep it within 2-3 sentences with warm emojis.`,
        });
        return res.json({ blessing: response.text?.trim() });
      }

      // Default blessings if AI key is pending
      const defaultBlessings = [
        `Dearest ${brotherName || "Bhai"}, on this sacred Raksha Bandhan, I tie this thread of love and protection. May happiness, prosperity, and success follow you in every step you take! 🌸✨`,
        `Happy Raksha Bandhan to my wonderful brother ${brotherName || "Bhai"}! Distance can never change the bond we share. Always blessed, always protected! 🪔💖`,
        `To the best brother in the world: thank you for always having my back. May our bond grow stronger with every passing year. Love you always! 🎁🎉`,
      ];
      const randomBlessing = defaultBlessings[Math.floor(Math.random() * defaultBlessings.length)];
      res.json({ blessing: randomBlessing });
    } catch (error) {
      console.error("Blessing error:", error);
      res.status(500).json({ error: "Failed to generate blessing" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
