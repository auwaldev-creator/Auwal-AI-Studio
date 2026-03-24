import { Router, type IRouter } from "express";
import { ai } from "@workspace/integrations-gemini-ai";

const router: IRouter = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "auwal-admin-2026";
const ADMIN_TOKEN = `admin-${Buffer.from(ADMIN_PASSWORD).toString("base64")}`;

function requireAdmin(req: any, res: any, next: any) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  next();
}

// POST /api/social/enhance — AI content enhancement
router.post("/enhance", requireAdmin, async (req, res) => {
  const { draft, tone, platforms } = req.body as {
    draft: string;
    tone?: string;
    platforms?: string[];
  };

  if (!draft || draft.trim().length < 5) {
    res.status(400).json({ error: "invalid_request", message: "Draft content is required" });
    return;
  }

  const toneGuide = tone === "inspirational"
    ? "motivational, aspirational, story-driven"
    : tone === "educational"
    ? "informative, value-first, thought leadership"
    : tone === "promotional"
    ? "exciting, offer-focused, urgency-driven"
    : "professional yet approachable, premium brand voice";

  const prompt = `You are an elite social media strategist and copywriter for Auwal Business — a premium web and app development agency based in Nigeria, building world-class digital products.

BRAND VOICE: Modern, innovative, premium, confident, results-driven. Never generic. Always human.
TONE: ${toneGuide}

RAW DRAFT FROM ADMIN:
"${draft}"

Transform this into polished social media content. Requirements:
1. Opening hook: Bold, pattern-interrupting first line — no "I'm excited to share" or "Thrilled to announce"
2. Body: Compelling narrative (results, numbers, transformation, insight)
3. 4-6 emojis placed naturally throughout (not just decorative)
4. Strong CTA with urgency or clear next step
5. 6-10 highly targeted hashtags for web dev, tech, Nigeria, digital business
6. WhatsApp version must be personal, conversational, emoji-rich — like a message to a trusted contact
7. Tweet must be punchy, under 260 chars including a link placeholder "[link]"

Return ONLY valid JSON (no markdown fences, no explanation):
{
  "post": "Full LinkedIn/Facebook post with emojis and body",
  "hashtags": ["#WebDev", "#Nigeria", "#TechAfrica"],
  "tweetVersion": "Punchy tweet under 260 chars with [link]",
  "facebookVersion": "Warm, story-driven version for Facebook community",
  "whatsappVersion": "Casual WhatsApp message, emoji-rich, conversational",
  "tone": "${tone || "professional"}",
  "bestTime": "Best posting time/day",
  "engagementTip": "One specific tip to boost engagement for this post"
}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
    },
  });

  const rawText = response.text ?? "{}";
  let content: Record<string, unknown> = {};

  try {
    content = JSON.parse(rawText);
  } catch {
    content = { post: rawText };
  }

  res.json({ content });
});

// POST /api/social/post — Publish simulation (placeholder for real APIs)
router.post("/post", requireAdmin, async (req, res) => {
  const { platforms, content, whatsappMessage } = req.body as {
    platforms: string[];
    content: string;
    whatsappMessage?: string;
  };

  if (!platforms?.length || !content) {
    res.status(400).json({ error: "invalid_request", message: "platforms and content are required" });
    return;
  }

  // Simulate API delay
  await new Promise(r => setTimeout(r, 800));

  const results: Record<string, { success: boolean; message: string; url?: string }> = {};

  for (const platform of platforms) {
    if (platform === "whatsapp") {
      const msg = encodeURIComponent(whatsappMessage || content);
      results[platform] = {
        success: true,
        message: "WhatsApp share link generated",
        url: `https://wa.me/?text=${msg}`,
      };
    } else if (platform === "twitter") {
      results[platform] = {
        success: true,
        message: "Posted to X (Twitter) — placeholder (connect Twitter API to go live)",
      };
    } else if (platform === "facebook") {
      results[platform] = {
        success: true,
        message: "Posted to Facebook Page — placeholder (connect Meta API to go live)",
      };
    } else if (platform === "instagram") {
      results[platform] = {
        success: true,
        message: "Posted to Instagram — placeholder (connect Meta API to go live)",
      };
    } else if (platform === "linkedin") {
      results[platform] = {
        success: true,
        message: "Posted to LinkedIn — placeholder (connect LinkedIn API to go live)",
      };
    }
  }

  res.json({
    success: true,
    results,
    publishedAt: new Date().toISOString(),
    platforms: platforms.length,
  });
});

export default router;
