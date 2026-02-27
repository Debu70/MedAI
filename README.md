# 🧬 MedAI Agent v2 — Multi-Provider AI Support

Works with **FREE** AI providers — no paid API needed!

---

## 🆓 Supported AI Providers

| Provider | Cost | Speed | Sign Up |
|----------|------|-------|---------|
| 🟢 **Groq** (default) | **FREE** | ⚡ Very fast | https://console.groq.com |
| 🔵 **Google Gemini** | **FREE** tier | Fast | https://aistudio.google.com |
| 🟡 OpenAI GPT | Paid (~$5 free credit) | Fast | https://platform.openai.com |
| 🟣 Anthropic Claude | Paid (~$5 free credit) | Fast | https://console.anthropic.com |

> **Recommendation for beginners: Use Groq — it's completely free, no credit card needed, and very fast.**

---

## 📁 Project Structure

```
medai-v2/
├── server/              ← Backend proxy (Node.js + Express)
│   ├── index.js         ← Multi-provider router
│   ├── .env.example     ← Copy to .env, add your key
│   └── package.json
│
├── client/              ← Frontend (React + Vite)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── index.jsx
│       ├── components/  ← Header, TabBar, Badge, etc.
│       ├── pages/       ← 5 tab screens
│       ├── data/        ← Static data
│       ├── utils/       ← claudeApi.js, prompts.js
│       └── styles/
│
└── README.md
```

---

## 🚀 Setup (Step by Step)

### STEP 1 — Get a FREE API Key

#### Option A: Groq (Recommended — 100% Free)
1. Go to https://console.groq.com
2. Sign up with Google or email
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

#### Option B: Google Gemini (Free tier)
1. Go to https://aistudio.google.com
2. Sign in with Google account
3. Click **Get API Key** → **Create API Key**
4. Copy the key

---

### STEP 2 — Configure the Server

Navigate to the server folder:
```bash
cd server
```

Copy the env file:
```bash
copy .env.example .env
```
*(Mac/Linux: `cp .env.example .env`)*

Open `.env` in VS Code and set your provider and key:

**For Groq (free):**
```
AI_PROVIDER=groq
GROQ_API_KEY=gsk_your_key_here
```

**For Gemini (free):**
```
AI_PROVIDER=gemini
GEMINI_API_KEY=AIza_your_key_here
```

Install and start:
```bash
npm install
npm start
```

You should see:
```
🧬 MedAI Server → http://localhost:5000
   Provider : Gemini
   Model    : gemini-1.5-flash
   API Key  : ✅ Set
```

---

### STEP 3 — Start the Frontend

Open a **second terminal**:
```bash
cd client
npm install
npm start
```

Open browser: **http://localhost:3000**

The header will show which AI provider is active! ✅

---

## 🔄 Switching Providers

Just change one line in `server/.env`:

```
AI_PROVIDER=groq       ← use Groq (free)
AI_PROVIDER=gemini     ← use Google Gemini (free)
AI_PROVIDER=openai     ← use OpenAI
AI_PROVIDER=anthropic  ← use Claude
```

Then restart the server (`Ctrl+C` then `npm start`). No frontend changes needed.

---

## ▶️ Run Every Time

**Terminal 1:**
```bash
cd server && npm start
```

**Terminal 2:**
```bash
cd client && npm start
```

---

## ❓ Troubleshooting

| Problem | Fix |
|---------|-----|
| `API Key : ❌ NOT SET` | Add key to `server/.env` |
| Red dot in header | Server not running or wrong API key |
| Medicine info not showing | Check server terminal for error message |
| `npm: command not found` | Install Node.js from https://nodejs.org |
| Port 3000 in use | Press Y to use another port |

---

## ⚕️ Disclaimer

For informational and educational purposes only. Not a substitute for professional medical advice.
