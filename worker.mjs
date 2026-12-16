import {
  MODEL,
  PRICE_ANSWER,
  FALLBACK_ANSWER,
  languageOf,
  isPriceQuestion,
  readModelText,
  tooMany,
  aiInput
} from "./faq.mjs";

function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store", "x-content-type-options": "nosniff" }
  });
}

function sameOrigin(request) {
  const site = request.headers.get("Sec-Fetch-Site");
  if (site && site !== "same-origin") return false;
  const origin = request.headers.get("Origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/faq") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return json({ error: "Only POST is accepted." }, 405);
    if (tooMany(request.headers.get("CF-Connecting-IP") || "unknown")) {
      return json({ error: "Too many requests. Please wait a moment." }, 429);
    }
    if (!sameOrigin(request)) return json({ error: "Cross-origin requests are not accepted." }, 403);
    if (!(request.headers.get("content-type") || "").includes("application/json")) {
      return json({ error: "Send a JSON object with a question." }, 400);
    }
    if (Number(request.headers.get("content-length") || 0) > 4096) {
      return json({ error: "Question must be 500 characters or fewer." }, 400);
    }
    let data;
    try {
      const raw = await request.text();
      if (raw.length > 4096) return json({ error: "Question must be 500 characters or fewer." }, 400);
      data = JSON.parse(raw);
    } catch {
      return json({ error: "Send a JSON object with a question." }, 400);
    }
    if (!data || typeof data !== "object" || Array.isArray(data) || typeof data.question !== "string") {
      return json({ error: "Question is required." }, 400);
    }
    const question = data.question.trim();
    if (!question) return json({ error: "Question is required." }, 400);
    if (question.length > 500) return json({ error: "Question must be 500 characters or fewer." }, 400);
    if (isPriceQuestion(question)) return json({ answer: PRICE_ANSWER[languageOf(question)] });
    try {
      if (!env?.AI?.run) throw new Error("Workers AI binding is missing");
      const text = readModelText(await env.AI.run(MODEL, aiInput(question)));
      return json({ answer: text || FALLBACK_ANSWER[languageOf(question)] });
    } catch {
      return json({ answer: FALLBACK_ANSWER[languageOf(question)] });
    }
  }
};
