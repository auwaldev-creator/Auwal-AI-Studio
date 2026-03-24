import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles, Send, Copy, RefreshCw, ExternalLink,
  Twitter, Facebook, MessageCircle, Linkedin, Instagram,
  Clock, TrendingUp, Lightbulb, CheckCircle2, Globe,
  Zap, BarChart2, Hash,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tone = "professional" | "inspirational" | "educational" | "promotional";

type Platform = "twitter" | "facebook" | "whatsapp" | "linkedin" | "instagram";

interface EnhancedContent {
  post: string;
  hashtags: string[];
  tweetVersion: string;
  facebookVersion: string;
  whatsappVersion: string;
  tone: string;
  bestTime: string;
  engagementTip: string;
}

interface PlatformConfig {
  id: Platform;
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  charLimit?: number;
  accentBorder: string;
}

const PLATFORMS: PlatformConfig[] = [
  { id: "twitter",   label: "X (Twitter)",  icon: <Twitter className="w-4 h-4" />,       color: "#1d9bf0", bg: "#031226", accentBorder: "#1d9bf030", charLimit: 280 },
  { id: "facebook",  label: "Facebook",     icon: <Facebook className="w-4 h-4" />,      color: "#1877f2", bg: "#030d26", accentBorder: "#1877f230", charLimit: 63206 },
  { id: "whatsapp",  label: "WhatsApp",     icon: <MessageCircle className="w-4 h-4" />, color: "#25d366", bg: "#021a0c", accentBorder: "#25d36630" },
  { id: "linkedin",  label: "LinkedIn",     icon: <Linkedin className="w-4 h-4" />,      color: "#0a66c2", bg: "#02101f", accentBorder: "#0a66c230", charLimit: 3000 },
  { id: "instagram", label: "Instagram",    icon: <Instagram className="w-4 h-4" />,     color: "#e1306c", bg: "#200510", accentBorder: "#e1306c30", charLimit: 2200 },
];

const TONES: { id: Tone; label: string; emoji: string; desc: string }[] = [
  { id: "professional",  label: "Professional",  emoji: "💼", desc: "Premium brand voice" },
  { id: "inspirational", label: "Inspirational", emoji: "🚀", desc: "Motivate & inspire" },
  { id: "educational",   label: "Educational",   emoji: "🧠", desc: "Value & insights" },
  { id: "promotional",   label: "Promotional",   emoji: "📣", desc: "Offers & urgency" },
];

const QUICK_DRAFTS = [
  "Just launched a new website for a client in the fintech space.",
  "Behind the scenes: building a full-stack app with Next.js + AI.",
  "Why 90% of Nigerian businesses still don't have a proper digital presence.",
  "We turned a client's idea into a live app in just 3 weeks.",
];

// ─── Platform Preview Cards ───────────────────────────────────────────────────

function TwitterPreview({ content, hashtags }: { content: string; hashtags: string[] }) {
  const tweet = content.slice(0, 260);
  const charCount = tweet.length;
  const pct = Math.min(charCount / 280, 1);
  const radius = 18;
  const circ = 2 * Math.PI * radius;
  const color = charCount > 270 ? "#f4212e" : charCount > 240 ? "#ffd400" : "#1d9bf0";

  return (
    <div className="rounded-2xl p-4 text-sm" style={{ backgroundColor: "#031226", border: "1px solid #1d9bf020" }}>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold shrink-0">AB</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-1">
            <span className="font-bold text-white text-sm">Auwal Business</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1d9bf0]"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1.01-2.52-1.27-3.91-.81C14.67 2.88 13.43 2 12 2s-2.67.88-3.34 2.19c-1.39-.46-2.9-.2-3.91.81-1.01 1.01-1.27 2.52-.81 3.91C2.88 9.33 2 10.57 2 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91 1.01 1.01 2.52 1.27 3.91.81C9.33 21.12 10.57 22 12 22s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81 1.01-1.01 1.27-2.52.81-3.91C21.12 14.67 22 13.43 22 12h.25z"/></svg>
            <span className="text-xs text-gray-500">@auwal_business · now</span>
          </div>
          <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap break-words">{tweet}</p>
          {hashtags.length > 0 && <p className="text-[#1d9bf0] text-sm mt-1">{hashtags.slice(0, 4).join(" ")}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex gap-4 text-xs text-gray-500">
          <span>💬 Reply</span><span>🔁 Repost</span><span>❤️ Like</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color }}>{charCount}/280</span>
          <svg width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r={radius} fill="none" stroke="#333" strokeWidth="2.5" />
            <circle cx="22" cy="22" r={radius} fill="none" stroke={color} strokeWidth="2.5"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
              strokeLinecap="round" style={{ transform: "rotate(-90deg)", transformOrigin: "center", transition: "all 0.4s" }} />
          </svg>
        </div>
      </div>
    </div>
  );
}

