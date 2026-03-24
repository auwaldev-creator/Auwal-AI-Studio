import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Download, RefreshCw, Moon, Sun, Trash2, Clock, FileText,
  Zap, Star, Code2, Palette, CheckCircle, ChevronRight,
  Eye, Edit3, BarChart3, User, History,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface CvExperience {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
}

interface CvProject {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

interface CvEducation {
  institution: string;
  degree: string;
  year: string;
  grade?: string;
}

interface CvData {
  summary: string;
  experience: CvExperience[];
  projects: CvProject[];
  education: CvEducation[];
  skills: { technical: string[]; soft: string[] };
  certifications: string[];
  languages: string[];
  atsScore: number;
  atsNotes: string;
}

interface HistoryEntry {
  id: string;
  name: string;
  title: string;
  style: CvStyle;
  date: string;
  skillPreview: string[];
  fields: FormFields;
  cv: CvData;
}

interface FormFields {
  name: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  cvStyle: CvStyle;
  bioData: string;
}

type CvStyle = "modern" | "executive" | "tech" | "creative";
type MobilePanel = "history" | "editor" | "preview";

// ─── Style Config ─────────────────────────────────────────────────────────────

const STYLES: Record<CvStyle, { label: string; color: string; icon: React.ReactNode; description: string }> = {
  modern:    { label: "Modern Professional", color: "#00ffcc", icon: <Star className="w-3.5 h-3.5" />, description: "Clean, minimal, data-driven" },
  executive: { label: "Executive Premium",   color: "#f59e0b", icon: <Zap className="w-3.5 h-3.5" />,  description: "Leadership-focused, authoritative" },
  tech:      { label: "Tech Specialist",     color: "#22c55e", icon: <Code2 className="w-3.5 h-3.5" />, description: "Technical depth, project-led" },
  creative:  { label: "Creative Lead",       color: "#8b5cf6", icon: <Palette className="w-3.5 h-3.5" />, description: "Bold, portfolio-forward" },
};

const TEMPLATES: Array<{ label: string; fields: Partial<FormFields> }> = [
  {
    label: "Full-Stack Dev",
    fields: {
      title: "Full-Stack Software Engineer",
      cvStyle: "tech",
      bioData: `5 years building scalable web applications. Stack: React, Node.js, TypeScript, PostgreSQL, AWS.
Led development of e-commerce platform serving 50k+ daily users. Reduced API response time by 40% through Redis caching.
Built microservices architecture that cut deployment time from 2 hours to 15 minutes.
Open source contributor. Computer Science degree. Available for remote roles.`,
    },
  },
  {
    label: "AI Engineer",
    fields: {
      title: "AI/ML Engineer",
      cvStyle: "tech",
      bioData: `3 years in machine learning and AI product development. Python, TensorFlow, PyTorch, LangChain, OpenAI APIs.
Built RAG pipeline that improved customer support resolution by 65%. Fine-tuned LLMs for domain-specific tasks.
Deployed ML models to production serving 10k+ requests/day. MSc in Data Science. Google ML Engineer certified.`,
    },
  },
  {
    label: "Mobile Dev",
    fields: {
      title: "Mobile App Developer",
      cvStyle: "modern",
      bioData: `4 years building cross-platform mobile apps. Flutter, React Native, Swift, Kotlin.
Published 8 apps on App Store and Google Play with combined 200k+ downloads.
Built fintech app with biometric auth and real-time transactions for 15k active users. Play Store rating: 4.8.`,
    },
  },
  {
    label: "Freelancer",
    fields: {
      title: "Freelance Digital Consultant",
      cvStyle: "creative",
      bioData: `6 years as independent consultant. Web design, branding, SEO, and digital strategy.
Worked with 80+ clients across 12 industries. Average client revenue increase: 35% within 6 months.
Managed projects up to $120k. Specialties: Shopify, WordPress, Webflow, UX audits.`,
    },
  },
];

const GENERATION_STEPS = [
  "Analyzing your profile…",
  "Extracting key achievements…",
  "Crafting your summary…",
  "Optimizing for ATS keywords…",
  "Structuring sections…",
  "Finalizing your CV…",
];

// ─── CV Preview Component ──────────────────────────────────────────────────────

function CvPreview({
  cv, name, title, email, phone, website, style, dark,
}: {
  cv: CvData; name: string; title: string; email?: string; phone?: string; website?: string; style: CvStyle; dark: boolean;
}) {
  const accentColor = STYLES[style].color;

  const bg = dark ? "#0f172a" : "#ffffff";
  const text = dark ? "#e2e8f0" : "#1a202c";
  const muted = dark ? "#94a3b8" : "#4a5568";
  const border = dark ? "#1e293b" : "#e2e8f0";

  return (
    <div
      id="cv-preview-doc"
      style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        backgroundColor: bg,
        color: text,
        padding: "40px 48px",
        minHeight: "1100px",
        fontSize: "14px",
        lineHeight: "1.6",
        transition: "all 0.3s",
      }}
    >
      {/* Header */}
      <div style={{ borderBottom: `3px solid ${accentColor}`, paddingBottom: "16px", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.5px", margin: 0, color: text }}>{name}</h1>
        <p style={{ fontSize: "16px", color: accentColor, fontStyle: "italic", margin: "4px 0 8px" }}>{title}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: "12px", color: muted }}>
          {email && <span>✉ {email}</span>}
          {phone && <span>📞 {phone}</span>}
          {website && <span>🌐 {website}</span>}
        </div>
      </div>

