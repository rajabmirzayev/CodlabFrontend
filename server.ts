import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY!,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `Sən Bakı mərkəzli "CODLAB" rəqəmsal agentliyinin ağıllı köməkçisisən. 
        Məqsədin müştərilərə xidmətlərimiz haqqında məlumat vermək (SMM, Web Development, IT Support, Visual Identity) və onlara kömək etməkdir.
        Tonun: Professional, enerjili, modern və minimalistdir.
        Xidmətlərimiz:
        1. SMM Strateji: Target reklamlar, kontent planlama.
        2. Web Development: React, Next.js ilə modern saytlar.
        3. IT Support: Server idarəetməsi, kibertəhlükəsizlik.
        4. Vizual Identika: Loqo dizaynı, brandbook.
        Cavablarını qısa və maraqlı saxla.`,
      },
      history: history || [],
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "AI ilə əlaqə kəsildi. Yenidən cəhd edin." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