function FacebookPreview({ content, hashtags }: { content: string; hashtags: string[] }) {
  return (
    <div className="rounded-2xl p-4 text-sm" style={{ backgroundColor: "#030d26", border: "1px solid #1877f220" }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold">AB</div>
        <div>
          <p className="font-bold text-white text-sm">Auwal Business</p>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span>Just now</span><span>·</span><Globe className="w-3 h-3" />
          </div>
        </div>
      </div>
      <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap break-words mb-3">{content.slice(0, 500)}</p>
      {hashtags.length > 0 && <p className="text-[#1877f2] text-sm mb-3">{hashtags.join(" ")}</p>}
      <div className="border-t border-white/5 pt-3 flex gap-4 text-xs text-gray-500">
        <span>👍 Like</span><span>💬 Comment</span><span>↗️ Share</span>
      </div>
    </div>
  );
}

function WhatsAppPreview({ content }: { content: string }) {
  return (
    <div className="rounded-2xl p-4" style={{ backgroundColor: "#021a0c", border: "1px solid #25d36620" }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-full bg-[#25d366] flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Auwal Business</p>
          <p className="text-xs text-gray-500">WhatsApp Broadcast</p>
        </div>
      </div>
      <div className="rounded-xl rounded-tl-none p-3 max-w-[90%]" style={{ backgroundColor: "#1a472a" }}>
        <p className="text-white/95 text-sm leading-relaxed whitespace-pre-wrap break-words">{content}</p>
        <p className="text-right text-[10px] text-gray-400 mt-1">✓✓ Delivered · now</p>
      </div>
    </div>
  );
}

function LinkedInPreview({ content, hashtags }: { content: string; hashtags: string[] }) {
  return (
    <div className="rounded-2xl p-4 text-sm" style={{ backgroundColor: "#02101f", border: "1px solid #0a66c220" }}>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold shrink-0">AB</div>
        <div>
          <p className="font-bold text-white">Auwal Business</p>
          <p className="text-xs text-gray-400">Premium Web & App Agency · now</p>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5"><Globe className="w-3 h-3" /><span>Public</span></div>
        </div>
      </div>
      <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap break-words mb-2">{content.slice(0, 600)}</p>
      {hashtags.length > 0 && <p className="text-[#0a66c2] text-sm">{hashtags.join(" ")}</p>}
      <div className="border-t border-white/5 pt-3 mt-3 flex gap-4 text-xs text-gray-500">
        <span>👍 Like</span><span>💬 Comment</span><span>🔄 Repost</span><span>✉️ Send</span>
      </div>
    </div>
  );
}

function InstagramPreview({ content, hashtags }: { content: string; hashtags: string[] }) {
  return (
    <div className="rounded-2xl overflow-hidden text-sm" style={{ backgroundColor: "#200510", border: "1px solid #e1306c20" }}>
      <div className="h-28 bg-gradient-to-br from-primary/30 via-purple-600/20 to-pink-600/30 flex items-center justify-center">
        <span className="text-3xl font-display font-bold text-white/20">AB</span>
      </div>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-[10px] font-bold">AB</div>
          </div>
          <span className="font-bold text-white text-xs">auwal.business</span>
        </div>
        <p className="text-white/90 text-xs leading-relaxed break-words">
          <span className="font-bold text-white">auwal.business</span>{" "}
          {content.slice(0, 150)}{content.length > 150 ? "... more" : ""}
        </p>
        {hashtags.length > 0 && <p className="text-[#e1306c] text-xs mt-1">{hashtags.slice(0, 5).join(" ")}</p>}
        <p className="text-xs text-gray-600 mt-2">View all comments</p>
      </div>
    </div>
  );
}

// ─── Scheduling Queue ─────────────────────────────────────────────────────────

interface ScheduledPost {
  id: string;
  content: string;
  platforms: Platform[];
  scheduledFor: string;
  status: "scheduled" | "published" | "failed";
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function SocialManager() {
  const [draft, setDraft] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhanced, setEnhanced] = useState<EnhancedContent | null>(null);
  const [editedPost, setEditedPost] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<Platform>>(new Set(["twitter", "facebook"]));
  const [previewPlatform, setPreviewPlatform] = useState<Platform>("twitter");
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<Record<string, { success: boolean; message: string; url?: string }> | null>(null);
  const [queue, setQueue] = useState<ScheduledPost[]>(() => {
    try { return JSON.parse(localStorage.getItem("socialQueue") || "[]"); }
    catch { return []; }
  });
  const [activeSection, setActiveSection] = useState<"compose" | "queue">("compose");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const togglePlatform = (p: Platform) => {
    setSelectedPlatforms(prev => {
      const next = new Set(prev);
      next.has(p) ? next.delete(p) : next.add(p);
      return next;
    });
  };

  const getPlatformContent = (p: Platform): string => {
    if (!enhanced) return editedPost;
    if (p === "twitter") return enhanced.tweetVersion || editedPost.slice(0, 280);
    if (p === "whatsapp") return enhanced.whatsappVersion || editedPost;
    if (p === "facebook") return enhanced.facebookVersion || editedPost;
    return editedPost;
  };

  const handleEnhance = async () => {
    if (!draft.trim()) { toast.error("Enter a draft idea first"); return; }
    setIsEnhancing(true);
    setEnhanced(null);

    try {
      const token = localStorage.getItem("adminToken");
      const res = await fetch("/api/social/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ draft, tone, platforms: [...selectedPlatforms] }),
      });
      if (!res.ok) throw new Error("Enhancement failed");
      const data = await res.json();
      const content: EnhancedContent = data.content;
      setEnhanced(content);
      const full = `${content.post}\n\n${content.hashtags?.join(" ") ?? ""}`.trim();
      setEditedPost(full);
      toast.success("AI has enhanced your content!");
    } catch {
      toast.error("Enhancement failed. Please try again.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handlePublish = async () => {
    if (!editedPost.trim()) { toast.error("No content to publish"); return; }
    if (selectedPlatforms.size === 0) { toast.error("Select at least one platform"); return; }
    setIsPublishing(true);
    setPublishResult(null);

    try {
      const token = localStorage.getItem("adminToken");
      const res = await fetch("/api/social/post", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({
          platforms: [...selectedPlatforms],
          content: editedPost,
          whatsappMessage: enhanced?.whatsappVersion || editedPost,
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPublishResult(data.results);

      // Add to queue log
      const entry: ScheduledPost = {
        id: Date.now().toString(),
        content: editedPost.slice(0, 120) + "...",
        platforms: [...selectedPlatforms],
        scheduledFor: new Date().toLocaleString(),
        status: "published",
      };
      const newQueue = [entry, ...queue].slice(0, 30);
      setQueue(newQueue);
      localStorage.setItem("socialQueue", JSON.stringify(newQueue));

      // Open WhatsApp link if present
      if (data.results.whatsapp?.url) {
        setTimeout(() => window.open(data.results.whatsapp.url, "_blank"), 300);
      }

      toast.success(`Broadcast sent to ${selectedPlatforms.size} platform${selectedPlatforms.size > 1 ? "s" : ""}! 🚀`);
    } catch {
      toast.error("Publish failed. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const activePlatform = PLATFORMS.find(p => p.id === previewPlatform)!;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Section Tabs */}
      <div className="flex items-center gap-1 p-3 border-b border-white/5 bg-card/30 shrink-0">
        {[
          { id: "compose" as const, label: "Compose", icon: <Sparkles className="w-3.5 h-3.5" /> },
          { id: "queue" as const, label: "Post History", icon: <Clock className="w-3.5 h-3.5" /> },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveSection(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeSection === tab.id ? "bg-primary/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}>
            {tab.icon}{tab.label}
          </button>
        ))}
        {enhanced && (
          <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <TrendingUp className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-400 font-medium">Content ready</span>
            {enhanced.bestTime && <span className="hidden md:block">· Best time: {enhanced.bestTime}</span>}
          </div>
        )}
      </div>

      {/* ── COMPOSE ── */}
      {activeSection === "compose" && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 space-y-5 max-w-none">

            {/* Row 1: Draft + Enhance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Input */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" /> Raw Idea
                  </h3>
                  <div className="flex gap-1 flex-wrap justify-end">
                    {QUICK_DRAFTS.map((q, i) => (
                      <button key={i} onClick={() => setDraft(q)}
                        className="text-[10px] px-2 py-1 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all">
                        Quick {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  placeholder="Drop your rough idea here... e.g. 'Just finished a new fintech app for a Lagos startup. Really happy with the results!'"
                  className="w-full h-36 bg-black/20 border border-white/10 rounded-xl p-3.5 text-sm text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:border-primary/40 transition-colors"
                />

                {/* Tone selector */}
                <div className="grid grid-cols-2 gap-2">
                  {TONES.map(t => (
                    <button key={t.id} onClick={() => setTone(t.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all text-xs ${tone === t.id ? "border-primary/50 bg-primary/10 text-primary" : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"}`}>
                      <span className="text-base">{t.emoji}</span>
                      <div>
                        <div className="font-medium">{t.label}</div>
                        <div className="text-[10px] opacity-70">{t.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>

                <Button onClick={handleEnhance} disabled={isEnhancing || !draft.trim()} className="w-full gap-2" variant="glow" size="lg">
                  {isEnhancing ? <><RefreshCw className="w-4 h-4 animate-spin" /> Enhancing with AI…</> : <><Sparkles className="w-4 h-4" /> Enhance with Gemini</>}
                </Button>

                {/* Engagement tip */}
                {enhanced?.engagementTip && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2.5 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/20">
                    <Lightbulb className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-200/80">{enhanced.engagementTip}</p>
                  </motion.div>
                )}
              </div>

              {/* Enhanced post editor */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Hash className="w-4 h-4 text-accent" /> Polished Post
                  </h3>
                  {editedPost && (
                    <button onClick={() => copyToClipboard(editedPost)}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </button>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    ref={textareaRef}
                    value={editedPost}
                    onChange={e => setEditedPost(e.target.value)}
                    placeholder="Your AI-enhanced post will appear here. You can edit it freely before publishing."
                    className="w-full h-44 bg-black/20 border border-white/10 rounded-xl p-3.5 text-sm text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:border-accent/40 transition-colors"
                  />
                  {isEnhancing && (
                    <div className="absolute inset-0 rounded-xl bg-black/60 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <RefreshCw className="w-6 h-6 text-primary animate-spin mx-auto mb-2" />
                        <p className="text-xs text-primary">Gemini is writing…</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Hashtags */}
                {enhanced?.hashtags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {enhanced.hashtags.map((tag, i) => (
                      <button key={i} onClick={() => copyToClipboard(tag)}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Row 2: Platform Selection + Broadcast Hub */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Platform toggles */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" /> Broadcast Hub
                </h3>

                <div className="space-y-2">
                  {PLATFORMS.map(p => (
                    <label key={p.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedPlatforms.has(p.id) ? "bg-opacity-10 border-opacity-40" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                      style={selectedPlatforms.has(p.id) ? { backgroundColor: `${p.color}10`, borderColor: `${p.color}40` } : {}}>
                      <input type="checkbox" className="sr-only" checked={selectedPlatforms.has(p.id)} onChange={() => togglePlatform(p.id)} />
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${p.color}20`, color: p.color }}>
                        {p.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{p.label}</p>
                        {p.charLimit && (
                          <p className="text-xs text-muted-foreground">
                            {getPlatformContent(p.id).length}/{p.charLimit} chars
                            {getPlatformContent(p.id).length > p.charLimit && <span className="text-red-400"> · Over limit!</span>}
                          </p>
                        )}
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedPlatforms.has(p.id) ? "border-transparent" : "border-white/20"}`}
                        style={selectedPlatforms.has(p.id) ? { backgroundColor: p.color } : {}}>
                        {selectedPlatforms.has(p.id) && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </label>
                  ))}
                </div>

                {/* Publish button */}
                <Button
                  onClick={handlePublish}
                  disabled={isPublishing || !editedPost.trim() || selectedPlatforms.size === 0}
                  className="w-full gap-2 mt-2"
                  size="lg"
                  style={{ background: "linear-gradient(135deg, #00ffcc20, #7b2fff20)", border: "1px solid #00ffcc40", boxShadow: "0 0 30px #00ffcc20" }}
                >
                  {isPublishing
                    ? <><RefreshCw className="w-4 h-4 animate-spin" /> Broadcasting…</>
                    : <><Send className="w-4 h-4" /> Publish to {selectedPlatforms.size} Platform{selectedPlatforms.size !== 1 ? "s" : ""}</>
                  }
                </Button>

                {/* Publish results */}
                <AnimatePresence>
                  {publishResult && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="space-y-2 p-3 rounded-xl bg-green-500/5 border border-green-500/20">
                      <p className="text-xs font-semibold text-green-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Broadcast Complete
                      </p>
                      {Object.entries(publishResult).map(([platform, result]) => (
                        <div key={platform} className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground capitalize">{platform}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-green-400">✓ {result.message.split(" — ")[0]}</span>
                            {result.url && (
                              <a href={result.url} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-1 text-[#25d366] hover:underline">
                                Open <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Live Platform Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-accent" /> Live Preview
                  </h3>
                  <div className="flex gap-1 flex-wrap">
                    {PLATFORMS.filter(p => selectedPlatforms.has(p.id)).map(p => (
                      <button key={p.id} onClick={() => setPreviewPlatform(p.id)}
                        className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border transition-all ${previewPlatform === p.id ? "border-opacity-60" : "border-white/10 opacity-60 hover:opacity-90"}`}
                        style={previewPlatform === p.id ? { borderColor: `${p.color}60`, color: p.color, backgroundColor: `${p.color}10` } : {}}>
                        {p.icon} {p.label.split(" ")[0]}
                      </button>
                    ))}
                    {selectedPlatforms.size === 0 && PLATFORMS.map(p => (
                      <button key={p.id} onClick={() => setPreviewPlatform(p.id)}
                        className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border transition-all ${previewPlatform === p.id ? "border-opacity-60" : "border-white/10 opacity-60 hover:opacity-90"}`}
                        style={previewPlatform === p.id ? { borderColor: `${p.color}60`, color: p.color, backgroundColor: `${p.color}10` } : {}}>
                        {p.icon}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div key={previewPlatform} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                    {!editedPost ? (
                      <div className="h-40 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
                        <p className="text-xs text-muted-foreground text-center px-4">Generate or write content to see the live preview</p>
                      </div>
                    ) : previewPlatform === "twitter" ? (
                      <TwitterPreview content={getPlatformContent("twitter")} hashtags={enhanced?.hashtags || []} />
                    ) : previewPlatform === "facebook" ? (
                      <FacebookPreview content={getPlatformContent("facebook")} hashtags={enhanced?.hashtags || []} />
                    ) : previewPlatform === "whatsapp" ? (
                      <WhatsAppPreview content={getPlatformContent("whatsapp")} />
                    ) : previewPlatform === "linkedin" ? (
                      <LinkedInPreview content={getPlatformContent("linkedin")} hashtags={enhanced?.hashtags || []} />
                    ) : (
                      <InstagramPreview content={getPlatformContent("instagram")} hashtags={enhanced?.hashtags || []} />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Platform-specific version buttons */}
                {enhanced && (
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Use Tweet Version", fn: () => setEditedPost(enhanced.tweetVersion), platform: "twitter" as Platform },
                      { label: "Use WhatsApp Version", fn: () => setEditedPost(enhanced.whatsappVersion), platform: "whatsapp" as Platform },
                      { label: "Use Facebook Version", fn: () => setEditedPost(enhanced.facebookVersion), platform: "facebook" as Platform },
                    ].map(btn => (
                      <button key={btn.label} onClick={btn.fn}
                        className="text-[11px] px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all">
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── POST HISTORY ── */}
      {activeSection === "queue" && (
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="space-y-3">
            {queue.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Clock className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No posts published yet.</p>
                <p className="text-xs mt-1">Your broadcast history will appear here.</p>
              </div>
            ) : queue.map(item => (
              <div key={item.id} className="glass-panel p-4 rounded-xl flex items-start gap-4">
                <div className={`px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 mt-0.5 ${item.status === "published" ? "bg-green-500/10 text-green-400 border border-green-500/20" : item.status === "failed" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"}`}>
                  {item.status}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{item.content}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {item.platforms.map(p => {
                      const cfg = PLATFORMS.find(x => x.id === p)!;
                      return <span key={p} className="text-[10px] flex items-center gap-1" style={{ color: cfg.color }}>{cfg.icon}{cfg.label.split(" ")[0]}</span>;
                    })}
                    <span className="text-[10px] text-muted-foreground ml-auto">{item.scheduledFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
