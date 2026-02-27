// ─── MedAI Agent — Multi-Provider Backend Proxy ───────────────────────────────
// Supports: Groq (FREE), Google Gemini (FREE), OpenAI, Anthropic Claude
// Set AI_PROVIDER in .env to switch between them.
//
// Free tiers:
//   Groq      → https://console.groq.com        (free, very fast)
//   Gemini    → https://aistudio.google.com     (free tier available)
//   OpenAI    → https://platform.openai.com     (paid, $5 free credit)
//   Anthropic → https://console.anthropic.com   (paid, $5 free credit)

require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const fetch   = require("node-fetch");

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000"],
}));
app.use(express.json({ limit: "20mb" }));

// ── Provider Configuration ────────────────────────────────
const PROVIDERS = {
  groq: {
    name:    "Groq (Free)",
    url:     "https://api.groq.com/openai/v1/chat/completions",
    model:   process.env.GROQ_MODEL    || "llama3-70b-8192",
    apiKey:  process.env.GROQ_API_KEY,
    format:  "openai",
  },
  gemini: {
    name:    "Google Gemini (Free)",
    url:     `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-2.0-flash"}:generateContent`,
    model:   process.env.GEMINI_MODEL  || "gemini-2.0-flash",
    apiKey:  process.env.GEMINI_API_KEY,
    format:  "gemini",
  },
  openai: {
    name:    "OpenAI GPT",
    url:     "https://api.openai.com/v1/chat/completions",
    model:   process.env.OPENAI_MODEL  || "gpt-3.5-turbo",
    apiKey:  process.env.OPENAI_API_KEY,
    format:  "openai",
  },
  anthropic: {
    name:    "Anthropic Claude",
    url:     "https://api.anthropic.com/v1/messages",
    model:   process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514",
    apiKey:  process.env.ANTHROPIC_API_KEY,
    format:  "anthropic",
  },
};

const ACTIVE_PROVIDER = (process.env.AI_PROVIDER || "groq").toLowerCase();

// ── Format Adapters ───────────────────────────────────────

// Convert our standard request → OpenAI/Groq format
function toOpenAI(provider, { system, messages, max_tokens }) {
  const msgs = [];
  if (system) msgs.push({ role: "system", content: system });
  msgs.push(...messages);
  return {
    url:  provider.url,
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify({
      model:      provider.model,
      messages:   msgs,
      max_tokens: max_tokens || 1200,
    }),
  };
}

// Convert our standard request → Anthropic format
function toAnthropic(provider, { system, messages, max_tokens }) {
  return {
    url:  provider.url,
    headers: {
      "Content-Type":      "application/json",
      "x-api-key":         provider.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model:      provider.model,
      system,
      messages,
      max_tokens: max_tokens || 1200,
    }),
  };
}

// Convert our standard request → Gemini format
function toGemini(provider, { system, messages, max_tokens }) {
  // Flatten system + user messages into Gemini's parts format
  const parts = [];
  if (system) parts.push({ text: `System instructions: ${system}\n\n` });

  messages.forEach((msg) => {
    if (typeof msg.content === "string") {
      parts.push({ text: msg.content });
    } else if (Array.isArray(msg.content)) {
      // Handle image/document content for prescription upload
      msg.content.forEach((block) => {
        if (block.type === "text")  parts.push({ text: block.text });
        if (block.type === "image") {
          parts.push({
            inlineData: { mimeType: block.source.media_type, data: block.source.data },
          });
        }
      });
    }
  });

  return {
    url:  `${provider.url}?key=${provider.apiKey}`,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { maxOutputTokens: max_tokens || 1200 },
    }),
  };
}

// Extract plain text from any provider response
function extractText(providerFormat, data) {
  if (providerFormat === "openai") {
    return data.choices?.[0]?.message?.content || "";
  }
  if (providerFormat === "anthropic") {
    return data.content?.filter((b) => b.type === "text").map((b) => b.text).join("") || "";
  }
  if (providerFormat === "gemini") {
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  }
  return "";
}

// ── Health check ──────────────────────────────────────────
app.get("/", (req, res) => {
  const p = PROVIDERS[ACTIVE_PROVIDER];
  res.json({
    status:   "MedAI Server running ✅",
    provider: p?.name || "Unknown",
    model:    p?.model || "Unknown",
    keySet:   !!p?.apiKey,
  });
});

// ── Provider info route (for frontend display) ────────────
app.get("/api/provider", (req, res) => {
  const p = PROVIDERS[ACTIVE_PROVIDER];
  res.json({
    id:    ACTIVE_PROVIDER,
    name:  p?.name  || "Unknown",
    model: p?.model || "Unknown",
    ready: !!p?.apiKey,
  });
});

// ── Main proxy route ──────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  const provider = PROVIDERS[ACTIVE_PROVIDER];

  if (!provider) {
    return res.status(400).json({ error: `Unknown provider: "${ACTIVE_PROVIDER}". Check AI_PROVIDER in .env` });
  }
  if (!provider.apiKey) {
    return res.status(500).json({
      error: `API key not set for provider "${ACTIVE_PROVIDER}". Check your .env file.`,
    });
  }

  try {
    let reqConfig;
    if (provider.format === "openai")    reqConfig = toOpenAI(provider, req.body);
    else if (provider.format === "anthropic") reqConfig = toAnthropic(provider, req.body);
    else if (provider.format === "gemini")    reqConfig = toGemini(provider, req.body);

    const response = await fetch(reqConfig.url, {
      method:  "POST",
      headers: reqConfig.headers,
      body:    reqConfig.body,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`[${ACTIVE_PROVIDER}] API error:`, JSON.stringify(data));
      return res.status(response.status).json({
        error: data?.error?.message || data?.message || "Provider API error",
      });
    }

    // Normalize all responses to { text: "..." }
    const text = extractText(provider.format, data);
    res.json({ content: [{ type: "text", text }] });

  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(500).json({ error: `Server error: ${err.message}` });
  }
});

// ── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
  const p = PROVIDERS[ACTIVE_PROVIDER];
  console.log(`\n🧬 MedAI Server → http://localhost:${PORT}`);
  console.log(`   Provider : ${p?.name  || "Unknown"}`);
  console.log(`   Model    : ${p?.model || "Unknown"}`);
  console.log(`   API Key  : ${p?.apiKey ? "✅ Set" : "❌ NOT SET — add to server/.env"}`);
  console.log(`\n   Change provider: set AI_PROVIDER in server/.env\n`);
});
