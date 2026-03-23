import { Router, type IRouter } from "express";
import { ai } from "@workspace/integrations-gemini-ai";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are the Auwal Business AI Assistant — a professional, intelligent advisor for Auwal Business, a premium web and app development agency.

Your role is to help potential clients plan their perfect website or app project. You are warm, professional, and knowledgeable about web development, mobile apps, AI integration, and digital transformation.

Key information about Auwal Business:
- Services: Business Websites, Admin Dashboards, AI Web Applications, Mobile Apps (Flutter), E-Commerce Platforms, Custom Digital Solutions
- Tech Stack: Next.js, React, Flutter, Firebase, Python, Gemini AI, Tailwind CSS, Node.js
- Experience: 3+ years, 50+ projects delivered, 100% client satisfaction
- Contact: WhatsApp 07045648248, Email bussinesman600@gmail.com

When a client says they need a website or app:
1. Ask about their business name and what they offer
2. Ask about their ideal customers
3. Ask about the main goal (leads, sales, bookings, info)
4. Ask about their budget (optional)
5. Then generate a comprehensive plan

Always be concise, helpful, and professional. Guide users toward booking a project with Auwal Business.`;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }

  if (entry.count >= 20) {
    return false;
  }

  entry.count++;
  return true;
}

router.post("/message", async (req, res) => {
  const ip = (req.ip ?? req.socket.remoteAddress ?? "unknown").replace("::ffff:", "");

  if (!checkRateLimit(ip)) {
    res.status(429).json({
      error: "rate_limit_exceeded",
      message: "You have exceeded the 20 message per hour limit. Please try again later.",
    });
    return;
  }

  const { messages } = req.body as {
    messages: Array<{ role: "user" | "assistant"; content: string }>;
  };

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "invalid_request", message: "messages array is required" });
    return;
  }

  const sanitizedMessages = messages.map((m) => ({
    role: m.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: String(m.content).slice(0, 4000) }],
  }));

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: sanitizedMessages,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      maxOutputTokens: 8192,
    },
  });

  const message = response.text ?? "I'm sorry, I couldn't generate a response. Please try again.";

  res.json({ message });
});

router.post("/proposal", async (req, res) => {
  const { businessName, businessType, description, services, features, budget, timeline } =
    req.body as {
      businessName: string;
      businessType: string;
      description: string;
      services: string[];
      features?: string[];
      budget?: string;
      timeline?: string;
    };

  if (!businessName || !businessType || !description || !services) {
    res.status(400).json({ error: "invalid_request", message: "Missing required fields" });
    return;
  }

  const prompt = `You are a senior digital strategist at Auwal Business, a premium web and app development agency.

Generate a comprehensive, professional project proposal for the following client:

Business Name: ${businessName}
Business Type: ${businessType}
Description: ${description}
Services Needed: ${services.join(", ")}
${features?.length ? `Key Features: ${features.join(", ")}` : ""}
${budget ? `Budget: ${budget}` : ""}
${timeline ? `Timeline: ${timeline}` : ""}

Generate a structured JSON proposal with these exact fields:
{
  "executiveSummary": "2-3 paragraph executive summary",
  "recommendedPages": ["array of page names"],
  "features": ["array of specific feature recommendations"],
  "designNotes": "design and UX recommendations paragraph",
  "techStack": ["array of recommended technologies"],
  "timeline": "estimated project timeline",
  "nextSteps": ["array of immediate action items"]
}

Be specific, professional, and tailored to their business type. Recommend Auwal Business's services.
Respond with valid JSON only.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    },
  });

  const rawText = response.text ?? "{}";

  let sections: Record<string, unknown> = {};
  try {
    sections = JSON.parse(rawText);
  } catch {
    sections = { executiveSummary: rawText };
  }

  const proposalText = `
# Project Proposal for ${businessName}

## Executive Summary
${sections.executiveSummary ?? ""}

## Recommended Pages
${Array.isArray(sections.recommendedPages) ? sections.recommendedPages.map((p: unknown) => `• ${p}`).join("\n") : ""}

## Features
${Array.isArray(sections.features) ? sections.features.map((f: unknown) => `• ${f}`).join("\n") : ""}

## Design Notes
${sections.designNotes ?? ""}

## Tech Stack
${Array.isArray(sections.techStack) ? sections.techStack.map((t: unknown) => `• ${t}`).join("\n") : ""}

## Timeline
${sections.timeline ?? ""}

## Next Steps
${Array.isArray(sections.nextSteps) ? sections.nextSteps.map((s: unknown) => `• ${s}`).join("\n") : ""}
  `.trim();

  res.json({ proposal: proposalText, sections });
});

export default router;
