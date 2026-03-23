import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ParticleBackground } from "@/components/ParticleBackground";
import { FloatingActions } from "@/components/FloatingActions";
import { HeroSection } from "@/components/sections/Hero";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { 
  Code2, Smartphone, Bot, LayoutDashboard, Database, Cloud, 
  MonitorPlay, ShoppingCart, Cpu, CheckCircle2, ArrowRight, Github
} from "lucide-react";
import { useCreateSubmission, useGenerateProposal } from "@workspace/api-client-react";
import { toast } from "sonner";

// --- sub components for home sections ---

function StatsBar() {
  const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "3+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "AI", label: "Powered Solutions", isText: true }
  ];

  return (
    <div className="border-y border-white/5 bg-background/30 backdrop-blur-md py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center px-2 md:px-4">
              <div className="text-2xl md:text-4xl font-display font-bold text-glow mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          
          <div className="relative max-w-sm mx-auto lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl transform -rotate-3"></div>
            <div className="relative glass-panel rounded-3xl p-2 aspect-[4/3] lg:aspect-square flex items-center justify-center overflow-hidden border border-primary/20">
              <img 
                src={`${import.meta.env.BASE_URL}images/avatar.png`} 
                alt="Auwal - Lead Developer" 
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
                <Badge variant="glow" className="mb-2 text-xs">Lead AI Engineer</Badge>
                <h3 className="text-lg md:text-2xl font-bold font-display">The Mind Behind The Machine</h3>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 md:mb-6">
              Engineering <span className="text-gradient">Digital Dominance</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
              "I build intelligent websites, powerful dashboards, and AI-driven systems tailored for businesses ready to compete in the modern economy. Every project is engineered for performance, designed for conversion, and built to scale."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { icon: <Code2 className="text-primary"/>, title: "Web Development", val: "95%" },
                { icon: <Smartphone className="text-accent"/>, title: "Flutter Apps", val: "90%" },
                { icon: <Bot className="text-secondary"/>, title: "AI Integration", val: "85%" },
                { icon: <LayoutDashboard className="text-primary"/>, title: "Admin Dashboards", val: "95%" },
                { icon: <Database className="text-accent"/>, title: "Backend & APIs", val: "90%" },
                { icon: <Cloud className="text-secondary"/>, title: "Cloud Deployment", val: "85%" },
              ].map((skill, idx) => (
                <div key={idx} className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    {skill.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-sm">{skill.title}</span>
                      <span className="text-xs text-muted-foreground">{skill.val}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.val }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-primary to-accent"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <MonitorPlay />,
      title: "Business Websites",
      desc: "High-converting landing pages and company sites that turn visitors into clients.",
      features: ["SEO Optimized", "Blazing Fast Load", "Responsive Design"]
    },
    {
      icon: <LayoutDashboard />,
      title: "Admin Dashboards",
      desc: "Real-time data panels for complete business intelligence and operational control.",
      features: ["Live Analytics", "Custom Reporting", "Role-based Access"]
    },
    {
      icon: <Bot />,
      title: "AI Web Applications",
      desc: "Chatbots, automation tools, and smart workflows powered by LLMs.",
      features: ["Custom ChatGPT", "Automated Support", "Data Analysis AI"]
    },
    {
      icon: <Smartphone />,
      title: "Mobile Apps (Flutter)",
      desc: "Cross-platform iOS & Android applications built with beautiful UI/UX.",
      features: ["Single Codebase", "Native Performance", "Push Notifications"]
    },
    {
      icon: <ShoppingCart />,
      title: "E-Commerce Platforms",
      desc: "Full-featured online stores with secure payment integrations.",
      features: ["Stripe/Paystack", "Inventory Sync", "Cart Recovery"]
    },
    {
      icon: <Cpu />,
      title: "Custom Digital Solutions",
      desc: "Bespoke SaaS tools, API integrations, and complex software systems.",
      features: ["System Integration", "Scalable Architecture", "Secure Logic"]
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-card/20 border-y border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <Badge variant="glow" className="mb-3 md:mb-4">Capabilities</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-4">What We Build</h2>
          <p className="text-muted-foreground text-sm md:text-lg">We don't just write code; we engineer solutions that solve complex business problems and drive growth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((srv, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-panel p-5 md:p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:text-glow group-hover:border-primary/50 transition-all">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 h-10">{srv.desc}</p>
              
              <ul className="space-y-2 mb-8">
                {srv.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-primary text-sm font-semibold mt-auto opacity-70 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Websites", "Dashboards", "AI Apps", "Mobile"];
  
  const projects = [
    { title: "NexaStore", desc: "E-commerce platform for luxury fashion", cat: "Websites", tags: ["Next.js", "Stripe", "Tailwind"], img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop" },
    { title: "DataPulse Dashboard", desc: "Real-time analytics for SaaS company", cat: "Dashboards", tags: ["React", "Recharts", "Node.js"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop" },
    { title: "MediBook AI", desc: "AI appointment booking for healthcare", cat: "AI Apps", tags: ["Gemini AI", "React", "PostgreSQL"], img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop" },
    { title: "FitTrack Mobile", desc: "Cross-platform fitness tracking app", cat: "Mobile", tags: ["Flutter", "Firebase", "HealthKit"], img: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=800&h=600&fit=crop" },
    { title: "GreenCart", desc: "Sustainable products marketplace", cat: "Websites", tags: ["React", "Express", "MongoDB"], img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop" },
    { title: "CryptoWatch Pro", desc: "Crypto portfolio tracker dashboard", cat: "Dashboards", tags: ["Vue", "WebSockets", "Tailwind"], img: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=800&h=600&fit=crop" },
  ];

  const filtered = filter === "All" ? projects : projects.filter(p => p.cat === filter);

  return (
    <section id="portfolio" className="py-16 md:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 mb-8 md:mb-12">
          <div>
            <Badge variant="glow" className="mb-3 md:mb-4">Proof of Work</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">Featured Projects</h2>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1 max-w-full scrollbar-hide">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
                  filter === f 
                    ? "bg-primary text-background shadow-[0_0_15px_rgba(0,255,204,0.4)]" 
                    : "bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10 border border-white/5"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-2xl overflow-hidden glass-panel border-white/10 block"
            >
              <div className="aspect-video relative overflow-hidden bg-white/5">
                {/* project mockup */}
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
              </div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="bg-background/80 backdrop-blur-sm border-white/20">{proj.cat}</Badge>
                  <a href="#" className="w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                </div>
                <h3 className="text-2xl font-bold font-display mb-1">{proj.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{proj.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-150">
                  {proj.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-2 py-1 rounded bg-white/10 text-foreground/80">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Button className="w-full opacity-0 group-hover:opacity-100 transition-opacity delay-200" variant="secondary">
                  View Project <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestFormSection() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "",
    businessName: "", businessType: "Other", businessDescription: "",
    services: [] as string[], features: [] as string[], budget: "", timeline: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState<any>(null);

  const createSub = useCreateSubmission();
  const generateProp = useGenerateProposal();

  const handleNext = () => setStep(s => Math.min(s + 1, 3));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const toggleArray = (arr: string[], item: string, key: 'services' | 'features') => {
    if (arr.includes(item)) {
      setFormData(prev => ({ ...prev, [key]: arr.filter(i => i !== item) }));
    } else {
      setFormData(prev => ({ ...prev, [key]: [...arr, item] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.businessName || !formData.businessDescription) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsGenerating(true);
    try {
      // 1. Generate Proposal
      const propResult = await generateProp.mutateAsync({ data: formData });
      setProposal(propResult);

      // 2. Save Submission
      await createSub.mutateAsync({
        data: {
          ...formData,
          aiProposal: propResult.proposal
        }
      });
      
      toast.success("Request submitted successfully! Generating your AI proposal...");
      setStep(4); // Show proposal step
    } catch (err: any) {
      toast.error(err.message || "Failed to process request");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="form" className="py-16 md:py-24 bg-card/40 border-y border-white/5 relative z-10 overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-secondary/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-8 md:mb-12">
          <Badge variant="glow" className="mb-3 md:mb-4">Start Your Project</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-4">Let's Build Something <span className="text-primary">Incredible</span></h2>
          <p className="text-muted-foreground text-sm md:text-lg">Use our smart request form to get an instant AI-generated project proposal and timeline estimate.</p>
        </div>

        <div className="glass-panel p-6 md:p-10 rounded-3xl relative">
          
          {/* Progress Bar */}
          {step < 4 && (
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${i <= step ? 'bg-primary shadow-[0_0_10px_rgba(0,255,204,0.5)]' : 'bg-white/10'}`} />
              ))}
            </div>
          )}

          {isGenerating ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 relative mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-white/10 border-t-primary animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-4 border-white/10 border-b-accent animate-spin-reverse"></div>
                <Sparkles className="absolute inset-0 m-auto text-primary animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Auwal AI is generating your plan...</h3>
              <p className="text-muted-foreground">Analyzing your business requirements and creating a tailored strategy.</p>
            </div>
          ) : step === 4 && proposal ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-display font-bold text-glow">Your Project Proposal</h3>
                <Badge variant="outline" className="text-primary border-primary">AI Generated</Badge>
              </div>
              
              {proposal.sections?.executiveSummary && (
                <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                  <h4 className="font-bold text-lg mb-2 text-primary">Executive Summary</h4>
                  <p className="text-muted-foreground">{proposal.sections.executiveSummary}</p>
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-6">
                {proposal.sections?.recommendedPages && (
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="font-bold mb-3 flex items-center gap-2"><LayoutDashboard className="w-4 h-4"/> Recommended Pages</h4>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      {proposal.sections.recommendedPages.map((p:string, i:number) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                )}
                {proposal.sections?.techStack && (
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="font-bold mb-3 flex items-center gap-2"><Code2 className="w-4 h-4"/> Suggested Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {proposal.sections.techStack.map((t:string, i:number) => (
                        <span key={i} className="px-2 py-1 bg-black/30 rounded text-xs font-mono border border-white/5">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/10 text-center">
                <p className="mb-6 text-lg">We've received your request and will be in touch shortly to discuss this proposal!</p>
                <a href="https://wa.me/2347045648248" target="_blank" rel="noreferrer">
                  <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat on WhatsApp Now
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {step === 1 && (
                <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="space-y-4">
                  <h3 className="text-2xl font-bold mb-6">Step 1: About You</h3>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Full Name *</label>
                    <Input required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Email Address *</label>
                    <Input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Phone / WhatsApp</label>
                    <Input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+1 234 567 890" />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="space-y-4">
                  <h3 className="text-2xl font-bold mb-6">Step 2: About Your Business</h3>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Business Name *</label>
                    <Input required value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} placeholder="Acme Corp" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Business Type</label>
                    <select 
                      className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 backdrop-blur-sm px-4 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                      value={formData.businessType} onChange={e => setFormData({...formData, businessType: e.target.value})}
                    >
                      <option className="bg-card text-foreground" value="E-Commerce">E-Commerce</option>
                      <option className="bg-card text-foreground" value="Service">Service</option>
                      <option className="bg-card text-foreground" value="SaaS">SaaS</option>
                      <option className="bg-card text-foreground" value="Restaurant">Restaurant</option>
                      <option className="bg-card text-foreground" value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground/80">Business Description *</label>
                    <Textarea required value={formData.businessDescription} onChange={e => setFormData({...formData, businessDescription: e.target.value})} placeholder="Tell us what you do, who your customers are, and what your goals are..." />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="space-y-6">
                  <h3 className="text-2xl font-bold mb-6">Step 3: Project Details</h3>
                  
                  <div>
                    <label className="block text-sm font-medium mb-3 text-foreground/80">What do you need?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {["Website", "Mobile App", "Admin Dashboard", "AI Tool", "E-commerce"].map(opt => (
                        <div 
                          key={opt}
                          onClick={() => toggleArray(formData.services, opt, 'services')}
                          className={`p-3 rounded-xl border cursor-pointer transition-all ${formData.services.includes(opt) ? 'border-primary bg-primary/10 text-primary shadow-[0_0_10px_rgba(0,255,204,0.2)]' : 'border-white/10 bg-white/5 hover:border-white/20'}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.services.includes(opt) ? 'border-primary bg-primary' : 'border-white/30'}`}>
                              {formData.services.includes(opt) && <CheckCircle2 className="w-3 h-3 text-background" />}
                            </div>
                            <span className="text-sm font-medium">{opt}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground/80">Budget Range</label>
                      <select 
                        className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}
                      >
                        <option className="bg-card" value="">Select budget...</option>
                        <option className="bg-card" value="$1k - $5k">$1k - $5k</option>
                        <option className="bg-card" value="$5k - $10k">$5k - $10k</option>
                        <option className="bg-card" value="$10k+">$10k+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground/80">Timeline</label>
                      <select 
                        className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        value={formData.timeline} onChange={e => setFormData({...formData, timeline: e.target.value})}
                      >
                        <option className="bg-card" value="">Select timeline...</option>
                        <option className="bg-card" value="ASAP">ASAP (Urgent)</option>
                        <option className="bg-card" value="1-2 months">1-2 months</option>
                        <option className="bg-card" value="3+ months">3+ months</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="pt-6 border-t border-white/10 flex justify-between">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={handlePrev}>Back</Button>
                ) : <div></div>}
                
                {step < 3 ? (
                  <Button type="button" onClick={handleNext}>Next Step <ArrowRight className="ml-2 w-4 h-4" /></Button>
                ) : (
                  <Button type="submit" variant="glow" disabled={isGenerating}>
                    <Sparkles className="mr-2 w-4 h-4" /> Generate AI Proposal
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <Navbar />
      <FloatingActions />
      
      <main>
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <RequestFormSection />
      </main>

      <Footer />
    </div>
  );
}
