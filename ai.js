/**
 * Optional Vercel Serverless AI Proxy for Bia's Kitchenette.
 * Supports GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY from Vercel Environment Variables.
 * Zero external dependencies — uses native Node 18+ fetch.
 */

function detectProvider() {
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return "";
}

async function callGemini({ prompt, messages, images, jsonMode }) {
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const parts = [];
  if (prompt) parts.push({ text: String(prompt) });
  if (Array.isArray(messages) && messages.length) {
    parts.push({
      text: messages.map((m) => `${String(m.role || "user").toUpperCase()}: ${String(m.content || "")}`).join("\n\n"),
    });
  }
  for (const data of (images || []).slice(0, 8)) {
    parts.push({ inline_data: { mime_type: "image/jpeg", data: String(data) } });
  }
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: jsonMode ? { responseMimeType: "application/json" } : {},
      }),
    }
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `Gemini HTTP ${res.status}`);
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("\n").trim() || "";
}

async function callOpenAI({ prompt, messages, images, jsonMode }) {
  const key = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const imgs = (images || []).slice(0, 8).map((data) => ({
    type: "image_url",
    image_url: { url: `data:image/jpeg;base64,${String(data)}` },
  }));
  let msgs;
  if (Array.isArray(messages) && messages.length) {
    msgs = messages.map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || ""),
    }));
    if (imgs.length) {
      const last = msgs[msgs.length - 1];
      msgs[msgs.length - 1] = { role: "user", content: [{ type: "text", text: last.content }, ...imgs] };
    }
  } else {
    msgs = [{ role: "user", content: [{ type: "text", text: String(prompt || "") }, ...imgs] }];
  }
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: msgs,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `OpenAI HTTP ${res.status}`);
  return data.choices?.[0]?.message?.content?.trim() || "";
}

async function callAnthropic({ prompt, messages, images }) {
  const key = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest";
  const imgs = (images || []).slice(0, 8).map((data) => ({
    type: "image",
    source: { type: "base64", media_type: "image/jpeg", data: String(data) },
  }));
  let msgs;
  if (Array.isArray(messages) && messages.length) {
    msgs = messages.map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || ""),
    }));
  } else {
    msgs = [{ role: "user", content: [...imgs, { type: "text", text: String(prompt || "") }] }];
  }
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({ model, max_tokens: 1800, messages: msgs }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `Anthropic HTTP ${res.status}`);
  return data.content?.map((c) => c.text || "").join("\n").trim() || "";
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const provider = detectProvider();

  if (req.method === "GET") {
    return res.status(200).json({ ok: Boolean(provider), provider });
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!provider) {
    return res.status(503).json({ error: "No server AI API key configured." });
  }

  try {
    let body = req.body || {};
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { body = {}; }
    }
    const { mode = "chef", prompt = "", messages = [], images = [] } = body;
    const jsonMode = ["scan", "cook", "plan"].includes(mode);
    let text = "";
    if (provider === "gemini") text = await callGemini({ prompt, messages, images, jsonMode });
    else if (provider === "openai") text = await callOpenAI({ prompt, messages, images, jsonMode });
    else text = await callAnthropic({ prompt, messages, images });

    return res.status(200).json({ text, provider });
  } catch (err) {
    return res.status(500).json({ error: err.message || "AI request failed" });
  }
};
