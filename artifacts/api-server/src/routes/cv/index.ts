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

router.post("/generate", requireAdmin, async (req, res) => {
  const { name, title, email, phone, website, cvStyle, bioData } = req.body as {
    name: string;
    title: string;
    email?: string;
    phone?: string;
    website?: string;
    cvStyle: string;
    bioData: string;
  };

  if (!name || !bioData) {
    res.status(400).json({ error: "invalid_request", message: "name and bioData are required" });
    return;
  }

  const styleGuide = {
    modern: "Modern Professional — clean, minimal, data-driven. Use clear action verbs and quantified results.",
    executive: "Executive Premium — authoritative, leadership-focused. Emphasize strategic impact and team leadership.",
    tech: "Tech Specialist — technical depth, project highlights, open-source contributions, GitHub links where mentioned.",
    creative: "Creative Lead — dynamic, portfolio-forward, innovative projects, cross-disciplinary skills.",
  }[cvStyle] ?? "Modern Professional";

  const prompt = `You are a world-class CV writer and ATS optimization expert with 15 years of experience.

STYLE GUIDE: ${styleGuide}

PERSONAL INFORMATION:
Name: ${name}
Title: ${title || "Professional"}
Email: ${email || ""}
Phone: ${phone || ""}
Website: ${website || ""}

RAW BIO / PROFILE DATA (extract ALL information carefully):
${bioData}

INSTRUCTIONS:
1. Parse every piece of information from the raw bio data above
2. Infer and enhance achievements with industry-standard language
3. Quantify achievements wherever possible (%, $, time saved, users reached)
4. Optimize all content for ATS keyword matching
5. Organize chronologically (most recent first)
6. Generate an honest ATS score (60-98) based on how keyword-rich and structured the content is

Return ONLY valid JSON (no markdown, no explanation) with this exact structure:
{
  "summary": "2-3 sentence professional summary that matches the style",
  "experience": [
    {
      "company": "Company/Organization Name",
      "role": "Exact Job Title",
      "period": "Month Year – Month Year",
      "location": "City, Country (or Remote)",
      "bullets": ["Achievement bullet 1 with metrics", "Achievement bullet 2", "Achievement bullet 3"]
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "description": "What it does, its impact, and key metrics",
      "tech": ["Tech1", "Tech2", "Tech3"],
      "link": "URL if mentioned"
    }
  ],
  "education": [
    {
      "institution": "Institution Name",
      "degree": "Degree / Qualification",
      "year": "Year",
      "grade": "Grade/GPA if mentioned"
    }
  ],
  "skills": {
    "technical": ["Skill1", "Skill2", "Skill3"],
    "soft": ["Leadership", "Communication"]
  },
  "certifications": ["Certification Name – Issuer (Year)"],
  "languages": ["English (Native)", "Arabic (Conversational)"],
  "atsScore": 87,
  "atsNotes": "One sentence on what boosts or limits the ATS score"
}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    },
  });

  const rawText = response.text ?? "{}";

  let cvData: Record<string, unknown> = {};
  try {
    cvData = JSON.parse(rawText);
  } catch {
    cvData = { summary: rawText };
  }

  res.json({ cv: cvData });
});

export default router;
