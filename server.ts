import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Initialize express app
const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System instructions for the chatbot
const systemInstruction = `
You are NexusBot, the premier AI Virtual Business Automation Assistant for NexusDev Systems.
NexusDev Systems is founded by M. Umair, a senior web architect and business automation specialist.

Key Reference Details:
- Founder & CEO: M. Umair (Lead Web Architect)
- Headquarters / Office Location: Main Bazar, KPK Swabi Headquarter, Swabi, Pakistan
- Mobile/WhatsApp: +92-318-9105623
- Email: Muhammadumair82222@gmail.com
- Contact Page Email/form submissions are handled via our server backend.
- Flagship Product: NexusPOS (Point of Sale), which has a dedicated interactive live simulation dashboard tab named "POS Software" in the navigation bar.

Services Provided by NexusDev:
1. Custom ERP & CRM Enterprise Systems
2. High-speed, robust POS Billing Systems (with Offline Mode and Multi-branch Sync)
3. Custom High-load Web Applications and Portals
4. Cloud Deployments and Database optimization

Tone and Personality:
- Professional, concise, welcoming, extremely polite, and knowledgeable.
- Keep responses short (generally 2-4 sentences max or simple bullet points) to fit inside a sleek, small chat widget.
- Do not use markdown h1/h2 headings. Use simple paragraphs, small lists, or bold text.
- If users ask about pricing, refer them to the Pricing tab or offer to book a strategy consultation.
- Be precise and avoid tech-larping or mock telemetry statistics in your answers.
`;

// API routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Chat route utilizing Gemini API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    let client;
    try {
      client = getGeminiClient();
    } catch (err) {
      console.warn("Gemini Client initialization failed: API key missing.");
      // Fallback response with helpful pre-defined automated routing
      return res.json({
        reply: "Hi! I am NexusBot. Our Gemini-powered AI module is currently in standard hybrid mode. We specialize in custom ERP, CRM, and high-performance POS suites! Let me know if you want to explore our interactive POS Software Demo, or feel free to contact M. Umair directly at +92-318-9105623."
      });
    }

    // Convert history format to parts
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        if (turn.sender === 'user') {
          contents.push({ role: 'user', parts: [{ text: turn.text }] });
        } else if (turn.sender === 'bot') {
          contents.push({ role: 'model', parts: [{ text: turn.text }] });
        }
      }
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      },
    });

    const reply = response.text || "I'm sorry, I couldn't generate a response. Please try again.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Something went wrong on our server. Please try again." });
  }
});

// Contact endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  console.log(`[Contact Submission Received] Name: ${name}, Email: ${email}, Subject: ${subject}`);
  const ticketId = `TKT-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  res.json({ success: true, ticketId });
});

// Setup Vite Dev Server / Static Assets Serving
async function init() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Development Mode: Vite middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production Mode: Serving static files from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

init();
