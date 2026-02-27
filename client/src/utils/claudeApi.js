// ─── AI API Helper ────────────────────────────────────────────────────────────
// Calls our local Express proxy server at /api/chat.
// The server handles routing to whichever AI provider is configured in .env
// (Groq, Gemini, OpenAI, or Anthropic).

const API_URL = "/api/chat";

/**
 * Send a message and get plain text back.
 */
export async function callClaude(systemPrompt, messages, maxTokens = 1200) {
  const response = await fetch(API_URL, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system:     systemPrompt,
      messages,
      max_tokens: maxTokens,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error || `Server error ${response.status}. Is the backend running on port 5000?`);
  }

  const data = await response.json();

  // Server always normalizes to { content: [{ type:"text", text:"..." }] }
  return data.content
    ?.filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("") || "";
}

/**
 * Call AI expecting a JSON response.
 * Strips markdown fences before parsing.
 */
export async function callClaudeJSON(systemPrompt, messages) {
  const raw   = await callClaude(systemPrompt, messages);
  const clean = raw.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(clean);
  } catch {
    throw new Error("AI returned invalid JSON. Try again.");
  }
}

/**
 * Fetch which AI provider is currently active (shown in UI header).
 */
export async function getProviderInfo() {
  try {
    const res  = await fetch("/api/provider");
    return await res.json();
  } catch {
    return { name: "Unknown", model: "Unknown", ready: false };
  }
}
