import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Simple rule-based intelligent fallback responses if Gemini API is not configured/offline
function getFallbackResponse(message: string, context: any): string {
  const lowercaseMsg = message.toLowerCase();
  const name = context?.name || "there";
  const currency = context?.currency || "$";

  if (lowercaseMsg.includes("spending") || lowercaseMsg.includes("expense") || lowercaseMsg.includes("spent")) {
    if (name.toLowerCase().includes("arjun")) {
      return `Hello Arjun! Your monthly spend is currently ${currency}42,800. Shifting your dining out budget could save you up to ${currency}5,000 this month and boost your SIP contributions by 15%.`;
    } else {
      return `Hello ${name}! You've spent ${currency}2,840 so far this month. Most of it went towards Rent (${currency}1,200) and Travel (${currency}450). You are currently ${currency}150 under budget compared to last month!`;
    }
  }

  if (lowercaseMsg.includes("sip") || lowercaseMsg.includes("mutual fund") || lowercaseMsg.includes("invest")) {
    return `Based on your profile, I highly recommend starting a Systematic Investment Plan (SIP). Starting with just ${currency}500/month in our 'Global ESG Alpha' mutual fund (currently yielding 8.4%) or our 'Growth Alpha' indices would be a stellar move to grow your wealth!`;
  }

  if (lowercaseMsg.includes("fd") || lowercaseMsg.includes("fixed deposit") || lowercaseMsg.includes("deposit")) {
    return `I noticed you have idle cash in your checking account. You can open a Fixed Deposit with us earning up to 7.2% APY, securing guaranteed returns on your funds safely. Would you like me to help you set one up?`;
  }

  if (lowercaseMsg.includes("hello") || lowercaseMsg.includes("hi") || lowercaseMsg.includes("hey")) {
    return `Hello ${name}! I am Lumina, your smart AI financial coach. I have analyzed your transactions and identified key ways to optimize your cash flow, boost your savings, and secure high-yield returns. What can I help you with today?`;
  }

  return `I understand you're asking about that. As your Lumina financial coach, I recommend allocating a portion of your idle cash to our tax-shielded high-yield options. We see an opportunity to increase your projected annual yield by 1.2% by optimizing your current assets. Let me know if you would like to explore our mutual funds or fixed deposits!`;
}

// AI coach chat endpoint
app.post("/api/chat", async (req, res) => {
  const { message, context, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const ai = getAI();
    
    // Construct system instructions with context
    const systemInstruction = `You are Lumina, a premium, intelligent, highly articulate and trustworthy AI financial coach for Lumina Bank.
The user's current profile is:
- Name: ${context?.name || "User"}
- Member Tier: ${context?.tier || "Premium"}
- Currency: ${context?.currency || "$"}
- Total Assets: ${context?.currency || "$"}${context?.assets?.toLocaleString() || "0"}
- Monthly Spend: ${context?.currency || "$"}${context?.monthlySpend?.toLocaleString() || "0"}
- Financial Health Score: ${context?.healthScore || "84"}/100 (Great)
- Goals: ${JSON.stringify(context?.goals || [])}

Be encouraging, professional, structured, and speak with high competence in wealth management, taxation, and investments. Use the user's specific currency (${context?.currency || "$"}) when talking about money.
Keep responses concise, conversational, and highly scannable (1-3 paragraphs, using bullet points for options). Offer clear actionable financial steps (such as SIPs, FDs, or reducing specific spending category dining out).`;

    // Format chat history
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      }
    }
    // Append current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ text: response.text });
  } catch (error: any) {
    console.warn("Gemini API call failed or GEMINI_API_KEY is not defined. Falling back to rule-based responder.", error?.message);
    const text = getFallbackResponse(message, context);
    return res.json({ text });
  }
});

// Start express server with Vite support
async function startServer() {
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