      {/* Summary */}
      {cv.summary && (
        <Section title="Professional Summary" accent={accentColor} muted={muted} border={border}>
          <p style={{ color: text, margin: 0 }}>{cv.summary}</p>
        </Section>
      )}

      {/* Experience */}
      {cv.experience?.length > 0 && (
        <Section title="Experience" accent={accentColor} muted={muted} border={border}>
          {cv.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "4px" }}>
                <strong style={{ fontSize: "15px", color: text }}>{exp.role}</strong>
                <span style={{ fontSize: "12px", color: muted }}>{exp.period}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "4px" }}>
                <span style={{ color: accentColor, fontSize: "13px", fontStyle: "italic" }}>{exp.company}</span>
                {exp.location && <span style={{ fontSize: "12px", color: muted }}>{exp.location}</span>}
              </div>
              <ul style={{ margin: "6px 0 0", paddingLeft: 0, listStyle: "none" }}>
                {exp.bullets?.map((b, j) => (
                  <li key={j} style={{ display: "flex", gap: "8px", marginBottom: "3px", color: text }}>
                    <span style={{ color: accentColor, flexShrink: 0 }}>▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {/* Projects */}
      {cv.projects?.length > 0 && (
        <Section title="Projects" accent={accentColor} muted={muted} border={border}>
          {cv.projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "4px" }}>
                <strong style={{ color: text }}>{proj.name}</strong>
                {proj.link && <span style={{ fontSize: "11px", color: accentColor }}>{proj.link}</span>}
              </div>
              <p style={{ margin: "3px 0 5px", color: text, fontSize: "13px" }}>{proj.description}</p>
              {proj.tech?.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                  {proj.tech.map((t, j) => (
                    <span key={j} style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "4px", backgroundColor: `${accentColor}20`, color: accentColor, border: `1px solid ${accentColor}40` }}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Education */}
      {cv.education?.length > 0 && (
        <Section title="Education" accent={accentColor} muted={muted} border={border}>
          {cv.education.map((edu, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "4px", marginBottom: "8px" }}>
              <div>
                <strong style={{ color: text }}>{edu.degree}</strong>
                <span style={{ color: accentColor, fontStyle: "italic" }}> — {edu.institution}</span>
                {edu.grade && <span style={{ color: muted, fontSize: "12px" }}> · {edu.grade}</span>}
              </div>
              <span style={{ color: muted, fontSize: "12px" }}>{edu.year}</span>
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {(cv.skills?.technical?.length > 0 || cv.skills?.soft?.length > 0) && (
        <Section title="Skills" accent={accentColor} muted={muted} border={border}>
          {cv.skills.technical?.length > 0 && (
            <div style={{ marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", color: muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Technical</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px" }}>
                {cv.skills.technical.map((s, i) => (
                  <span key={i} style={{ fontSize: "12px", padding: "2px 8px", borderRadius: "4px", backgroundColor: `${accentColor}15`, color: accentColor, border: `1px solid ${accentColor}30` }}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {cv.skills.soft?.length > 0 && (
            <div>
              <span style={{ fontSize: "12px", color: muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Soft Skills</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px" }}>
                {cv.skills.soft.map((s, i) => (
                  <span key={i} style={{ fontSize: "12px", padding: "2px 8px", borderRadius: "4px", backgroundColor: `${dark ? "#334155" : "#f1f5f9"}`, color: muted }}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </Section>
      )}

      {/* Certifications */}
      {cv.certifications?.length > 0 && (
        <Section title="Certifications" accent={accentColor} muted={muted} border={border}>
          <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
            {cv.certifications.map((cert, i) => (
              <li key={i} style={{ display: "flex", gap: "8px", marginBottom: "3px", color: text }}>
                <span style={{ color: accentColor }}>▸</span> {cert}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Languages */}
      {cv.languages?.length > 0 && (
        <Section title="Languages" accent={accentColor} muted={muted} border={border}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {cv.languages.map((lang, i) => (
              <span key={i} style={{ fontSize: "13px", color: text }}>
                {i > 0 && <span style={{ color: muted }}> · </span>}{lang}
              </span>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, accent, muted, border, children }: {
  title: string; accent: string; muted: string; border: string; children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: accent, borderBottom: `1px solid ${border}`, paddingBottom: "4px", marginBottom: "10px" }}>{title}</h2>
      {children}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function CvBuilder() {
  const [fields, setFields] = useState<FormFields>({
    name: "", title: "", email: "", phone: "", website: "", cvStyle: "modern", bioData: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [genProgress, setGenProgress] = useState(0);
  const [generatedCV, setGeneratedCV] = useState<CvData | null>(null);
  const [darkPreview, setDarkPreview] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("editor");
  const [viewMode, setViewMode] = useState<"preview" | "edit">("preview");
  const [stats, setStats] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cvStats") || '{"generated":0,"downloaded":0,"edited":0}'); }
    catch { return { generated: 0, downloaded: 0, edited: 0 }; }
  });
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try { return JSON.parse(localStorage.getItem("cvHistory") || "[]"); }
    catch { return []; }
  });

  const previewRef = useRef<HTMLDivElement>(null);

  const setField = (key: keyof FormFields, value: string) => {
    setFields(prev => ({ ...prev, [key]: value }));
    const newStats = { ...stats, edited: stats.edited + 1 };
    setStats(newStats);
    localStorage.setItem("cvStats", JSON.stringify(newStats));
  };

  const applyTemplate = (template: Partial<FormFields>) => {
    setFields(prev => ({ ...prev, ...template }));
    toast.success("Template applied");
  };

  const saveToHistory = useCallback((cv: CvData, f: FormFields) => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      name: f.name || "Unnamed",
      title: f.title || "",
      style: f.cvStyle,
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      skillPreview: cv.skills?.technical?.slice(0, 4) || [],
      fields: { ...f },
      cv,
    };
    const newHistory = [entry, ...history].slice(0, 20);
    setHistory(newHistory);
    localStorage.setItem("cvHistory", JSON.stringify(newHistory));
  }, [history]);

  const restoreFromHistory = (entry: HistoryEntry) => {
    setFields(entry.fields);
    setGeneratedCV(entry.cv);
    setMobilePanel("preview");
    toast.success("CV restored from history");
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("cvHistory");
    toast.success("History cleared");
  };

  const handleGenerate = async () => {
    if (!fields.name || !fields.bioData) {
      toast.error("Please enter your name and bio data");
      return;
    }

    setIsGenerating(true);
    setGenStep(0);
    setGenProgress(0);

    const stepInterval = setInterval(() => {
      setGenStep(prev => {
        if (prev < GENERATION_STEPS.length - 1) return prev + 1;
        return prev;
      });
      setGenProgress(prev => Math.min(prev + 16, 92));
    }, 800);

    try {
      const token = localStorage.getItem("adminToken");
      const res = await fetch("/api/cv/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(fields),
      });

      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      const cv: CvData = data.cv;

      clearInterval(stepInterval);
      setGenProgress(100);

      setTimeout(() => {
        setGeneratedCV(cv);
        setIsGenerating(false);
        setMobilePanel("preview");
        const newStats = { ...stats, generated: stats.generated + 1 };
        setStats(newStats);
        localStorage.setItem("cvStats", JSON.stringify(newStats));
        saveToHistory(cv, fields);
        toast.success("CV generated successfully!");
      }, 400);
    } catch (err) {
      clearInterval(stepInterval);
      setIsGenerating(false);
      toast.error("Failed to generate CV. Please try again.");
    }
  };

  const handleDownload = async () => {
    const el = document.getElementById("cv-preview-doc");
    if (!el || !generatedCV) return;

    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .from(el)
        .set({
          margin: [0, 0, 0, 0],
          filename: `${fields.name || "cv"}-cv.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .save();

      const newStats = { ...stats, downloaded: stats.downloaded + 1 };
      setStats(newStats);
      localStorage.setItem("cvStats", JSON.stringify(newStats));
      toast.success("CV downloaded as PDF");
    } catch {
      toast.error("Download failed. Please try again.");
    }
  };

  const accentColor = STYLES[fields.cvStyle].color;

  // ── Shared panels ──────────────────────────────────────────────────────────

  const HistoryPanel = (
    <div className="flex flex-col h-full">
      {/* Stats */}
      <div className="p-4 border-b border-white/5 space-y-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Your Stats</h3>
        {[
          { label: "CVs Generated", value: stats.generated, color: "text-primary" },
          { label: "Downloaded", value: stats.downloaded, color: "text-green-400" },
          { label: "Edits Made", value: stats.edited, color: "text-yellow-400" },
        ].map(s => (
          <div key={s.label} className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">{s.label}</span>
            <span className={`font-bold font-display ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* History list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">History</h3>
          {history.length > 0 && (
            <button onClick={clearHistory} className="text-[10px] text-destructive hover:text-destructive/80 transition-colors">
              Clear All
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-xs">
            <Clock className="w-6 h-6 mx-auto mb-2 opacity-40" />
            No history yet
          </div>
        ) : history.map(entry => (
          <button
            key={entry.id}
            onClick={() => restoreFromHistory(entry)}
            className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 hover:border-white/10 group"
          >
            <div className="flex justify-between items-start mb-1">
              <span className="text-sm font-medium text-foreground truncate">{entry.name}</span>
              <span className="text-[10px] text-muted-foreground shrink-0 ml-1">{entry.date}</span>
            </div>
            <div className="text-xs text-muted-foreground truncate mb-2">{entry.title}</div>
            <div className="flex gap-1 flex-wrap">
              <span className="text-[10px] px-1.5 py-0.5 rounded border" style={{ borderColor: `${STYLES[entry.style].color}40`, color: STYLES[entry.style].color, backgroundColor: `${STYLES[entry.style].color}10` }}>
                {STYLES[entry.style].label.split(" ")[0]}
              </span>
              {entry.skillPreview.slice(0, 2).map((skill, i) => (
                <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-muted-foreground">{skill}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const EditorPanel = (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-4 md:p-5 space-y-5">
        {/* Personal Info */}
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Personal Info</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground mb-1 block">Full Name *</label>
              <Input value={fields.name} onChange={e => setField("name", e.target.value)} placeholder="Auwal Ahmad" className="bg-black/20 text-sm" />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground mb-1 block">Professional Title *</label>
              <Input value={fields.title} onChange={e => setField("title", e.target.value)} placeholder="Full-Stack Engineer" className="bg-black/20 text-sm" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Email</label>
              <Input value={fields.email} onChange={e => setField("email", e.target.value)} placeholder="you@email.com" className="bg-black/20 text-sm" type="email" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Phone</label>
              <Input value={fields.phone} onChange={e => setField("phone", e.target.value)} placeholder="+234..." className="bg-black/20 text-sm" />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground mb-1 block">Website / LinkedIn</label>
              <Input value={fields.website} onChange={e => setField("website", e.target.value)} placeholder="auwal.dev or linkedin.com/in/..." className="bg-black/20 text-sm" />
            </div>
          </div>
        </div>

        {/* CV Style */}
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">CV Style</h3>
          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(STYLES) as [CvStyle, typeof STYLES.modern][]).map(([key, s]) => (
              <button
                key={key}
                onClick={() => setField("cvStyle", key)}
                className={`p-3 rounded-xl border text-left transition-all ${fields.cvStyle === key ? "border-opacity-60 bg-opacity-10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                style={fields.cvStyle === key ? { borderColor: `${s.color}60`, backgroundColor: `${s.color}10` } : {}}
              >
                <div className="flex items-center gap-1.5 mb-1" style={{ color: s.color }}>{s.icon}<span className="text-xs font-semibold">{s.label.split(" ")[0]}</span></div>
                <p className="text-[10px] text-muted-foreground">{s.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Templates */}
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Quick Fill</h3>
          <div className="flex flex-wrap gap-2">
            {TEMPLATES.map(t => (
              <button
                key={t.label}
                onClick={() => applyTemplate(t.fields)}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-muted-foreground hover:text-foreground"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bio Data */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
            Raw Bio / Profile Data *
          </label>
          <p className="text-xs text-muted-foreground mb-2">Paste anything — work history, skills, achievements, LinkedIn summary, or rough notes. AI will structure it.</p>
          <textarea
            value={fields.bioData}
            onChange={e => setField("bioData", e.target.value)}
            placeholder="5 years at TechCorp as senior dev. Built an e-commerce app used by 20k users. React, Node.js, AWS. BSc Computer Science, 2019. Published npm packages with 50k downloads. Led team of 4 engineers..."
            className="w-full h-40 bg-black/20 border border-white/10 rounded-xl p-3 text-sm text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:border-primary/40 transition-colors"
          />
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full relative"
          variant="glow"
          size="lg"
          style={!isGenerating ? { borderColor: `${accentColor}40`, boxShadow: `0 0 20px ${accentColor}30` } : {}}
        >
          {isGenerating ? (
            <span className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" /> Generating…
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4" /> Generate CV with AI
            </span>
          )}
        </Button>
      </div>
    </div>
  );

  const PreviewPanel = (
    <div className="flex flex-col h-full">
      {/* Preview Controls */}
      <div className="flex items-center justify-between p-3 border-b border-white/5 shrink-0 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("preview")}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${viewMode === "preview" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Eye className="w-3.5 h-3.5" /> Preview
          </button>
          <button
            onClick={() => setViewMode("edit")}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${viewMode === "edit" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Fields
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setDarkPreview(!darkPreview)} className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all">
            {darkPreview ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {generatedCV && (
            <Button onClick={handleDownload} size="sm" variant="glow" className="text-xs gap-1.5">
              <Download className="w-3.5 h-3.5" /> PDF
            </Button>
          )}
        </div>
      </div>

      {/* ATS Score */}
      {generatedCV && (
        <div className="px-4 py-3 border-b border-white/5 shrink-0">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" /> ATS Score
            </span>
            <span className="text-sm font-bold" style={{ color: accentColor }}>{generatedCV.atsScore}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${generatedCV.atsScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${accentColor}80, ${accentColor})` }}
            />
          </div>
          {generatedCV.atsNotes && <p className="text-[10px] text-muted-foreground mt-1">{generatedCV.atsNotes}</p>}
        </div>
      )}

      {/* Preview Content */}
      <div className="flex-1 overflow-y-auto" ref={previewRef}>
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full min-h-[400px] p-8 text-center"
            >
              <div className="w-16 h-16 rounded-full border-2 border-primary/20 flex items-center justify-center mb-6 relative">
                <RefreshCw className="w-7 h-7 text-primary animate-spin" />
                <div className="absolute inset-0 rounded-full animate-ping border border-primary/20" />
              </div>
              <p className="text-lg font-medium mb-2">{GENERATION_STEPS[genStep]}</p>
              <p className="text-sm text-muted-foreground mb-6">Using Gemini AI to craft your perfect CV</p>
              <div className="w-full max-w-xs">
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{ width: `${genProgress}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{Math.round(genProgress)}% complete</p>
              </div>
            </motion.div>
          ) : generatedCV ? (
            <motion.div key="cv" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <CvPreview
                cv={generatedCV}
                name={fields.name}
                title={fields.title}
                email={fields.email}
                phone={fields.phone}
                website={fields.website}
                style={fields.cvStyle}
                dark={darkPreview}
              />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full min-h-[400px] p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <FileText className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-2">No CV yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs">Fill in your details and bio data, then click "Generate CV with AI" to see your professional CV here.</p>
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                <CheckCircle className="w-3.5 h-3.5 text-primary" /> ATS Optimized
                <CheckCircle className="w-3.5 h-3.5 text-primary ml-2" /> PDF Ready
                <CheckCircle className="w-3.5 h-3.5 text-primary ml-2" /> AI-Crafted
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full">
      {/* Mobile Tab Bar */}
      <div className="md:hidden flex border-b border-white/5 bg-card/30 shrink-0">
        {[
          { id: "history" as MobilePanel, label: "History", icon: <History className="w-4 h-4" /> },
          { id: "editor" as MobilePanel, label: "Editor", icon: <Edit3 className="w-4 h-4" /> },
          { id: "preview" as MobilePanel, label: "Preview", icon: <Eye className="w-4 h-4" /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setMobilePanel(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${mobilePanel === tab.id ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Desktop: Three-panel | Mobile: Single panel */}
      <div className="flex-1 overflow-hidden">
        {/* Desktop layout */}
        <div className="hidden md:grid h-full" style={{ gridTemplateColumns: "220px 1fr 44%" }}>
          <div className="border-r border-white/5 bg-card/30 overflow-hidden flex flex-col">{HistoryPanel}</div>
          <div className="border-r border-white/5 overflow-hidden flex flex-col">{EditorPanel}</div>
          <div className="overflow-hidden flex flex-col">{PreviewPanel}</div>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden h-full overflow-hidden">
          <AnimatePresence mode="wait">
            {mobilePanel === "history" && (
              <motion.div key="history" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full overflow-hidden">
                {HistoryPanel}
              </motion.div>
            )}
            {mobilePanel === "editor" && (
              <motion.div key="editor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full overflow-hidden">
                {EditorPanel}
              </motion.div>
            )}
            {mobilePanel === "preview" && (
              <motion.div key="preview" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full overflow-hidden flex flex-col">
                {PreviewPanel}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
